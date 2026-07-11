from django.conf import settings
from django.utils import timezone

from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from orders.models import Order
from products.models import Cart
from .models import Payment
from .serializers import PaymentSerializer
from .services import RazorpayService


class PaymentViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = PaymentSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_queryset(self):
        return (
            Payment.objects.filter(order__user=self.request.user)
            .select_related("order")
        )

    @action(
        detail=False,
        methods=["post"],
        url_path="create-order",
    )
    def create_order(self, request):

        order_id = request.data.get("order")

        if not order_id:
            return Response(
                {"error": "Order ID is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            order = Order.objects.get(
                id=order_id,
                user=request.user,
            )
        except Order.DoesNotExist:
            return Response(
                {"error": "Order not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        payment, created = Payment.objects.get_or_create(
            order=order,
            defaults={
                "amount": order.total_amount,
                "payment_method": order.payment_method,
            },
        )

        # Cash On Delivery
        if payment.payment_method == "cod":
            return Response(
                {
                    "message": "Cash On Delivery selected.",
                    "payment_method": "cod",
                    "payment_id": payment.id,
                },
                status=status.HTTP_200_OK,
            )

        # Existing Razorpay Order
        if payment.razorpay_order_id:
            return Response(
                {
                    "payment_id": payment.id,
                    "razorpay_order_id": payment.razorpay_order_id,
                    "amount": int(payment.amount * 100),
                    "currency": "INR",
                    "key": settings.RAZORPAY_KEY_ID,
                },
                status=status.HTTP_200_OK,
            )

        try:
            service = RazorpayService()

            razorpay_order = service.create_order(
                amount=order.total_amount,
                receipt=order.order_number,
            )

            payment.razorpay_order_id = razorpay_order["id"]
            payment.save(update_fields=["razorpay_order_id"])

            return Response(
                {
                    "payment_id": payment.id,
                    "razorpay_order_id": razorpay_order["id"],
                    "amount": razorpay_order["amount"],
                    "currency": razorpay_order["currency"],
                    "key": settings.RAZORPAY_KEY_ID,
                },
                status=status.HTTP_200_OK,
            )

        except Exception as e:
            return Response(
                {
                    "error": "Failed to create Razorpay order.",
                    "details": str(e),
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    @action(detail=False, methods=["post"],url_path="verify",)
    def verify(self, request):

        razorpay_order_id = request.data.get("razorpay_order_id")
        razorpay_payment_id = request.data.get("razorpay_payment_id")
        razorpay_signature = request.data.get("razorpay_signature")

        if not all(
            [
                razorpay_order_id,
                razorpay_payment_id,
                razorpay_signature,
            ]
        ):
            return Response(
                {"error": "Missing payment verification details."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        service = RazorpayService()

        verified = service.verify_signature(
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
        )

        if not verified:
            return Response(
                {"error": "Payment verification failed."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            payment = Payment.objects.select_related("order").get(
                razorpay_order_id=razorpay_order_id
            )
        except Payment.DoesNotExist:
            return Response(
                {"error": "Payment not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        payment.payment_id = razorpay_payment_id
        payment.razorpay_signature = razorpay_signature
        payment.status = "paid"
        payment.paid_at = timezone.now()

        payment.save(
            update_fields=[
                "payment_id",
                "razorpay_signature",
                "status",
                "paid_at",
            ]
        )

        order = payment.order
        order.payment_status = "paid"
        order.order_status = "confirmed"

        order.save(
            update_fields=[
                "payment_status",
                "order_status",
            ]
        )

        # ==========================================
        # Clear Cart After Successful Payment
        # ==========================================

        try:
            cart = Cart.objects.get(user=order.user)
            cart.items.all().delete()
        except Cart.DoesNotExist:
            pass

        return Response(
            {
                "message": "Payment verified successfully.",
                "order_number": order.order_number,
                "payment_id": payment.payment_id,
                "status": payment.status,
            },
            status=status.HTTP_200_OK,
        )