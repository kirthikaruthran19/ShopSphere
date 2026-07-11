from rest_framework import serializers
from products.serializers import ShippingAddressSerializer
from .models import (
    Coupon,
    Order,
    OrderItem,
)


# ==========================================
# Coupon Serializer
# ==========================================

class CouponSerializer(serializers.ModelSerializer):

    class Meta:
        model = Coupon
        fields = "__all__"


# ==========================================
# Order Item Serializer
# ==========================================

class OrderItemSerializer(serializers.ModelSerializer):

    class Meta:
        model = OrderItem
        fields = (
            "id",
            "product",
            "product_name",
            "sku",
            "price",
            "quantity",
            "subtotal",
        )


# ==========================================
# Order Serializer
# ==========================================

class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(
        many=True,
        read_only=True,
    )

    shipping_address_details = ShippingAddressSerializer(
        source="shipping_address",
        read_only=True,
    )

    coupon_code = serializers.SerializerMethodField()

    customer = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = (
            "id",
            "order_number",
            "customer",
            "shipping_address",
            "shipping_address_details",
            "coupon",
            "coupon_code",
            "subtotal",
            "discount",
            "shipping_charge",
            "tax",
            "total_amount",
            "payment_method",
            "payment_status",
            "order_status",
            "items",
            "created_at",
            "updated_at",
        )

    def get_coupon_code(self, obj):
        if obj.coupon:
            return obj.coupon.code
        return None

    def get_customer(self, obj):
        return obj.user.email
    
class CheckoutSerializer(serializers.Serializer):

    shipping_address = serializers.IntegerField()

    coupon_code = serializers.CharField(
        required=False,
        allow_blank=True
    )

    payment_method = serializers.ChoiceField(
        choices=[
            ("cod", "Cash On Delivery"),
            ("razorpay", "Razorpay"),
        ]
    )    