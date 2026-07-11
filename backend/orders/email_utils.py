from django.conf import settings
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string


def send_order_confirmation(order):

    subject = f"ShopSphere - Order #{order.id} Confirmed"

    html_content = render_to_string(
        "emails/order_confirmation.html",
        {
            "order": order,
        },
    )

    email = EmailMultiAlternatives(
        subject=subject,
        body="Your order has been placed successfully.",
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=[order.user.email],
    )

    email.attach_alternative(
        html_content,
        "text/html",
    )

    email.send()