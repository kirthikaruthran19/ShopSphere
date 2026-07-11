import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import useProducts from "../../hooks/useProducts";

const CartSummary = () => {
  const {
    cart,
    coupon,
    applyCoupon,
    removeCoupon,
  } = useProducts();

  const [couponCode, setCouponCode] = useState("");

  // ==========================================
  // Calculations
  // ==========================================

  const subtotal = useMemo(() => {
    return cart.reduce((total, item) => {
      return total + Number(item.subtotal || 0);
    }, 0);
  }, [cart]);

  const shipping = 0;

  const gst = subtotal * 0.18;

  const discount = coupon
    ? Number(coupon.discount)
    : 0;

  const grandTotal =
    subtotal +
    shipping +
    gst -
    discount;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-3xl font-bold text-slate-800">
        Order Summary
      </h2>

      {/* Subtotal */}

      <div className="mb-4 flex items-center justify-between">

        <span className="text-slate-600">
          Subtotal
        </span>

        <span className="font-semibold">
          ₹
          {subtotal.toLocaleString()}
        </span>

      </div>

      {/* Shipping */}

      <div className="mb-4 flex items-center justify-between">

        <span className="text-slate-600">
          Shipping
        </span>

        <span className="font-semibold text-green-600">
          FREE
        </span>

      </div>

      {/* GST */}

      <div className="mb-6 flex items-center justify-between">

        <span className="text-slate-600">
          GST (18%)
        </span>

        <span className="font-semibold">
          ₹
          {gst.toLocaleString(
            undefined,
            {
              maximumFractionDigits: 0,
            }
          )}
        </span>

      </div>

      <hr className="mb-6" />

      {/* Coupon */}

      <div className="mb-6">

        <h3 className="mb-3 text-lg font-semibold">
          Coupon Code
        </h3>

        <div className="flex gap-2">

          <input
            type="text"
            value={couponCode}
            onChange={(e) =>
              setCouponCode(
                e.target.value
              )
            }
            placeholder="Enter Coupon"
            className="flex-1 rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />

          <button
            onClick={() =>
              applyCoupon(
                couponCode,
                subtotal
              )
            }
            className="rounded-xl bg-blue-600 px-5 font-semibold text-white hover:bg-blue-700"
          >
            Apply
          </button>

        </div>

      </div>

      {/* Discount */}

      {coupon && (

        <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4">

          <div className="flex items-center justify-between">

            <span className="font-semibold text-green-700">
              Discount ({coupon.code})
            </span>

            <span className="font-bold text-green-700">
              -₹
              {Number(
                coupon.discount
              ).toLocaleString()}
            </span>

          </div>

          <button
            onClick={
              removeCoupon
            }
            className="mt-3 text-sm font-medium text-red-500 hover:underline"
          >
            Remove Coupon
          </button>

        </div>

      )}

      <hr className="mb-6" />

      {/* Grand Total */}

      <div className="mb-8 flex items-center justify-between">

        <span className="text-2xl font-bold">
          Total
        </span>

        <span className="text-3xl font-bold text-blue-600">
          ₹
          {grandTotal.toLocaleString(
            undefined,
            {
              maximumFractionDigits: 0,
            }
          )}
        </span>

      </div>

      {/* Continue Shopping */}

      <Link to="/products">

        <button className="mb-4 w-full rounded-xl border border-slate-300 py-3 font-semibold hover:bg-slate-100">

          Continue Shopping

        </button>

      </Link>

      {/* Checkout */}

      <Link to="/checkout">
        <button className="w-full rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700">
          Proceed to Checkout
        </button>
      </Link>

    </div>
  );
};

export default CartSummary;