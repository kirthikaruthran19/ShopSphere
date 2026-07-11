import {
    FaCreditCard,
    FaCheckCircle,
    FaClock,
} from "react-icons/fa";

const PaymentDetails = ({ order }) => {
    if (!order) return null;

    const paymentMethod =
        order.payment_method || "Cash on Delivery";

    const paymentStatus =
        order.payment_status || "pending";

    const transactionId =
        order.transaction_id ||
        order.payment?.transaction_id ||
        "Not Available";

    const paymentDate =
        order.created_at
            ? new Date(order.created_at).toLocaleString()
            : "N/A";

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center gap-3">

                <div className="rounded-full bg-purple-100 p-3 text-purple-600">
                    <FaCreditCard />
                </div>

                <h2 className="text-xl font-bold text-slate-800">
                    Payment Details
                </h2>

            </div>

            <div className="space-y-5">

                {/* Payment Method */}

                <div className="flex items-center justify-between">

                    <span className="text-slate-500">
                        Payment Method
                    </span>

                    <span className="font-semibold capitalize text-slate-800">
                        {paymentMethod}
                    </span>

                </div>

                {/* Payment Status */}

                <div className="flex items-center justify-between">

                    <span className="text-slate-500">
                        Payment Status
                    </span>

                    <span
                        className={`flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
                            paymentStatus.toLowerCase() === "paid"
                                ? "bg-green-100 text-green-700"
                                : "bg-yellow-100 text-yellow-700"
                        }`}
                    >
                        {paymentStatus.toLowerCase() === "paid" ? (
                            <FaCheckCircle />
                        ) : (
                            <FaClock />
                        )}

                        {paymentStatus.charAt(0).toUpperCase() +
                            paymentStatus.slice(1)}
                    </span>

                </div>

                {/* Transaction ID */}

                <div className="flex items-center justify-between">

                    <span className="text-slate-500">
                        Transaction ID
                    </span>

                    <span className="font-semibold text-slate-800">
                        {transactionId}
                    </span>

                </div>

                {/* Payment Date */}

                <div className="flex items-center justify-between">

                    <span className="text-slate-500">
                        Payment Date
                    </span>

                    <span className="font-semibold text-slate-800">
                        {paymentDate}
                    </span>

                </div>

                {/* Total */}

                <div className="flex items-center justify-between border-t pt-4">

                    <span className="text-slate-500">
                        Total Amount
                    </span>

                    <span className="text-xl font-bold text-blue-600">
                        ₹
                        {Number(
                            order.total_amount || 0
                        ).toLocaleString()}
                    </span>

                </div>

            </div>

        </div>
    );
};

export default PaymentDetails;