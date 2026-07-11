import {
    FiHeart,
    FiShoppingCart,
    FiStar,
} from "react-icons/fi";

import useProducts from "../../hooks/useProducts";

const ProductCard = ({ product }) => {
    const {
        setSelectedProduct,
        setIsQuickViewOpen,

        toggleWishlist,
        isWishlisted,

        addToCart,
    } = useProducts();

    // ==========================================
    // Product Image
    // ==========================================

    const image =
        product.main_image ||
        (product.images?.length
            ? product.images[0].image
            : "https://via.placeholder.com/400x400?text=No+Image");

    // ==========================================
    // Product Category
    // ==========================================

    const category =
        product.category_details?.name ||
        "Category";

    // ==========================================
    // Rating
    // ==========================================

    const rating =
        Number(product.average_rating) || 0;

    const reviewCount =
        Number(product.review_count) || 0;

    // ==========================================
    // Price
    // ==========================================

    const currentPrice =
        Number(
            product.discount_price ||
            product.price ||
            0
        );

    const oldPrice =
        Number(product.price || 0);

    // ==========================================
    // Wishlist
    // ==========================================

    const wishlisted =
        isWishlisted(product.id);

    return (
        <div className="product-card">

            {/* Sale Badge */}

            {product.discount_price && (
                <span className="product-discount">
                    SALE
                </span>
            )}

            {/* New Badge */}

            {product.is_new_arrival && (
                <span className="new-badge">
                    NEW
                </span>
            )}

            {/* Wishlist */}

            <button
                className={`product-wishlist ${
                    wishlisted ? "active" : ""
                }`}
                onClick={() =>
                    toggleWishlist(product)
                }
            >
                <FiHeart
                    fill={
                        wishlisted
                            ? "#EF4444"
                            : "none"
                    }
                />
            </button>

            {/* Image */}

            <div className="product-image">

                <img
                    src={image}
                    alt={product.name}
                />

                <button
                    className="quick-view-btn"
                    onClick={() => {
                        setSelectedProduct(
                            product
                        );

                        setIsQuickViewOpen(
                            true
                        );
                    }}
                >
                    Quick View
                </button>

            </div>

            {/* Rating */}

            <div className="product-rating">

                <div className="rating-stars">

                    {[1, 2, 3, 4, 5].map(
                        (star) => (
                            <FiStar
                                key={star}
                                color={
                                    star <=
                                    Math.round(
                                        rating
                                    )
                                        ? "#F59E0B"
                                        : "#D1D5DB"
                                }
                            />
                        )
                    )}

                </div>

                <span>{rating}</span>

                <small>
                    ({reviewCount})
                </small>

            </div>

            {/* Product Name */}

            <h3 className="product-title">
                {product.name}
            </h3>

            {/* Category */}

            <p className="product-category">
                {category}
            </p>

            {/* Price */}

            <div className="product-price">

                <span className="current-price">
                    ₹
                    {currentPrice.toLocaleString()}
                </span>

                {product.discount_price && (
                    <span className="old-price">
                        ₹
                        {oldPrice.toLocaleString()}
                    </span>
                )}

            </div>

            {/* Cart */}

            <button
                className="add-cart-btn"
                onClick={() =>
                    addToCart(product)
                }
            >
                <FiShoppingCart />

                <span>
                    Add To Cart
                </span>
            </button>

        </div>
    );
};

export default ProductCard;