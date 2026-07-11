import api from "../api/axios";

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

// ==========================
// Get Single Order
// ==========================

export const getOrder = async (id) => {
    const response = await api.get(
        `orders/orders/${id}/`
    );

    return response.data;
};

// ==========================
// My Orders
// ==========================

export const getMyOrders = async () => {
    const response = await api.get(
        "orders/orders/my_orders/"
    );

    return response.data;
};

// ==========================
// Cancel Order
// ==========================

export const cancelOrder = async (id) => {
    const response = await api.post(
        `orders/orders/${id}/cancel/`
    );

    return response.data;
};

// ==========================
// Download Invoice
// ==========================

export const downloadInvoice = (id) => {
    window.open(
        `http://127.0.0.1:8000/api/orders/orders/${id}/invoice/`,
        "_blank"
    );
};