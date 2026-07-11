import { FaUser } from "react-icons/fa";

const CustomerDetails = ({ customer }) => {
    if (!customer) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-slate-800">
                    Customer Information
                </h2>

                <p className="mt-4 text-slate-500">
                    Customer information not available.
                </p>
            </div>
        );
    }

    const fullName =
        customer.full_name ||
        customer.name ||
        customer.username ||
        "N/A";

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mb-5 flex items-center gap-3">

                <div className="rounded-full bg-blue-100 p-3 text-blue-600">
                    <FaUser />
                </div>

                <h2 className="text-xl font-bold text-slate-800">
                    Customer Information
                </h2>

            </div>

            <div className="space-y-4">

                <div>
                    <p className="text-sm text-slate-500">
                        Full Name
                    </p>

                    <p className="font-semibold text-slate-800">
                        {fullName}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Username
                    </p>

                    <p className="font-semibold text-slate-800">
                        {customer.username || "N/A"}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Email
                    </p>

                    <p className="font-semibold text-slate-800">
                        {customer.email || "N/A"}
                    </p>
                </div>

            </div>

        </div>
    );
};

export default CustomerDetails;