import {
    FiX,
    FiHeart,
    FiShoppingCart,
    FiStar,
} from "react-icons/fi";

import useProducts from "../../../hooks/useProducts";

import "./QuickViewModal.css";

const QuickViewModal = () => {

    const {
        selectedProduct,
        isQuickViewOpen,
        setIsQuickViewOpen,

        toggleWishlist,
        isWishlisted,

        addToCart,
    } = useProducts();

    if (
        !isQuickViewOpen ||
        !selectedProduct
    ) {
        return null;
    }

    // ==========================================
    // Product Data
    // ==========================================

    const image =
        selectedProduct.main_image ||
        selectedProduct.images?.[0]?.image ||
        "https://via.placeholder.com/500";

    const category =
        selectedProduct.category_details
            ?.name || "Category";

    const brand =
        selectedProduct.brand_details
            ?.name || "Brand";

    const rating =
        Number(
            selectedProduct.average_rating
        ) || 0;

    const reviews =
        Number(
            selectedProduct.review_count
        ) || 0;

    const price =
        Number(
            selectedProduct.discount_price ||
            selectedProduct.price
        );

    const oldPrice =
        Number(
            selectedProduct.price
        );

    return (

        <div
            className="quick-view-overlay"
            onClick={() =>
                setIsQuickViewOpen(false)
            }
        >

            <div
                className="quick-view-modal"
                onClick={(e) =>
                    e.stopPropagation()
                }
            >

                {/* Close */}

                <button
                    className="quick-close"
                    onClick={() =>
                        setIsQuickViewOpen(false)
                    }
                >
                    <FiX />
                </button>

                {/* Image */}

                <div className="quick-image">

                    <img
                        src={image}
                        alt={selectedProduct.name}
                    />

                </div>

                {/* Content */}

                <div className="quick-content">

                    <span className="quick-category">

                        {category}

                    </span>

                    <h2>

                        {selectedProduct.name}

                    </h2>

                    <p className="quick-brand">

                        Brand :
                        {" "}
                        <strong>
                            {brand}
                        </strong>

                    </p>

                    {/* Rating */}

                    <div className="quick-rating">

                        {[1,2,3,4,5].map((star)=>(
                            <FiStar
                                key={star}
                                color={
                                    star <=
                                    Math.round(rating)
                                        ? "#F59E0B"
                                        : "#D1D5DB"
                                }
                            />
                        ))}

                        <span>

                            {rating}

                        </span>

                        <small>

                            ({reviews} Reviews)

                        </small>

                    </div>

                    {/* Price */}

                    <div className="quick-price">

                        <span className="quick-current">

                            ₹
                            {price.toLocaleString()}

                        </span>

                        {selectedProduct.discount_price && (

                            <span className="quick-old">

                                ₹
                                {oldPrice.toLocaleString()}

                            </span>

                        )}

                    </div>

                    {/* Stock */}

                    <p className="quick-stock">

                        Stock :

                        {" "}

                        <strong>

                            {selectedProduct.stock > 0
                                ? "In Stock"
                                : "Out Of Stock"}

                        </strong>

                    </p>

                    {/* Description */}

                    <p className="quick-description">

                        {selectedProduct.description}

                    </p>

                    {/* Actions */}

                    <div className="quick-actions">

                        <button
                            className="wishlist-btn"
                            onClick={() =>
                                toggleWishlist(
                                    selectedProduct
                                )
                            }
                        >

                            <FiHeart
                                fill={
                                    isWishlisted(
                                        selectedProduct.id
                                    )
                                        ? "#EF4444"
                                        : "none"
                                }
                            />

                            {isWishlisted(
                                selectedProduct.id
                            )
                                ? "Wishlisted"
                                : "Wishlist"}

                        </button>

                        <button
                            className="cart-btn"
                            onClick={() => {

                                addToCart(
                                    selectedProduct
                                );

                                setIsQuickViewOpen(
                                    false
                                );

                            }}
                        >

                            <FiShoppingCart />

                            Add To Cart

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default QuickViewModal;