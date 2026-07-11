import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUserCircle,
  FaUser,
  FaBox,
  FaHeart,
  FaCog,
  FaSignOutAlt,
  FaChevronDown,
} from "react-icons/fa";

function UserMenu() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  const orders =
    JSON.parse(localStorage.getItem("orders")) || [];

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  const logout = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "/login";
  };

  return (
    <div
      className="relative"
      ref={menuRef}
    >
      <motion.button
        whileHover={{
          scale: 1.05,
          y: -2,
        }}
        whileTap={{
          scale: 0.95,
        }}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm transition hover:shadow-lg"
      >
        <FaUserCircle className="text-2xl text-blue-600" />

        <span className="hidden font-medium md:block">
          Account
        </span>

        <FaChevronDown
          className={`text-xs transition ${
            open ? "rotate-180" : ""
          }`}
        />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: 10,
            }}
            transition={{
              duration: 0.2,
            }}
            className="absolute right-0 mt-3 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}

            <div className="border-b bg-slate-50 p-5">
              <div className="flex items-center gap-3">
                <FaUserCircle className="text-5xl text-blue-600" />

                <div>
                  <h3 className="font-semibold text-slate-800">
                    My Account
                  </h3>

                  <p className="text-sm text-slate-500">
                    Welcome back
                  </p>
                </div>
              </div>
            </div>

            {/* Menu */}

            <div className="py-2">

              <Link
                to="/profile"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-5 py-3 transition hover:bg-slate-100"
              >
                <FaUser className="text-blue-600" />
                My Profile
              </Link>

              <Link
                to="/orders"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-5 py-3 transition hover:bg-slate-100"
              >
                <div className="flex items-center gap-3">
                  <FaBox className="text-blue-600" />
                  My Orders
                </div>

                <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-600">
                  {orders.length}
                </span>
              </Link>

              <Link
                to="/wishlist"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-5 py-3 transition hover:bg-slate-100"
              >
                <FaHeart className="text-red-500" />
                Wishlist
              </Link>

              <Link
                to="/settings"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-5 py-3 transition hover:bg-slate-100"
              >
                <FaCog className="text-slate-600" />
                Settings
              </Link>

            </div>

            <div className="border-t p-3">
              <button
                onClick={logout}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500 py-3 font-semibold text-white transition hover:bg-red-600"
              >
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default UserMenu;