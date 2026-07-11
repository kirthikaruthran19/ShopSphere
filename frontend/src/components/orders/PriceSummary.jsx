import { FaReceipt } from "react-icons/fa";

const PriceSummary = ({ order }) => {
    if (!order) return null;

    const subtotal = Number(order.subtotal || 0);
    const shipping = Number(order.shipping_charge || 0);
    const tax = Number(order.tax || 0);
    const discount = Number(order.discount || 0);
    const total = Number(order.total_amount || 0);

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            {/* Header */}

            <div className="mb-6 flex items-center gap-3">

                <div className="rounded-full bg-orange-100 p-3 text-orange-600">
                    <FaReceipt />
                </div>

                <h2 className="text-xl font-bold text-slate-800">
                    Price Summary
                </h2>

            </div>

            {/* Summary */}

            <div className="space-y-4">

                <div className="flex justify-between">

                    <span className="text-slate-600">
                        Subtotal
                    </span>

                    <span className="font-semibold">
                        ₹{subtotal.toLocaleString()}
                    </span>

                </div>

                <div className="flex justify-between">

                    <span className="text-slate-600">
                        Shipping Charge
                    </span>

                    <span
                        className={`font-semibold ${
                            shipping === 0
                                ? "text-green-600"
                                : ""
                        }`}
                    >
                        {shipping === 0
                            ? "FREE"
                            : `₹${shipping.toLocaleString()}`}
                    </span>

                </div>

                <div className="flex justify-between">

                    <span className="text-slate-600">
                        GST (18%)
                    </span>

                    <span className="font-semibold">
                        ₹{tax.toLocaleString()}
                    </span>

                </div>

                {discount > 0 && (

                    <div className="flex justify-between text-green-600">

                        <span>
                            Discount
                        </span>

                        <span className="font-semibold">
                            -₹{discount.toLocaleString()}
                        </span>

                    </div>

                )}

            </div>

            <hr className="my-6" />

            {/* Grand Total */}

            <div className="flex items-center justify-between">

                <span className="text-2xl font-bold text-slate-800">
                    Grand Total
                </span>

                <span className="text-3xl font-bold text-blue-600">
                    ₹{total.toLocaleString()}
                </span>

            </div>

        </div>
    );
};

export default PriceSummary;