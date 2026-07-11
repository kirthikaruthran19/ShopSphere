import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHeart, FiShoppingCart, FiStar } from "react-icons/fi";

import { getProduct } from "../api/productApi";
import { useProductContext } from "../context/ProductContext";

const ProductDetails = () => {
    const { id } = useParams();

    const {
        addToCart,
        toggleWishlist,
        isWishlisted,
    } = useProductContext();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await getProduct(id);
                setProduct(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <h2 className="text-xl font-semibold">
                    Loading Product...
                </h2>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex justify-center items-center">
                <h2 className="text-red-500 text-xl">
                    Product Not Found
                </h2>
            </div>
        );
    }

    const image =
        product.images?.length > 0
            ? product.images[0].image
            : "/placeholder.png";

    return (
        <section className="max-w-7xl mx-auto px-6 py-16">

            <div className="grid lg:grid-cols-2 gap-12">

                {/* Image */}

                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <img
                        src={image}
                        alt={product.name}
                        className="w-full rounded-3xl shadow-xl"
                    />
                </motion.div>

                {/* Details */}

                <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-5"
                >

                    <h1 className="text-4xl font-bold">
                        {product.name}
                    </h1>

                    <div className="flex gap-3">

                        <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full">

                            {product.category_details?.name}

                        </span>

                        <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full">

                            {product.brand_details?.name}

                        </span>

                    </div>

                    <div className="flex items-center gap-2">

                        <FiStar className="text-yellow-500" />

                        <span>

                            {product.average_rating}

                        </span>

                        <span className="text-gray-500">

                            ({product.review_count} Reviews)

                        </span>

                    </div>

                    <h2 className="text-3xl font-bold text-indigo-600">

                        ₹
                        {product.discount_price || product.price}

                    </h2>

                    {product.discount_price && (

                        <p className="line-through text-gray-500">

                            ₹{product.price}

                        </p>

                    )}

                    <p className="text-gray-600 leading-8">

                        {product.description}

                    </p>

                    <div>

                        <span className="font-semibold">

                            Stock :

                        </span>

                        {product.stock > 0 ? (

                            <span className="text-green-600 ml-2">

                                {product.stock} Available

                            </span>

                        ) : (

                            <span className="text-red-600 ml-2">

                                Out Of Stock

                            </span>

                        )}

                    </div>

                    <div className="flex gap-4 pt-4">

                        <button
                            onClick={() => addToCart(product)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl flex items-center gap-2"
                        >
                            <FiShoppingCart />

                            Add To Cart
                        </button>

                        <button
                            onClick={() => toggleWishlist(product)}
                            className={`px-8 py-3 rounded-xl flex items-center gap-2 transition
                                ${
                                    isWishlisted(product.id)
                                        ? "bg-red-500 text-white"
                                        : "border"
                                }`}
                        >
                            <FiHeart />

                            {isWishlisted(product.id)
                                ? "Wishlisted"
                                : "Add Wishlist"}
                        </button>

                    </div>

                </motion.div>

            </div>

        </section>
    );
};

export default ProductDetails;