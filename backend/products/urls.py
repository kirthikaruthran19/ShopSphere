from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    CategoryViewSet,
    BrandViewSet,
    ProductViewSet,
    ReviewViewSet,
    WishlistViewSet,
    CartViewSet,
    ShippingAddressViewSet,
)

router = DefaultRouter()

# ==========================
# Category APIs
# ==========================
router.register(
    r"categories",
    CategoryViewSet,
    basename="categories"
)

# ==========================
# Brand APIs
# ==========================
router.register(
    r"brands",
    BrandViewSet,
    basename="brands"
)

# ==========================
# Product APIs
# ==========================
router.register(
    r"products",
    ProductViewSet,
    basename="products"
)

# ==========================
# Review APIs
# ==========================
router.register(
    r"reviews",
    ReviewViewSet,
    basename="reviews"
)

# ==========================
# Wishlist APIs
# ==========================
router.register(
    r"wishlist",
    WishlistViewSet,
    basename="wishlist"
)

# ==========================
# Cart APIs
# ==========================
router.register(
    r"cart",
    CartViewSet,
    basename="cart"
)

# ==========================
# Shipping Address APIs
# ==========================
router.register(
    r"addresses",
    ShippingAddressViewSet,
    basename="addresses"
)

urlpatterns = [
    path("", include(router.urls)),
]