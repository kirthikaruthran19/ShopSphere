import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import PaymentMethod from "./PaymentMethod";
import ShippingAddress from "./ShippingAddress";

import useProducts from "../../hooks/useProducts";
import { checkout } from "../../services/checkoutService";
import {
    createPaymentOrder,
    verifyPayment,
} from "../../services/paymentService";
const CheckoutForm = () => {
    const navigate = useNavigate();

    const {
        cart,
        coupon,
        paymentMethod,
        clearCart,
        removeCoupon,
    } = useProducts();

    const [shippingAddress, setShippingAddress] =
        useState(null);

    const [loading, setLoading] =
        useState(false);

    const placeOrder = async () => {

        if (cart.length === 0) {
            toast.error("Your cart is empty.");
            return;
        }

        if (!shippingAddress) {
            toast.error(
                "Please select a shipping address."
            );
            return;
        }

        try {

            setLoading(true);

            const response = await checkout({
                shipping_address: shippingAddress,
                payment_method:
                    paymentMethod ===
                        "Cash on Delivery"
                        ? "cod"
                        : "razorpay",
                coupon_code:
                    coupon?.code || "",
            });

            if (paymentMethod === "Cash on Delivery") {

    await clearCart();

    removeCoupon();

    navigate("/order-success", {
        state: {
            orderId: response.order.order_number,
        },
    });

    return;
}

// Razorpay

const payment = await createPaymentOrder(
    response.order.id
);

const options = {

    key: payment.key,

    amount: payment.amount,

    currency: payment.currency,

    order_id: payment.razorpay_order_id,

    name: "ShopSphere",

    description: "ShopSphere Order",

    prefill: {
        name: "Rudra",
        email: "test@example.com",
        contact: "9585070532",
    },

    method: {
        upi: true,
        card: true,
        netbanking: true,
        wallet: true,
        emi: false,
        paylater: false,
    },

    handler: async function (res) {

        await verifyPayment({
            razorpay_order_id: res.razorpay_order_id,
            razorpay_payment_id: res.razorpay_payment_id,
            razorpay_signature: res.razorpay_signature,
        });

        removeCoupon();

        toast.success("Payment Successful");

        navigate("/order-success", {
            state: {
                orderId: response.order.order_number,
            },
        });

    },

    modal: {
        ondismiss() {
            toast.error("Payment Cancelled");
        }
    },

    theme: {
        color: "#2563eb",
    }
};

const razorpay = new window.Razorpay(options);


razorpay.open();

        } catch (error) {

            console.error(error);

            toast.error(
                error?.response?.data?.detail ||
                "Checkout failed."
            );

        } finally {

            setLoading(false);

        }

    };

    return (
        <div className="space-y-8">

            <ShippingAddress
                onSelect={setShippingAddress}
            />

            <PaymentMethod />

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

                <button
                    onClick={placeOrder}
                    disabled={loading}
                    className="w-full rounded-xl bg-blue-600 py-4 text-lg font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {loading
                        ? "Placing Order..."
                        : "Place Order"}
                </button>

            </div>

        </div>
    );
};

export default CheckoutForm;