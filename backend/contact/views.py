from rest_framework import status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Contact
from .serializers import ContactSerializer


class ContactCreateView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = ContactSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(
                {
                    "success": True,
                    "message": "Your message has been sent successfully.",
                    "data": serializer.data,
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(
            {
                "success": False,
                "errors": serializer.errors,
            },
            status=status.HTTP_400_BAD_REQUEST,
        )


class ContactListView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        contacts = Contact.objects.all()
        serializer = ContactSerializer(contacts, many=True)

        return Response(
            {
                "success": True,
                "count": contacts.count(),
                "data": serializer.data,
            }
        )


class ContactDetailView(APIView):
    permission_classes = [IsAdminUser]

    def get_object(self, pk):
        try:
            return Contact.objects.get(pk=pk)
        except Contact.DoesNotExist:
            return None

    def get(self, request, pk):
        contact = self.get_object(pk)

        if not contact:
            return Response(
                {"success": False, "message": "Contact not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = ContactSerializer(contact)

        return Response(
            {
                "success": True,
                "data": serializer.data,
            }
        )

    def patch(self, request, pk):
        contact = self.get_object(pk)

        if not contact:
            return Response(
                {"success": False, "message": "Contact not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = ContactSerializer(
            contact,
            data=request.data,
            partial=True,
        )

        if serializer.is_valid():
            serializer.save()

            return Response(
                {
                    "success": True,
                    "message": "Contact updated successfully.",
                    "data": serializer.data,
                }
            )

        return Response(serializer.errors, status=400)

    def delete(self, request, pk):
        contact = self.get_object(pk)

        if not contact:
            return Response(
                {"success": False, "message": "Contact not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        contact.delete()

        return Response(
            {
                "success": True,
                "message": "Contact deleted successfully.",
            }
        )