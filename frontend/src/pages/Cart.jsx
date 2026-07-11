import CartList from "../components/cart/CartList";
import CartSummary from "../components/cart/CartSummary";
import EmptyCart from "../components/cart/EmptyCart";
import useProducts from "../hooks/useProducts";

const Cart = () => {
    const { cart } = useProducts();

    return (
        <section className="min-h-screen bg-slate-50 py-10">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">

                <h1 className="mb-8 text-4xl font-bold text-slate-800">
                    Shopping Cart
                </h1>

                {cart.length === 0 ? (
                    <EmptyCart />
                ) : (
                    <div className="grid gap-8 lg:grid-cols-3">

                        {/* Cart Items */}
                        <div className="lg:col-span-2">
                            <CartList />
                        </div>

                        {/* Order Summary */}
                        <div className="h-fit lg:sticky lg:top-28">
                            <CartSummary />
                        </div>

                    </div>
                )}

            </div>
        </section>
    );
};

export default Cart;