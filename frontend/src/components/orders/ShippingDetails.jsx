import { FaMapMarkerAlt } from "react-icons/fa";

const ShippingDetails = ({ address }) => {
    if (!address) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

                <div className="mb-5 flex items-center gap-3">

                    <div className="rounded-full bg-green-100 p-3 text-green-600">
                        <FaMapMarkerAlt />
                    </div>

                    <h2 className="text-xl font-bold text-slate-800">
                        Shipping Address
                    </h2>

                </div>

                <p className="text-slate-500">
                    Shipping address not available.
                </p>

            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-5 flex items-center gap-3">

                <div className="rounded-full bg-green-100 p-3 text-green-600">
                    <FaMapMarkerAlt />
                </div>

                <h2 className="text-xl font-bold text-slate-800">
                    Shipping Address
                </h2>

            </div>

            <div className="space-y-4">

                <div>
                    <p className="text-sm text-slate-500">
                        Full Name
                    </p>

                    <p className="font-semibold text-slate-800">
                        {address.full_name || "N/A"}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Phone Number
                    </p>

                    <p className="font-semibold text-slate-800">
                        {address.phone || "N/A"}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Address
                    </p>

                    <p className="font-semibold text-slate-800">
                        {address.address_line_1 || address.address || "N/A"}
                    </p>

                    {address.address_line_2 && (
                        <p className="text-slate-700">
                            {address.address_line_2}
                        </p>
                    )}
                </div>

                <div className="grid gap-4 md:grid-cols-2">

                    <div>
                        <p className="text-sm text-slate-500">
                            City
                        </p>

                        <p className="font-semibold text-slate-800">
                            {address.city || "N/A"}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">
                            State
                        </p>

                        <p className="font-semibold text-slate-800">
                            {address.state || "N/A"}
                        </p>
                    </div>

                </div>

                <div className="grid gap-4 md:grid-cols-2">

                    <div>
                        <p className="text-sm text-slate-500">
                            ZIP Code
                        </p>

                        <p className="font-semibold text-slate-800">
                            {address.zip_code || "N/A"}
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-slate-500">
                            Country
                        </p>

                        <p className="font-semibold text-slate-800">
                            {address.country || "India"}
                        </p>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default ShippingDetails;