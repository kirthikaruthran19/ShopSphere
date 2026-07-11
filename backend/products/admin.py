from django.contrib import admin

from .models import (
    Category,
    Brand,
    Product,
    ProductImage,
    Review,
    Wishlist,
    Cart,
    CartItem,
    ShippingAddress,
)


# ==========================================
# Product Image Inline
# ==========================================

class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


# ==========================================
# Category
# ==========================================

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "name",
        "is_active",
        "created_at",
    )

    list_filter = (
        "is_active",
    )

    search_fields = (
        "name",
    )

    prepopulated_fields = {
        "slug": ("name",)
    }

    ordering = (
        "name",
    )


# ==========================================
# Brand
# ==========================================

@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "name",
        "is_active",
        "created_at",
    )

    list_filter = (
        "is_active",
    )

    search_fields = (
        "name",
    )

    ordering = (
        "name",
    )


# ==========================================
# Product
# ==========================================

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "name",
        "category",
        "brand",
        "price",
        "discount_price",
        "stock",
        "status",
        "is_featured",
        "is_best_seller",
        "is_new_arrival",
        "is_trending",
        "is_active",
        "created_at",
    )

    list_filter = (
        "category",
        "brand",
        "status",
        "is_featured",
        "is_best_seller",
        "is_new_arrival",
        "is_trending",
        "is_active",
    )

    search_fields = (
        "name",
        "sku",
    )

    ordering = (
        "-created_at",
    )

    prepopulated_fields = {
        "slug": ("name",)
    }

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    inlines = [
        ProductImageInline,
    ]


# ==========================================
# Product Images
# ==========================================

@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "product",
        "created_at",
    )

    search_fields = (
        "product__name",
    )


# ==========================================
# Reviews
# ==========================================

@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "user",
        "product",
        "rating",
        "created_at",
    )

    list_filter = (
        "rating",
    )

    search_fields = (
        "user__email",
        "product__name",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )


# ==========================================
# Wishlist
# ==========================================

@admin.register(Wishlist)
class WishlistAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "user",
        "product",
        "created_at",
    )

    search_fields = (
        "user__email",
        "product__name",
    )

    readonly_fields = (
        "created_at",
    )


# ==========================================
# Cart
# ==========================================

class CartItemInline(admin.TabularInline):
    model = CartItem
    extra = 0


@admin.register(Cart)
class CartAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "user",
        "created_at",
        "updated_at",
    )

    search_fields = (
        "user__email",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    inlines = [
        CartItemInline,
    ]


# ==========================================
# Cart Item
# ==========================================

@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "cart",
        "product",
        "quantity",
    )

    search_fields = (
        "product__name",
        "cart__user__email",
    )


# ==========================================
# Shipping Address
# ==========================================

@admin.register(ShippingAddress)
class ShippingAddressAdmin(admin.ModelAdmin):

    list_display = (
        "id",
        "user",
        "full_name",
        "phone",
        "city",
        "state",
        "country",
        "postal_code",
        "is_default",
    )

    list_filter = (
        "country",
        "state",
        "is_default",
    )

    search_fields = (
        "user__email",
        "full_name",
        "phone",
        "city",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )