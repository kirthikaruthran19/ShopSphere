from django.contrib import admin

from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):

    list_display = (
        "order",
        "payment_method",
        "status",
        "amount",
        "payment_id",
        "paid_at",
        "created_at",
    )

    list_filter = (
        "payment_method",
        "status",
        "created_at",
    )

    search_fields = (
        "order__order_number",
        "order__user__email",
        "payment_id",
        "razorpay_order_id",
    )

    readonly_fields = (
        "payment_id",
        "razorpay_order_id",
        "razorpay_signature",
        "amount",
        "paid_at",
        "created_at",
        "updated_at",
    )

    ordering = (
        "-created_at",
    )