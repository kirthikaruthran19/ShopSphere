import {
    FaCheckCircle,
    FaCircle,
} from "react-icons/fa";

const timeline = [
    {
        key: "pending",
        title: "Order Placed",
    },
    {
        key: "confirmed",
        title: "Order Confirmed",
    },
    {
        key: "packed",
        title: "Packed",
    },
    {
        key: "shipped",
        title: "Shipped",
    },
    {
        key: "out_for_delivery",
        title: "Out for Delivery",
    },
    {
        key: "delivered",
        title: "Delivered",
    },
];

const OrderTimeline = ({ status }) => {
    const currentStatus =
        (status || "pending").toLowerCase();

    let statusIndex = timeline.findIndex(
        (item) => item.key === currentStatus
    );

    if (statusIndex === -1) {
        statusIndex = 0;
    }

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="mb-8 text-xl font-bold text-slate-800">
                Order Timeline
            </h2>

            <div className="space-y-6">

                {timeline.map((step, index) => {

                    const completed =
                        currentStatus === "cancelled"
                            ? false
                            : index <= statusIndex;

                    return (
                        <div
                            key={step.key}
                            className="flex items-start gap-4"
                        >

                            <div className="mt-1">

                                {completed ? (
                                    <FaCheckCircle className="text-2xl text-green-500" />
                                ) : (
                                    <FaCircle className="text-lg text-slate-300" />
                                )}

                            </div>

                            <div className="flex-1">

                                <h3
                                    className={`font-semibold ${
                                        completed
                                            ? "text-slate-800"
                                            : "text-slate-400"
                                    }`}
                                >
                                    {step.title}
                                </h3>

                                <p className="mt-1 text-sm text-slate-500">
                                    {currentStatus === "cancelled"
                                        ? "Cancelled"
                                        : completed
                                        ? "Completed"
                                        : "Waiting"}
                                </p>

                            </div>

                        </div>
                    );
                })}

                {currentStatus === "cancelled" && (
                    <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-center font-semibold text-red-600">
                        This order has been cancelled.
                    </div>
                )}

            </div>

        </div>
    );
};

export default OrderTimeline;