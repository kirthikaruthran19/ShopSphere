from django_filters.rest_framework import DjangoFilterBackend

from rest_framework import filters, permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.pagination import PageNumberPagination
from rest_framework.response import Response

from .filters import ProductFilter

from .models import (
    Brand,
    Cart,
    CartItem,
    Category,
    Product,
    Review,
    ShippingAddress,
    Wishlist,
)

from .permissions import IsOwnerOrReadOnly

from .serializers import (
    BrandSerializer,
    CartSerializer,
    CategorySerializer,
    ProductSerializer,
    ReviewSerializer,
    ShippingAddressSerializer,
    WishlistSerializer,
)


class ProductPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = "page_size"
    max_page_size = 100


# ==========================================
# Category
# ==========================================

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


# ==========================================
# Brand
# ==========================================

class BrandViewSet(viewsets.ModelViewSet):
    queryset = Brand.objects.all()
    serializer_class = BrandSerializer


# ==========================================
# Product
# ==========================================

class ProductViewSet(viewsets.ModelViewSet):

    queryset = Product.objects.select_related(
        "category",
        "brand"
    ).prefetch_related(
        "images",
        "reviews",
    )

    serializer_class = ProductSerializer

    pagination_class = ProductPagination

    filter_backends = (
        DjangoFilterBackend,
        filters.SearchFilter,
        filters.OrderingFilter,
    )

    filterset_class = ProductFilter

    search_fields = (
        "name",
        "sku",
        "description",
    )

    ordering_fields = (
        "price",
        "stock",
        "created_at",
        "name",
    )

    ordering = (
        "-created_at",
    )

    # -----------------------------
    # Featured Products
    # -----------------------------

    @action(detail=False, methods=["get"])
    def featured(self, request):

        queryset = self.get_queryset().filter(
            is_featured=True,
            is_active=True,
        )

        serializer = self.get_serializer(
            queryset,
            many=True,
        )

        return Response(serializer.data)

    # -----------------------------
    # Best Sellers
    # -----------------------------

    @action(detail=False, methods=["get"])
    def best_sellers(self, request):

        queryset = self.get_queryset().filter(
            is_best_seller=True,
            is_active=True,
        )

        serializer = self.get_serializer(
            queryset,
            many=True,
        )

        return Response(serializer.data)

    # -----------------------------
    # New Arrivals
    # -----------------------------

    @action(detail=False, methods=["get"])
    def new_arrivals(self, request):

        queryset = self.get_queryset().filter(
            is_new_arrival=True,
            is_active=True,
        )

        serializer = self.get_serializer(
            queryset,
            many=True,
        )

        return Response(serializer.data)

    # -----------------------------
    # Trending
    # -----------------------------

    @action(detail=False, methods=["get"])
    def trending(self, request):

        queryset = self.get_queryset().filter(
            is_trending=True,
            is_active=True,
        )

        serializer = self.get_serializer(
            queryset,
            many=True,
        )

        return Response(serializer.data)

    # -----------------------------
    # Related Products
    # -----------------------------

    @action(detail=True, methods=["get"])
    def related(self, request, pk=None):

        product = self.get_object()

        queryset = Product.objects.filter(
            category=product.category,
            is_active=True,
        ).exclude(
            id=product.id
        )[:8]

        serializer = self.get_serializer(
            queryset,
            many=True,
        )

        return Response(serializer.data)
    
# ==========================================
# Review
# ==========================================

class ReviewViewSet(viewsets.ModelViewSet):

    serializer_class = ReviewSerializer

    permission_classes = (
        permissions.IsAuthenticatedOrReadOnly,
        IsOwnerOrReadOnly,
    )

    queryset = Review.objects.select_related(
        "user",
        "product"
    )

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def get_queryset(self):
        queryset = Review.objects.select_related(
            "user",
            "product"
        )

        product_id = self.request.query_params.get("product")

        if product_id:
            queryset = queryset.filter(product_id=product_id)

        return queryset.order_by("-created_at")


# ==========================================
# Wishlist
# ==========================================

class WishlistViewSet(viewsets.ModelViewSet):

    serializer_class = WishlistSerializer

    permission_classes = (
        permissions.IsAuthenticated,
    )

    def get_queryset(self):
        return Wishlist.objects.filter(
            user=self.request.user
        ).select_related(
            "product"
        )

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    @action(detail=False, methods=["get"])
    def count(self, request):
        total = self.get_queryset().count()

        return Response({
            "wishlist_count": total
        })

    @action(detail=False, methods=["delete"])
    def clear(self, request):
        self.get_queryset().delete()

        return Response({
            "message": "Wishlist cleared successfully."
        })


# ==========================================
# Cart
# ==========================================

class CartViewSet(viewsets.ViewSet):

    permission_classes = (
        permissions.IsAuthenticated,
    )

    def list(self, request):
        cart, created = Cart.objects.get_or_create(
            user=request.user
        )

        serializer = CartSerializer(cart)

        return Response(serializer.data)

    @action(detail=False, methods=["post"])
    def add(self, request):

        product_id = request.data.get("product")
        quantity = int(request.data.get("quantity", 1))

        if not product_id:
            return Response(
                {"error": "Product is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            product = Product.objects.get(
                id=product_id,
                is_active=True
            )
        except Product.DoesNotExist:
            return Response(
                {"error": "Product not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if product.stock <= 0:
            return Response(
                {"error": "Product is out of stock."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if quantity > product.stock:
            return Response(
                {"error": "Requested quantity exceeds available stock."},
                status=status.HTTP_400_BAD_REQUEST
            )

        cart, created = Cart.objects.get_or_create(
            user=request.user
        )

        cart_item, created = CartItem.objects.get_or_create(
            cart=cart,
            product=product
        )

        if created:
            cart_item.quantity = quantity
        else:
            cart_item.quantity += quantity

        if cart_item.quantity > product.stock:
            return Response(
                {"error": "Requested quantity exceeds available stock."},
                status=status.HTTP_400_BAD_REQUEST
            )

        cart_item.save()

        return Response(
            {
                "message": "Product added to cart successfully."
            },
            status=status.HTTP_201_CREATED
        )

    @action(detail=False, methods=["patch"])
    def update_quantity(self, request):

        item_id = request.data.get("item_id")
        quantity = int(request.data.get("quantity", 1))

        if quantity <= 0:
            return Response(
                {
                    "error": "Quantity must be greater than zero."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            item = CartItem.objects.get(
                id=item_id,
                cart__user=request.user
            )
        except CartItem.DoesNotExist:
            return Response(
                {"error": "Cart item not found."},
                status=status.HTTP_404_NOT_FOUND
            )

        if quantity > item.product.stock:
            return Response(
                {
                    "error": "Requested quantity exceeds available stock."
                },
                status=status.HTTP_400_BAD_REQUEST
            )

        item.quantity = quantity
        item.save()

        return Response(
            {
                "message": "Cart updated successfully."
            }
        )

    @action(detail=False, methods=["delete"])
    def remove(self, request):

        item_id = request.data.get("item_id")

        try:
            item = CartItem.objects.get(
                id=item_id,
                cart__user=request.user
            )
        except CartItem.DoesNotExist:
            return Response(
                {
                    "error": "Cart item not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        item.delete()

        return Response(
            {
                "message": "Item removed from cart."
            }
        )

    @action(detail=False, methods=["delete"])
    def clear(self, request):

        cart, created = Cart.objects.get_or_create(
            user=request.user
        )

        cart.items.all().delete()

        return Response(
            {
                "message": "Cart cleared successfully."
            }
        )

    @action(detail=False, methods=["get"])
    def summary(self, request):

        cart, created = Cart.objects.get_or_create(
            user=request.user
        )

        serializer = CartSerializer(cart)

        return Response(
            {
                "total_items": serializer.data["total_items"],
                "total_amount": serializer.data["total_amount"],
            }
        )

# ==========================================
# Shipping Address
# ==========================================

class ShippingAddressViewSet(viewsets.ModelViewSet):

    serializer_class = ShippingAddressSerializer

    permission_classes = (
        permissions.IsAuthenticated,
    )

    def get_queryset(self):
        return ShippingAddress.objects.filter(
            user=self.request.user
        ).order_by(
            "-is_default",
            "-created_at"
        )

    def perform_create(self, serializer):
        serializer.save(
            user=self.request.user
        )

    @action(detail=False, methods=["get"])
    def default(self, request):
        address = ShippingAddress.objects.filter(
            user=request.user,
            is_default=True
        ).first()

        if not address:
            return Response(
                {
                    "message": "No default address found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        serializer = self.get_serializer(address)

        return Response(serializer.data)

    @action(detail=True, methods=["post"])
    def set_default(self, request, pk=None):

        try:
            address = ShippingAddress.objects.get(
                pk=pk,
                user=request.user
            )
        except ShippingAddress.DoesNotExist:
            return Response(
                {
                    "error": "Address not found."
                },
                status=status.HTTP_404_NOT_FOUND
            )

        ShippingAddress.objects.filter(
            user=request.user
        ).update(
            is_default=False
        )

        address.is_default = True
        address.save()

        return Response(
            {
                "message": "Default address updated successfully."
            }
        )            