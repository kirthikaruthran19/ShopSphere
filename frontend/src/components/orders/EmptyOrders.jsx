import { Link } from "react-router-dom";
import { FaBoxOpen } from "react-icons/fa";

const EmptyOrders = () => {
  return (
    <div className="rounded-2xl bg-white p-12 text-center shadow-sm">

      <FaBoxOpen className="mx-auto mb-6 text-6xl text-slate-400" />

      <h2 className="mb-3 text-3xl font-bold">
        No Orders Yet
      </h2>

      <p className="mb-8 text-slate-500">
        Looks like you haven't placed any orders.
      </p>

      <Link to="/">
        <button className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700">
          Start Shopping
        </button>
      </Link>

    </div>
  );
};

export default EmptyOrders;