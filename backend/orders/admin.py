from django.contrib import admin

from .models import (
    Coupon,
    Order,
    OrderItem,
)


# ==========================================
# Order Item Inline
# ==========================================

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = (
        "product",
        "product_name",
        "sku",
        "price",
        "quantity",
        "subtotal",
        "created_at",
    )


# ==========================================
# Coupon Admin
# ==========================================

@admin.register(Coupon)
class CouponAdmin(admin.ModelAdmin):

    list_display = (
        "code",
        "discount_type",
        "discount_value",
        "minimum_order_amount",
        "maximum_discount",
        "expiry_date",
        "usage_limit",
        "used_count",
        "is_active",
    )

    list_filter = (
        "discount_type",
        "is_active",
    )

    search_fields = (
        "code",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    ordering = (
        "-created_at",
    )


# ==========================================
# Order Admin
# ==========================================

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):

    list_display = (
        "order_number",
        "user",
        "payment_method",
        "payment_status",
        "order_status",
        "total_amount",
        "created_at",
    )

    list_filter = (
        "payment_method",
        "payment_status",
        "order_status",
        "created_at",
    )

    search_fields = (
        "order_number",
        "user__email",
        "user__username",
    )

    readonly_fields = (
        "order_number",
        "subtotal",
        "discount",
        "shipping_charge",
        "tax",
        "total_amount",
        "created_at",
        "updated_at",
    )

    ordering = (
        "-created_at",
    )

    inlines = [
        OrderItemInline,
    ]


# ==========================================
# Order Item Admin
# ==========================================

@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):

    list_display = (
        "order",
        "product_name",
        "price",
        "quantity",
        "subtotal",
    )

    search_fields = (
        "order__order_number",
        "product_name",
        "sku",
    )

    readonly_fields = (
        "created_at",
    )

    ordering = (
        "-created_at",
    )