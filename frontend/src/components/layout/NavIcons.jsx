import { FaHeart, FaShoppingCart } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import NotificationBadge from "./NotificationBadge";
import useProducts from "../../hooks/useProducts";

function NavIcons() {
  const { wishlist, cart } = useProducts();

  return (
    <div className="flex items-center gap-5">

      {/* Wishlist */}
      {/* Wishlist */}
      <Link to="/wishlist">
        <motion.button
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
        >
          <FaHeart className="text-lg text-slate-700 hover:text-red-500" />
          <NotificationBadge count={wishlist.length} />
        </motion.button>
      </Link>

      {/* Cart */}
      <Link to="/cart">
        <motion.button
          whileHover={{ scale: 1.08, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
        >
          <FaShoppingCart className="text-lg text-slate-700 hover:text-blue-600" />
          <NotificationBadge count={cart.length} />
        </motion.button>
      </Link>

    </div>
  );
}

export default NavIcons;