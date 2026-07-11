import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
    FaBox,
    FaCalendarAlt,
    FaEye,
} from "react-icons/fa";

import { cancelOrder } from "../../services/orderService";

const OrderCard = ({ order, refreshOrders }) => {
    const [loading, setLoading] = useState(false);

    const products = order.items || [];

    const grandTotal =
        Number(order.total_amount || 0);

    const handleCancelOrder = async () => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmCancel) return;

        try {
            setLoading(true);

            const response = await cancelOrder(
                order.id
            );

            toast.success(
                response.message ||
                "Order cancelled successfully."
            );

            if (refreshOrders) {
                await refreshOrders();
            }

        } catch (error) {

            console.error(error);

            toast.error(
                error?.response?.data?.message ||
                "Unable to cancel order."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">

            {/* Header */}

            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 md:flex-row">

                <div className="space-y-2">

                    <div className="flex items-center gap-2">
                        <FaBox className="text-blue-600" />

                        <span className="font-semibold">
                            Order No :
                        </span>

                        <span className="text-slate-700">
                            {order.order_number}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <FaCalendarAlt className="text-green-600" />

                        <span className="text-slate-600">
                            {new Date(
                                order.created_at
                            ).toLocaleString()}
                        </span>
                    </div>

                </div>

                <span
                    className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold ${
                        order.order_status === "cancelled"
                            ? "bg-red-100 text-red-600"
                            : order.order_status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-green-100 text-green-700"
                    }`}
                >
                    {order.order_status}
                </span>

            </div>

            {/* Products */}

            <div className="space-y-4">

                {products.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center gap-4 rounded-xl border border-slate-100 p-3"
                    >

                        <img
                            src={
                                item.product_image ||
                                item.product?.image
                            }
                            alt={item.product_name}
                            className="h-16 w-16 rounded-lg border object-cover"
                        />

                        <div className="flex-1">

                            <h3 className="font-semibold text-slate-800">
                                {item.product_name}
                            </h3>

                            <p className="text-sm text-slate-500">
                                Quantity : {item.quantity}
                            </p>

                        </div>

                        <div className="font-bold text-blue-600">
                            ₹{Number(item.subtotal).toLocaleString()}
                        </div>

                    </div>
                ))}

            </div>

            <hr className="my-6" />

            {/* Footer */}

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">

                <div>

                    <p className="text-slate-500">
                        Grand Total
                    </p>

                    <h2 className="text-3xl font-bold text-blue-600">
                        ₹{grandTotal.toLocaleString()}
                    </h2>

                </div>

                <div className="flex flex-wrap gap-3">

                    <Link
                        to={`/orders/${order.id}`}
                    >
                        <button className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
                            <FaEye />
                            View Details
                        </button>
                    </Link>

                    {order.order_status ===
                        "pending" && (
                        <button
                            onClick={
                                handleCancelOrder
                            }
                            disabled={loading}
                            className="rounded-xl border border-red-500 px-6 py-3 font-semibold text-red-500 transition hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {loading
                                ? "Cancelling..."
                                : "Cancel Order"}
                        </button>
                    )}

                </div>

            </div>

        </div>
    );
};

export default OrderCard;