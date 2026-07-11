import API from "./axios";

// ======================================
// Create Razorpay Order
// ======================================

export const createPaymentOrder = async (orderId) => {
    const response = await API.post(
        "payments/create_order/",
        {
            order: orderId,
        }
    );

    return response.data;
};

// ======================================
// Verify Payment
// ======================================

export const verifyPayment = async (data) => {
    const response = await API.post(
        "payments/verify/",
        data
    );

    return response.data;
};