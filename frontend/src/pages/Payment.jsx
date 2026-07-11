import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
    createPaymentOrder,
    verifyPayment,
} from "../api/paymentApi";

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const orderId = location.state?.orderId;

    useEffect(() => {
        if (!orderId) {
            navigate("/orders");
            return;
        }

        startPayment();
    }, []);

    const startPayment = async () => {
        try {
            const order =
                await createPaymentOrder(orderId);

            const options = {
                key: order.key,
                amount: order.amount,
                currency: order.currency,
                order_id: order.razorpay_order_id,
                name: "ShopSphere",
                description: "Order Payment",

                handler: async (response) => {
                    try {
                        const result =
                            await verifyPayment(response);

                        toast.success(result.message);

                        navigate("/order-success", {
                            state: {
                                orderId:
                                    result.order_number,
                            },
                        });

                    } catch (error) {

                        console.error(error);

                        toast.error(
                            "Payment verification failed."
                        );

                    }
                },

                theme: {
                    color: "#2563eb",
                },
            };

            const razorpay =
                new window.Razorpay(options);

            razorpay.open();

        } catch (error) {

            console.error(error);

            toast.error(
                "Unable to start payment."
            );

            navigate("/orders");

        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center">
            <h2 className="text-2xl font-semibold">
                Opening Razorpay...
            </h2>
        </div>
    );
};

export default Payment;