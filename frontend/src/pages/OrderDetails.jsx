import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import toast from "react-hot-toast";

import CustomerDetails from "../components/orders/CustomerDetails";
import ShippingDetails from "../components/orders/ShippingDetails";
import PaymentDetails from "../components/orders/PaymentDetails";
import ProductList from "../components/orders/ProductList";
import PriceSummary from "../components/orders/PriceSummary";
import OrderTimeline from "../components/orders/OrderTimeline";
import ActionButtons from "../components/orders/ActionButtons";

import { getOrder } from "../services/orderService";

const OrderDetails = () => {
    const { orderId } = useParams();

    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrder();
    }, [orderId]);

    const loadOrder = async () => {
        try {
            setLoading(true);

            const data = await getOrder(orderId);

            setOrder(data);

        } catch (error) {

            console.error(error);

            toast.error(
                error?.response?.data?.message ||
                "Unable to load order."
            );

        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <section className="min-h-screen bg-slate-50 pt-28 pb-12">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="flex h-80 items-center justify-center">
                        <h2 className="text-2xl font-semibold text-slate-600">
                            Loading...
                        </h2>
                    </div>
                </div>
            </section>
        );
    }

    if (!order) {
        return (
            <section className="min-h-screen bg-slate-50 pt-28 pb-12">
                <div className="mx-auto max-w-7xl px-6">

                    <div className="rounded-2xl bg-white p-10 text-center shadow-sm">

                        <h2 className="mb-4 text-3xl font-bold">
                            Order Not Found
                        </h2>

                        <Link to="/orders">
                            <button className="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white">
                                Back to Orders
                            </button>
                        </Link>

                    </div>

                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-slate-50 pt-28 pb-12">

            <div className="mx-auto max-w-7xl px-6">

                <Link
                    to="/orders"
                    className="mb-8 inline-flex items-center gap-2 text-blue-600 hover:underline"
                >
                    <FaArrowLeft />
                    Back to Orders
                </Link>

                <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

                    <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

                        <div>

                            <h1 className="text-4xl font-bold text-slate-800">
                                Order Details
                            </h1>

                            <p className="mt-2 text-slate-500">
                                Order No :
                                {" "}
                                {order.order_number}
                            </p>

                            <p className="mt-1 text-slate-500">
                                {new Date(
                                    order.created_at
                                ).toLocaleString()}
                            </p>

                        </div>

                        <span
                            className={`rounded-full px-5 py-2 font-semibold ${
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

                </div>

                <div className="mb-8 grid gap-8 lg:grid-cols-2">

                    <CustomerDetails
                        customer={order.user}
                    />

                    <ShippingDetails
                        address={order.shipping_address}
                    />

                </div>

                <div className="mb-8">

                    <PaymentDetails
                        order={order}
                    />

                </div>

                <div className="mb-8">

                    <ProductList
                        products={order.items}
                    />

                </div>

                <div className="mb-8 grid gap-8 lg:grid-cols-2">

                    <PriceSummary
                        order={order}
                    />

                    <OrderTimeline
                        status={order.order_status}
                    />

                </div>

                <ActionButtons
                    order={order}
                    refreshOrder={loadOrder}
                />

            </div>

        </section>
    );
};

export default OrderDetails;