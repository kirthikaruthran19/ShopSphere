import OrderCard from "./OrderCard";

const OrderList = ({ orders, refreshOrders }) => {
    const sortedOrders = [...orders].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );

    return (
        <div className="space-y-8">
            {sortedOrders.map((order) => (
                <OrderCard
                    key={order.id}
                    order={order}
                    refreshOrders={refreshOrders}
                />
            ))}
        </div>
    );
};

export default OrderList;