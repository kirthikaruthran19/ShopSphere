import CartItem from "./CartItem";
import useProducts from "../../hooks/useProducts";

const CartList = () => {
    const { cart } = useProducts();

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="hidden md:grid md:grid-cols-[3.5fr_1.2fr_1.4fr_1.2fr_0.8fr] items-center bg-slate-100 px-8 py-5 font-semibold text-slate-700">

                <div>Product</div>

                <div className="text-center">
                    Price
                </div>

                <div className="text-center">
                    Quantity
                </div>

                <div className="text-center">
                    Total
                </div>

                <div className="text-center">
                    Remove
                </div>

            </div>

            {cart.length > 0 ? (
                cart.map((item) => (
                    <CartItem
                        key={item.id}
                        product={item}
                    />
                ))
            ) : (
                <div className="p-8 text-center text-slate-500">
                    Your cart is empty.
                </div>
            )}

        </div>
    );
};

export default CartList;