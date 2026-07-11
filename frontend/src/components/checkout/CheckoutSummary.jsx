import useProducts from "../../hooks/useProducts";

const CheckoutSummary = () => {
  const { cart, coupon } = useProducts();

  // ==========================
  // Calculations
  // ==========================

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const shipping = 0;

  const gst = subtotal * 0.18;

  const discount = coupon ? coupon.discount : 0;

  const grandTotal =
    subtotal + shipping + gst - discount;

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="sticky top-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      <h2 className="mb-6 text-2xl font-bold text-slate-800">
        Order Review
      </h2>

      {/* Products */}

      <div className="space-y-4">

        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border-b border-slate-100 pb-4"
          >
            <img
              src={item.image}
              alt={item.name}
              className="h-16 w-16 rounded-lg border object-cover"
            />

            <div className="flex-1">
              <h3 className="font-semibold text-slate-800">
                {item.name}
              </h3>

              <p className="text-sm text-slate-500">
                Qty : {item.quantity}
              </p>
            </div>

            <div className="font-semibold text-blue-600">
              ₹
              {(item.price * item.quantity).toLocaleString()}
            </div>
          </div>
        ))}

      </div>

      <hr className="my-6" />

      {/* Totals */}

      <div className="space-y-3">

        <div className="flex justify-between">
          <span>Total Items</span>

          <span>{totalItems}</span>
        </div>

        <div className="flex justify-between">
          <span>Subtotal</span>

          <span>
            ₹{subtotal.toLocaleString()}
          </span>
        </div>

        <div className="flex justify-between">
          <span>Shipping</span>

          <span className="text-green-600">
            FREE
          </span>
        </div>

        <div className="flex justify-between">
          <span>GST (18%)</span>

          <span>
            ₹
            {gst.toLocaleString(undefined, {
              maximumFractionDigits: 0,
            })}
          </span>
        </div>

        {coupon && (
          <div className="flex justify-between text-green-600">
            <span>
              Discount ({coupon.code})
            </span>

            <span>
              -₹
              {coupon.discount.toLocaleString(undefined, {
                maximumFractionDigits: 0,
              })}
            </span>
          </div>
        )}

      </div>

      <hr className="my-6" />

      {/* Grand Total */}

      <div className="flex justify-between text-2xl font-bold">

        <span>Total</span>

        <span className="text-blue-600">
          ₹
          {grandTotal.toLocaleString(undefined, {
            maximumFractionDigits: 0,
          })}
        </span>

      </div>

    </div>
  );
};

export default CheckoutSummary;