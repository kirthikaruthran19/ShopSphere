import { Link, useLocation, Navigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

const OrderSuccess = () => {
    const { state } = useLocation();

    if (!state?.orderId) {
        return <Navigate to="/orders" replace />;
    }

    return (
        <section className="min-h-screen bg-slate-50 pt-28 pb-12">

            <div className="mx-auto max-w-2xl px-6">

                <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">

                    <FaCheckCircle className="mx-auto mb-6 text-7xl text-green-500" />

                    <h1 className="mb-4 text-4xl font-bold text-slate-800">
                        Order Placed Successfully!
                    </h1>

                    <p className="mb-8 text-slate-600">
                        Thank you for shopping with ShopSphere.
                        Your order has been placed successfully.
                    </p>

                    <div className="mb-8 rounded-xl bg-slate-100 p-6">

                        <p className="text-slate-500">
                            Order Number
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-blue-600">
                            {state.orderId}
                        </h2>

                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">

                        <Link to="/orders">

                            <button className="w-full rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700">
                                View My Orders
                            </button>

                        </Link>

                        <Link to="/">

                            <button className="w-full rounded-xl border border-slate-300 px-8 py-3 font-semibold transition hover:bg-slate-100">
                                Continue Shopping
                            </button>

                        </Link>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default OrderSuccess;