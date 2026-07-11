from decimal import Decimal

from django.db import transaction
from django.http import HttpResponse
from django.shortcuts import get_object_or_404
from django.utils import timezone

from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from payments.models import Payment

from products.models import (
    Cart,
    ShippingAddress,
)

from .email_utils import send_order_confirmation
from .models import (
    Coupon,
    Order,
    OrderItem,
)
from .serializers import (
    CheckoutSerializer,
    CouponSerializer,
    OrderSerializer,
    CheckoutSerializer,
)
from .utils import generate_invoice


# ==========================================
# Coupon ViewSet
# ==========================================

class CouponViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Coupon.objects.filter(
        is_active=True
    )

    serializer_class = CouponSerializer

    permission_classes = (
        permissions.IsAuthenticated,
    )


# ==========================================
# Order ViewSet
# ==========================================

class OrderViewSet(viewsets.ModelViewSet):

    serializer_class = OrderSerializer

    permission_classes = (
        permissions.IsAuthenticated,
    )

    def get_queryset(self):
        return (
            Order.objects.filter(
                user=self.request.user
            )
            .select_related(
                "shipping_address",
                "coupon",
            )
            .prefetch_related(
                "items",
            )
        )

    # --------------------------------------
    # My Orders
    # --------------------------------------

    @action(detail=False, methods=["get"])
    def my_orders(self, request):

        orders = self.get_queryset()

        serializer = self.get_serializer(
            orders,
            many=True,
        )

        return Response(serializer.data)

    # --------------------------------------
    # Cancel Order
    # --------------------------------------

    @action(detail=True, methods=["post"])
    def cancel(self, request, pk=None):

        order = self.get_object()

        if order.order_status != "pending":
            return Response(
                {
                    "success": False,
                    "message": "Only pending orders can be cancelled."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        order.order_status = "cancelled"
        order.save()

        return Response(
            {
                "success": True,
                "message": "Order cancelled successfully."
            }
        )

    # --------------------------------------
    # Checkout
    # --------------------------------------
    @action(detail=False, methods=["post"])
    @transaction.atomic
    def checkout(self, request):

        serializer = CheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        shipping_address = serializer.validated_data["shipping_address"]
        payment_method = serializer.validated_data["payment_method"]
        coupon_code = serializer.validated_data.get("coupon_code")

        # --------------------------------------
        # Shipping Address Validation
        # --------------------------------------

        try:
            address = ShippingAddress.objects.get(
                id=shipping_address,
                user=request.user,
            )
        except ShippingAddress.DoesNotExist:
            return Response(
                {
                    "success": False,
                    "message": "Invalid shipping address."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # --------------------------------------
        # Cart Validation
        # --------------------------------------

        cart, created = Cart.objects.get_or_create(
            user=request.user
        )

        cart_items = cart.items.select_related("product")

        if not cart_items.exists():
            return Response(
                {
                    "success": False,
                    "message": "Your cart is empty."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        subtotal = Decimal("0.00")

        for item in cart_items:

            if item.quantity > item.product.stock:
                return Response(
                    {
                        "success": False,
                        "message": f"{item.product.name} has only {item.product.stock} item(s) available."
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            subtotal += item.subtotal()

        # --------------------------------------
        # Coupon Validation
        # --------------------------------------

        coupon = None
        discount = Decimal("0.00")

        if coupon_code:

            try:
                coupon = Coupon.objects.get(
                    code=coupon_code,
                    is_active=True,
                )

            except Coupon.DoesNotExist:
                return Response(
                    {
                        "success": False,
                        "message": "Invalid coupon."
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if coupon.expiry_date < timezone.now().date():
                return Response(
                    {
                        "success": False,
                        "message": "Coupon has expired."
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if coupon.used_count >= coupon.usage_limit:
                return Response(
                    {
                        "success": False,
                        "message": "Coupon usage limit exceeded."
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if subtotal < coupon.minimum_order_amount:
                return Response(
                    {
                        "success": False,
                        "message": f"Minimum order amount should be ₹{coupon.minimum_order_amount}."
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if coupon.discount_type == "percentage":

                discount = (
                    subtotal * coupon.discount_value
                ) / Decimal("100")

                if (
                    coupon.maximum_discount > 0
                    and discount > coupon.maximum_discount
                ):
                    discount = coupon.maximum_discount

            else:
                discount = coupon.discount_value

            coupon.used_count += 1
            coupon.save()

        # --------------------------------------
        # Price Calculation
        # --------------------------------------

        shipping_charge = Decimal("0.00")

        tax = (
            subtotal - discount
        ) * Decimal("0.18")

        total_amount = (
            subtotal
            - discount
            + shipping_charge
            + tax
        )

        # --------------------------------------
        # Create Order
        # --------------------------------------

        order = Order.objects.create(
            user=request.user,
            shipping_address=address,
            coupon=coupon,
            subtotal=subtotal,
            discount=discount,
            shipping_charge=shipping_charge,
            tax=tax,
            total_amount=total_amount,
            payment_method=payment_method,
            payment_status="pending",
            order_status="pending",
        )

        # --------------------------------------
        # Create Payment
        # --------------------------------------

        Payment.objects.create(
            order=order,
            amount=order.total_amount,
            payment_method=payment_method,
            status="pending",
        )

        # --------------------------------------
        # Create Order Items
        # --------------------------------------

        for item in cart_items:

            price = (
                item.product.discount_price
                if item.product.discount_price
                else item.product.price
            )

            OrderItem.objects.create(
                order=order,
                product=item.product,
                product_name=item.product.name,
                sku=item.product.sku,
                price=price,
                quantity=item.quantity,
                subtotal=price * item.quantity,
            )

            item.product.stock -= item.quantity
            item.product.save()

        # --------------------------------------
        # Clear Cart
        # --------------------------------------

       # Clear immediately only for Cash on Delivery
            if payment_method == "cod":
              cart.items.all().delete()

        # --------------------------------------
        # Send Email
        # --------------------------------------

        send_order_confirmation(order)

        return Response(
            {
                "success": True,
                "message": "Order placed successfully.",
                "order": OrderSerializer(order).data,
            },
            status=status.HTTP_201_CREATED,
        )
# ==========================================
# Download Invoice
# ==========================================

class DownloadInvoiceView(APIView):
    """
    Download PDF invoice for the logged-in user's order.
    """

    permission_classes = [IsAuthenticated]

    def get(self, request, order_id):

        order = get_object_or_404(
            Order,
            id=order_id,
            user=request.user,
        )

        pdf = generate_invoice(order)

        response = HttpResponse(
            pdf,
            content_type="application/pdf",
        )

        response[
            "Content-Disposition"
        ] = f'attachment; filename="Invoice_{order.order_number}.pdf"'

        return response    