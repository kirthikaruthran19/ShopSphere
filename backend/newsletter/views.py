from rest_framework import status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import NewsletterSubscriber
from .serializers import NewsletterSerializer


class SubscribeNewsletterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email")

        if not email:
            return Response(
                {"success": False, "message": "Email is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        subscriber, created = NewsletterSubscriber.objects.get_or_create(
            email=email
        )

        if not created:
            if subscriber.is_active:
                return Response(
                    {
                        "success": False,
                        "message": "You are already subscribed.",
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            subscriber.is_active = True
            subscriber.save()

        serializer = NewsletterSerializer(subscriber)

        return Response(
            {
                "success": True,
                "message": "Subscribed successfully.",
                "data": serializer.data,
            },
            status=status.HTTP_201_CREATED,
        )


class UnsubscribeNewsletterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get("email")

        try:
            subscriber = NewsletterSubscriber.objects.get(email=email)
            subscriber.is_active = False
            subscriber.save()

            return Response(
                {
                    "success": True,
                    "message": "Unsubscribed successfully.",
                }
            )

        except NewsletterSubscriber.DoesNotExist:
            return Response(
                {
                    "success": False,
                    "message": "Subscriber not found.",
                },
                status=status.HTTP_404_NOT_FOUND,
            )


class NewsletterListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        subscribers = NewsletterSubscriber.objects.all()
        serializer = NewsletterSerializer(subscribers, many=True)

        return Response(
            {
                "success": True,
                "count": subscribers.count(),
                "data": serializer.data,
            }
        )