import { Link } from "react-router-dom";
import {
    FaHeart,
    FaShoppingCart,
    FaTrash,
} from "react-icons/fa";

import useProducts from "../hooks/useProducts";

const Wishlist = () => {

    const {
        wishlist,
        addToCart,
        removeFromWishlist,
    } = useProducts();

    const moveToCart = (item) => {

        addToCart(item.product_details);

        removeFromWishlist(item.id);

    };

    return (

        <section className="min-h-screen bg-slate-50 pt-28 pb-12">

            <div className="mx-auto max-w-6xl px-6">

                {/* Heading */}

                <div className="mb-8">

                    <h1 className="text-4xl font-bold text-slate-800">
                        My Wishlist
                    </h1>

                    <p className="mt-2 text-slate-500">
                        {wishlist.length} item(s) saved
                    </p>

                </div>

                {/* Empty */}

                {wishlist.length === 0 ? (

                    <div className="rounded-3xl bg-white p-12 text-center shadow-sm">

                        <FaHeart className="mx-auto mb-5 text-6xl text-red-500" />

                        <h2 className="text-2xl font-bold">
                            Your Wishlist is Empty
                        </h2>

                        <p className="mt-3 text-slate-500">
                            Save your favourite products here.
                        </p>

                        <Link
                            to="/products"
                            className="mt-8 inline-block rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
                        >
                            Continue Shopping
                        </Link>

                    </div>

                ) : (

                    <div className="space-y-5">

                        {wishlist.map((item) => {

                            const product =
                                item.product_details;

                            const image =
                                product.main_image ||
                                product.images?.[0]?.image ||
                                "https://via.placeholder.com/150";

                            const price =
                                Number(
                                    product.discount_price ||
                                    product.price
                                );

                            return (

                                <div
                                    key={item.id}
                                    className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl bg-white p-5 shadow-sm"
                                >

                                    {/* Product */}

                                    <div className="flex items-center gap-5">

                                        <img
                                            src={image}
                                            alt={product.name}
                                            className="h-24 w-24 rounded-xl object-cover"
                                        />

                                        <div>

                                            <h3 className="text-xl font-semibold text-slate-800">
                                                {product.name}
                                            </h3>

                                            <p className="mt-2 text-sm text-slate-500">
                                                {
                                                    product.category_details
                                                        ?.name
                                                }
                                            </p>

                                            <p className="mt-2 text-xl font-bold text-blue-600">
                                                ₹
                                                {price.toLocaleString()}
                                            </p>

                                        </div>

                                    </div>

                                    {/* Buttons */}

                                    <div className="flex flex-wrap gap-3">

                                        <button
                                            onClick={() =>
                                                moveToCart(
                                                    item
                                                )
                                            }
                                            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                                        >

                                            <FaShoppingCart />

                                            Move to Cart

                                        </button>

                                        <button
                                            onClick={() =>
                                                removeFromWishlist(
                                                    item.id
                                                )
                                            }
                                            className="rounded-xl border border-red-500 p-4 text-red-500 hover:bg-red-500 hover:text-white"
                                        >

                                            <FaTrash />

                                        </button>

                                    </div>

                                </div>

                            );

                        })}

                    </div>

                )}

            </div>

        </section>

    );

};

export default Wishlist;