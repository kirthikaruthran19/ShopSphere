from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/accounts/", include("accounts.urls")),
    path("api/products/", include("products.urls")),

    # Orders
    path("api/orders/", include("orders.urls")),

    # Payments
    path("api/", include("payments.urls")),
    # Dashboard
    path("api/dashboard/", include("dashboard.urls")),

    # Newsletter
    path("api/newsletter/", include("newsletter.urls")),

    # Contact
    path("api/contact/", include("contact.urls")),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT,
    )