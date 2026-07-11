import api from "../api/axios";

// ==========================
// Get My Orders
// ==========================
export const getOrders = async () => {
    const response = await api.get("orders/orders/my_orders/");
    return response.data;
};

// ==========================
// Get Single Order
// ==========================
export const getOrder = async (id) => {
    const response = await api.get(`orders/orders/${id}/`);
    return response.data;
};

// ==========================
// Cancel Order
// ==========================
export const cancelOrder = async (id) => {
    const response = await api.post(`orders/orders/${id}/cancel/`);
    return response.data;
};

// ==========================
// Checkout
// ==========================
export const checkout = async (data) => {
    const response = await api.post(
        "orders/orders/checkout/",
        data
    );
    return response.data;
};