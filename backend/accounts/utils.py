from django.conf import settings
from django.core.mail import EmailMultiAlternatives
from django.core.mail import send_mail
from django.template.loader import render_to_string


def send_email(subject, message, recipient):
    send_mail(
        subject,
        message,
        settings.DEFAULT_FROM_EMAIL,
        [recipient],
        fail_silently=False,
    )


def send_welcome_email(user):

    subject = "Welcome to ShopSphere 🎉"

    html_content = render_to_string(
        "emails/welcome_email.html",
        {
            "user": user,
        },
    )

    email = EmailMultiAlternatives(
        subject=subject,
        body="Welcome to ShopSphere!",
        from_email=settings.DEFAULT_FROM_EMAIL,
        to=[user.email],
    )

    email.attach_alternative(
        html_content,
        "text/html",
    )

    email.send()