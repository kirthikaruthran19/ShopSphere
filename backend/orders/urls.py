from django.urls import include, path

from rest_framework.routers import DefaultRouter

from .views import (
    CouponViewSet,
    OrderViewSet,
    DownloadInvoiceView,
)

router = DefaultRouter()

router.register(
    r"coupons",
    CouponViewSet,
    basename="coupons",
)

router.register(
    r"orders",
    OrderViewSet,
    basename="orders",
)

urlpatterns = [
    path("", include(router.urls)),
    path(
        "orders/<int:order_id>/invoice/",
        DownloadInvoiceView.as_view(),
        name="download-invoice",
    ),
]