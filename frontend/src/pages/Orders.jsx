import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import OrderList from "../components/orders/OrderList";
import EmptyOrders from "../components/orders/EmptyOrders";
import { getOrders } from "../services/orderService";

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            setLoading(true);

            const data = await getOrders();

            setOrders(Array.isArray(data) ? data : data.results || []);
        } catch (error) {
            console.error(error);

            toast.error(
                error?.response?.data?.message ||
                "Unable to load orders."
            );
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <section className="min-h-screen bg-slate-50 pt-28 pb-12">
                <div className="mx-auto max-w-7xl px-6">
                    <div className="flex h-72 items-center justify-center">
                        <p className="text-lg font-medium text-slate-500">
                            Loading orders...
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-slate-50 pt-28 pb-12">
            <div className="mx-auto max-w-7xl px-6">

                <h1 className="mb-10 text-4xl font-bold text-slate-800">
                    My Orders
                </h1>

                {orders.length === 0 ? (
                    <EmptyOrders />
                ) : (
                    <OrderList
                        orders={orders}
                        refreshOrders={loadOrders}
                    />
                )}

            </div>
        </section>
    );
};

export default Orders;