from django.db.models import Count, Sum
from django.db.models.functions import TruncMonth

from rest_framework import permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response

from accounts.models import CustomUser
from products.models import Product
from orders.models import Order, OrderItem


# =====================================================
# Dashboard Statistics
# =====================================================

@api_view(["GET"])
@permission_classes([permissions.IsAdminUser])
def dashboard_statistics(request):

    total_users = CustomUser.objects.count()

    total_products = Product.objects.count()

    total_orders = Order.objects.count()

    total_revenue = (
        Order.objects.filter(
            payment_status="paid"
        ).aggregate(
            total=Sum("total_amount")
        )["total"] or 0
    )

    pending_orders = Order.objects.filter(
        order_status="pending"
    ).count()

    delivered_orders = Order.objects.filter(
        order_status="delivered"
    ).count()

    cancelled_orders = Order.objects.filter(
        order_status="cancelled"
    ).count()

    return Response({
        "total_users": total_users,
        "total_products": total_products,
        "total_orders": total_orders,
        "pending_orders": pending_orders,
        "delivered_orders": delivered_orders,
        "cancelled_orders": cancelled_orders,
        "total_revenue": total_revenue,
    })


# =====================================================
# Monthly Sales
# =====================================================

@api_view(["GET"])
@permission_classes([permissions.IsAdminUser])
def monthly_sales(request):

    sales = (
        Order.objects.filter(
            payment_status="paid"
        )
        .annotate(
            month=TruncMonth("created_at")
        )
        .values("month")
        .annotate(
            total_sales=Sum("total_amount"),
            total_orders=Count("id"),
        )
        .order_by("month")
    )

    data = []

    for sale in sales:

        data.append({
            "month": sale["month"].strftime("%B %Y"),
            "total_sales": sale["total_sales"],
            "total_orders": sale["total_orders"],
        })

    return Response(data)
# =====================================================
# Recent Orders
# =====================================================

@api_view(["GET"])
@permission_classes([permissions.IsAdminUser])
def recent_orders(request):

    orders = (
        Order.objects.select_related(
            "user"
        )
        .order_by("-created_at")[:10]
    )

    data = []

    for order in orders:
        data.append({
            "order_number": order.order_number,
            "customer": order.user.username,
            "total_amount": order.total_amount,
            "payment_status": order.payment_status,
            "order_status": order.order_status,
            "created_at": order.created_at,
        })

    return Response(data)


# =====================================================
# Top Selling Products
# =====================================================

@api_view(["GET"])
@permission_classes([permissions.IsAdminUser])
def top_selling_products(request):

    products = (
        OrderItem.objects
        .values(
            "product__id",
            "product_name",
        )
        .annotate(
            total_quantity=Sum("quantity"),
            total_sales=Sum("subtotal"),
        )
        .order_by("-total_quantity")[:10]
    )

    data = []

    for product in products:
        data.append({
            "product_id": product["product__id"],
            "product_name": product["product_name"],
            "total_quantity": product["total_quantity"],
            "total_sales": product["total_sales"],
        })

    return Response(data)


# =====================================================
# Low Stock Products
# =====================================================

@api_view(["GET"])
@permission_classes([permissions.IsAdminUser])
def low_stock_products(request):

    products = (
        Product.objects.filter(
            stock__lte=10,
            is_active=True
        )
        .order_by("stock")
    )

    data = []

    for product in products:
        data.append({
            "id": product.id,
            "name": product.name,
            "sku": product.sku,
            "stock": product.stock,
            "price": product.price,
            "status": product.status,
        })

    return Response(data)