import { FaTrash } from "react-icons/fa";
import { motion } from "framer-motion";
import useProducts from "../../hooks/useProducts";

const CartItem = ({ product }) => {

    const {
        updateCartQuantity,
        removeFromCart,
    } = useProducts();

    const image =
        product.product_image ||
        "https://via.placeholder.com/150";

    const price =
        Number(product.price || 0);

    const subtotal =
        Number(product.subtotal || 0);

    return (
        <motion.div
            layout
            whileHover={{
                backgroundColor: "#f8fafc",
            }}
            transition={{
                duration: 0.2,
            }}
            className="border-b border-slate-200 last:border-none"
        >
            <div className="grid items-center px-8 py-6 md:grid-cols-[3.5fr_1.2fr_1.4fr_1.2fr_0.8fr]">

                {/* Product */}

                <div className="flex items-center gap-5">

                    <img
                        src={image}
                        alt={product.product_name}
                        className="h-24 w-24 rounded-xl border border-slate-200 object-cover"
                    />

                    <div>

                        <h3 className="text-lg font-semibold text-slate-800">
                            {product.product_name}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                            Premium Product
                        </p>

                    </div>

                </div>

                {/* Price */}

                <div className="text-center text-lg font-semibold text-slate-700">
                    ₹{price.toLocaleString()}
                </div>

                {/* Quantity */}

                <div className="flex justify-center">

                    <div className="flex overflow-hidden rounded-xl border border-slate-300">

                        <button
                            onClick={() =>
                                updateCartQuantity(
                                    product.id,
                                    "decrease"
                                )
                            }
                            className="px-4 py-2 hover:bg-slate-100"
                        >
                            −
                        </button>

                        <span className="flex w-12 items-center justify-center font-semibold">
                            {product.quantity}
                        </span>

                        <button
                            onClick={() =>
                                updateCartQuantity(
                                    product.id,
                                    "increase"
                                )
                            }
                            className="px-4 py-2 hover:bg-slate-100"
                        >
                            +
                        </button>

                    </div>

                </div>

                {/* Subtotal */}

                <div className="text-center text-xl font-bold text-blue-600">
                    ₹{subtotal.toLocaleString()}
                </div>

                {/* Remove */}

                <div className="flex justify-center">

                    <button
                        onClick={() =>
                            removeFromCart(product.id)
                        }
                        className="rounded-full p-3 text-red-500 transition hover:bg-red-50 hover:text-red-600"
                    >
                        <FaTrash />
                    </button>

                </div>

            </div>
        </motion.div>
    );
};

export default CartItem;