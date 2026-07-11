from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import PaymentViewSet

router = DefaultRouter()

router.register(
    "payments",
    PaymentViewSet,
    basename="payments",
)

urlpatterns = [
    path("", include(router.urls)),

    # Explicit endpoints
    path(
        "payments/create-order/",
        PaymentViewSet.as_view({"post": "create_order"}),
        name="payment-create-order",
    ),

    path(
        "payments/verify/",
        PaymentViewSet.as_view({"post": "verify"}),
        name="payment-verify",
    ),
]