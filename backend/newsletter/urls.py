from django.urls import path
from .views import (
    SubscribeNewsletterView,
    UnsubscribeNewsletterView,
    NewsletterListView,
)

urlpatterns = [
    path(
        "newsletter/subscribe/",
        SubscribeNewsletterView.as_view(),
        name="newsletter-subscribe",
    ),
    path(
        "newsletter/unsubscribe/",
        UnsubscribeNewsletterView.as_view(),
        name="newsletter-unsubscribe",
    ),
    path(
        "newsletter/",
        NewsletterListView.as_view(),
        name="newsletter-list",
    ),
]