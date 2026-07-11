from rest_framework import serializers

from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):

    order_number = serializers.ReadOnlyField(
        source="order.order_number"
    )

    customer = serializers.ReadOnlyField(
        source="order.user.email"
    )

    class Meta:
        model = Payment
        fields = (
            "id",
            "order",
            "order_number",
            "customer",
            "payment_id",
            "razorpay_order_id",
            "razorpay_signature",
            "amount",
            "payment_method",
            "status",
            "paid_at",
            "created_at",
            "updated_at",
        )

        read_only_fields = (
            "payment_id",
            "razorpay_order_id",
            "razorpay_signature",
            "paid_at",
            "created_at",
            "updated_at",
        )