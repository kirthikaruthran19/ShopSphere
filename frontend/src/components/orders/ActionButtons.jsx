import { Link } from "react-router-dom";
import {
    FaDownload,
    FaShoppingCart,
    FaTimesCircle,
} from "react-icons/fa";
import toast from "react-hot-toast";

import useProducts from "../../hooks/useProducts";
import { cancelOrder } from "../../services/orderService";

const ActionButtons = ({ order, refreshOrder }) => {
    const { addToCart } = useProducts();

    // ==========================
    // Buy Again
    // ==========================

    const handleBuyAgain = async () => {
        try {
            for (const item of order.items || []) {
                await addToCart({
                    id: item.product,
                });
            }

            toast.success("Products added to cart.");

        } catch (error) {

            console.error(error);

            toast.error("Unable to add products.");

        }
    };

    // ==========================
    // Cancel Order
    // ==========================

    const handleCancelOrder = async () => {

        if (order.order_status !== "pending") {
            toast.error(
                "Only pending orders can be cancelled."
            );
            return;
        }

        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) return;

        try {

            const response = await cancelOrder(
                order.id
            );

            toast.success(
                response.message ||
                "Order cancelled successfully."
            );

            if (refreshOrder) {
                await refreshOrder();
            }

        } catch (error) {

            console.error(error);

            toast.error(
                error?.response?.data?.message ||
                "Unable to cancel order."
            );

        }

    };

    // ==========================
    // Download Invoice
    // ==========================

    const downloadInvoice = () => {
        window.open(
            `http://127.0.0.1:8000/api/orders/${order.id}/invoice/`,
            "_blank"
        );
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-xl font-bold text-slate-800">
                Order Actions
            </h2>

            <div className="grid gap-4 md:grid-cols-3">

                {/* Invoice */}

                <button
                    onClick={downloadInvoice}
                    className="flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
                >
                    <FaDownload />
                    Download Invoice
                </button>

                {/* Buy Again */}

                <Link to="/cart">

                    <button
                        onClick={handleBuyAgain}
                        className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-600 px-6 py-4 font-semibold text-white transition hover:bg-green-700"
                    >
                        <FaShoppingCart />
                        Buy Again
                    </button>

                </Link>

                {/* Cancel */}

                {order.order_status === "pending" && (

                    <button
                        onClick={handleCancelOrder}
                        className="flex items-center justify-center gap-3 rounded-xl bg-red-600 px-6 py-4 font-semibold text-white transition hover:bg-red-700"
                    >
                        <FaTimesCircle />
                        Cancel Order
                    </button>

                )}

            </div>

        </div>
    );
};

export default ActionButtons;