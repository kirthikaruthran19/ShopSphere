import CheckoutForm from "../components/checkout/CheckoutForm";
import CheckoutSummary from "../components/checkout/CheckoutSummary";

const Checkout = () => {
  return (
    <section className="min-h-screen bg-slate-50 pt-28 pb-12">
      <div className="mx-auto max-w-7xl px-6">

        <h1 className="mb-10 text-4xl font-bold">
          Checkout
        </h1>

        <div className="grid gap-8 lg:grid-cols-3">

          <div className="lg:col-span-2">
            <CheckoutForm />
          </div>

          <div>
            <CheckoutSummary />
          </div>

        </div>

      </div>
    </section>
  );
};

export default Checkout;