import { FaBoxOpen } from "react-icons/fa";

const ProductList = ({ products = [] }) => {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-6 flex items-center gap-3">

                <div className="rounded-full bg-blue-100 p-3 text-blue-600">
                    <FaBoxOpen />
                </div>

                <h2 className="text-xl font-bold text-slate-800">
                    Ordered Products
                </h2>

            </div>

            {products.length === 0 ? (
                <div className="py-10 text-center text-slate-500">
                    No products found.
                </div>
            ) : (
                <div className="space-y-5">

                    {products.map((item) => {

                        const image =
                            item.product_image ||
                            item.product?.image ||
                            "/images/no-image.png";

                        const name =
                            item.product_name ||
                            item.product?.name ||
                            "Product";

                        const category =
                            item.product?.category_details?.name ||
                            item.category ||
                            "Category";

                        const quantity =
                            Number(item.quantity || 0);

                        const unitPrice =
                            Number(item.price || 0);

                        const subtotal =
                            Number(
                                item.subtotal ||
                                unitPrice * quantity
                            );

                        return (
                            <div
                                key={item.id}
                                className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 transition hover:shadow-sm md:flex-row md:items-center"
                            >

                                {/* Product Image */}

                                <img
                                    src={image}
                                    alt={name}
                                    className="h-24 w-24 rounded-xl border border-slate-200 object-cover"
                                />

                                {/* Product Details */}

                                <div className="flex-1">

                                    <h3 className="text-lg font-semibold text-slate-800">
                                        {name}
                                    </h3>

                                    <p className="mt-1 text-sm text-slate-500">
                                        {category}
                                    </p>

                                    {item.sku && (
                                        <p className="mt-1 text-sm text-slate-500">
                                            SKU : {item.sku}
                                        </p>
                                    )}

                                    <div className="mt-3 flex flex-wrap gap-6 text-sm text-slate-600">

                                        <div>
                                            <span className="font-medium">
                                                Quantity :
                                            </span>{" "}
                                            {quantity}
                                        </div>

                                        <div>
                                            <span className="font-medium">
                                                Unit Price :
                                            </span>{" "}
                                            ₹{unitPrice.toLocaleString()}
                                        </div>

                                    </div>

                                </div>

                                {/* Total */}

                                <div className="text-right">

                                    <p className="text-sm text-slate-500">
                                        Total
                                    </p>

                                    <h3 className="text-2xl font-bold text-blue-600">
                                        ₹{subtotal.toLocaleString()}
                                    </h3>

                                </div>

                            </div>
                        );
                    })}

                </div>
            )}

        </div>
    );
};

export default ProductList;