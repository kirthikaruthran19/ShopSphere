import {
  FaCreditCard,
  FaMoneyBillWave,
  FaMobileAlt,
} from "react-icons/fa";

import useProducts from "../../hooks/useProducts";

const PaymentMethod = () => {
  const {
    paymentMethod,
    setPaymentMethod,
  } = useProducts();

  const paymentOptions = [
    {
      id: "UPI",
      title: "UPI",
      subtitle: "Google Pay, PhonePe, Paytm",
      icon: <FaMobileAlt size={22} />,
    },
    {
      id: "Credit Card",
      title: "Credit Card",
      subtitle: "Visa, MasterCard, RuPay",
      icon: <FaCreditCard size={22} />,
    },
    {
      id: "Debit Card",
      title: "Debit Card",
      subtitle: "All major banks",
      icon: <FaCreditCard size={22} />,
    },
    {
      id: "Cash on Delivery",
      title: "Cash on Delivery",
      subtitle: "Pay when your order arrives",
      icon: <FaMoneyBillWave size={22} />,
    },
  ];

  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">

      <h2 className="mb-6 text-2xl font-bold text-slate-800">
        Payment Method
      </h2>

      <div className="space-y-4">

        {paymentOptions.map((option) => (
          <label
            key={option.id}
            className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition ${
              paymentMethod === option.id
                ? "border-blue-600 bg-blue-50"
                : "border-slate-200 hover:border-blue-400"
            }`}
          >

            <div className="flex items-center gap-4">

              <div className="text-blue-600">
                {option.icon}
              </div>

              <div>

                <h3 className="font-semibold text-slate-800">
                  {option.title}
                </h3>

                <p className="text-sm text-slate-500">
                  {option.subtitle}
                </p>

              </div>

            </div>

            <input
              type="radio"
              checked={paymentMethod === option.id}
              onChange={() =>
                setPaymentMethod(option.id)
              }
            />

          </label>
        ))}

      </div>

    </div>
  );
};

export default PaymentMethod;