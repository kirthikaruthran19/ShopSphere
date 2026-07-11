import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { motion } from "framer-motion";

const EmptyCart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm"
    >
      <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-blue-100">
        <FaShoppingCart className="text-5xl text-blue-600" />
      </div>

      <h2 className="mb-3 text-3xl font-bold text-slate-800">
        Your Cart is Empty
      </h2>

      <p className="mx-auto mb-8 max-w-md text-slate-500">
        Looks like you haven't added any products yet.
        Browse our collection and find something you'll love.
      </p>

      <Link to="/products">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Continue Shopping
        </motion.button>
      </Link>
    </motion.div>
  );
};

export default EmptyCart;