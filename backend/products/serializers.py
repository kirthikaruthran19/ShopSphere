from rest_framework import serializers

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


# ==========================
# Category Serializer
# ==========================

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = "__all__"


# ==========================
# Brand Serializer
# ==========================

class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = "__all__"


# ==========================
# Product Image Serializer
# ==========================

class ProductImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductImage
        fields = "__all__"


# ==========================
# Review Serializer
# ==========================

class ReviewSerializer(serializers.ModelSerializer):

    user_email = serializers.ReadOnlyField(
        source="user.email"
    )

    class Meta:
        model = Review
        fields = "__all__"

        read_only_fields = (
            "user",
            "created_at",
            "updated_at",
        )

    def validate(self, attrs):
        request = self.context["request"]
        product = attrs["product"]

        if self.instance is None:
            if Review.objects.filter(
                user=request.user,
                product=product
            ).exists():
                raise serializers.ValidationError(
                    "You have already reviewed this product."
                )

        return attrs


# ==========================
# Product Serializer
# ==========================

class ProductSerializer(serializers.ModelSerializer):

    category_details = CategorySerializer(
        source="category",
        read_only=True
    )

    brand_details = BrandSerializer(
        source="brand",
        read_only=True
    )

    images = ProductImageSerializer(
        many=True,
        read_only=True
    )

    reviews = ReviewSerializer(
        many=True,
        read_only=True
    )

    average_rating = serializers.SerializerMethodField()

    review_count = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = "__all__"

    def get_average_rating(self, obj):
        reviews = obj.reviews.all()

        if not reviews.exists():
            return 0

        return round(
            sum(review.rating for review in reviews)
            / reviews.count(),
            1,
        )

    def get_review_count(self, obj):
        return obj.reviews.count()


# ==========================
# Wishlist Serializer
# ==========================

class WishlistSerializer(serializers.ModelSerializer):

    user_email = serializers.ReadOnlyField(
        source="user.email"
    )

    product_details = ProductSerializer(
        source="product",
        read_only=True
    )

    class Meta:
        model = Wishlist
        fields = "__all__"

        read_only_fields = (
            "user",
            "created_at",
        )

    def validate(self, attrs):

        request = self.context["request"]
        product = attrs["product"]

        if Wishlist.objects.filter(
            user=request.user,
            product=product
        ).exists():
            raise serializers.ValidationError(
                "Product already exists in wishlist."
            )

        return attrs


# ==========================
# Cart Item Serializer
# ==========================

class CartItemSerializer(serializers.ModelSerializer):

    product_name = serializers.ReadOnlyField(
        source="product.name"
    )

    product_image = serializers.ImageField(
        source="product.main_image",
        read_only=True
    )

    price = serializers.SerializerMethodField()

    subtotal = serializers.SerializerMethodField()

    class Meta:
        model = CartItem
        fields = (
            "id",
            "product",
            "product_name",
            "product_image",
            "quantity",
            "price",
            "subtotal",
        )

    def get_price(self, obj):
        if obj.product.discount_price:
            return obj.product.discount_price

        return obj.product.price

    def get_subtotal(self, obj):
        return obj.subtotal()


# ==========================
# Cart Serializer
# ==========================

class CartSerializer(serializers.ModelSerializer):

    items = CartItemSerializer(
        many=True,
        read_only=True
    )

    total_items = serializers.SerializerMethodField()

    total_amount = serializers.SerializerMethodField()

    class Meta:
        model = Cart
        fields = (
            "id",
            "items",
            "total_items",
            "total_amount",
        )

    def get_total_items(self, obj):
        return obj.total_items()

    def get_total_amount(self, obj):
        return obj.total_amount()


# ==========================
# Shipping Address Serializer
# ==========================

class ShippingAddressSerializer(serializers.ModelSerializer):

    class Meta:
        model = ShippingAddress
        fields = "__all__"

        read_only_fields = (
            "user",
            "created_at",
            "updated_at",
        )