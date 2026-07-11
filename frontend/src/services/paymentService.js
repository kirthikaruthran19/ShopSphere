import api from "../api/axios";

// Create Razorpay Order
export const createPaymentOrder = async (orderId) => {
    const response = await api.post(
        "payments/create-order/",
        {
            order: orderId,
        }
    );

    return response.data;
};

// Verify Payment
export const verifyPayment = async (data) => {
    const response = await api.post(
        "payments/verify/",
        data
    );

    return response.data;
};