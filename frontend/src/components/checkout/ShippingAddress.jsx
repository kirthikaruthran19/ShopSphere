import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
    getShippingAddresses,
    setDefaultShippingAddress,
} from "../../api/productApi";

const ShippingAddress = ({ onSelect }) => {
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAddresses();
    }, []);

    const loadAddresses = async () => {
        try {
            setLoading(true);

            const data = await getShippingAddresses();

            console.log("Shipping API Response:", data);

            const list = data.results || data;

            console.log("Address List:", list);

            setAddresses(list);

            const defaultAddress = list.find(
                (item) => item.is_default
            );

            if (defaultAddress && onSelect) {
                onSelect(defaultAddress.id);
            }

        } catch (error) {

            console.error(error);

            toast.error(
                "Unable to load shipping addresses."
            );

        } finally {
            setLoading(false);
        }
    };

    const changeDefault = async (id) => {
        try {

            await setDefaultShippingAddress(id);

            await loadAddresses();

            toast.success(
                "Default address updated."
            );

        } catch (error) {

            console.error(error);

            toast.error(
                "Unable to update address."
            );

        }
    };

    if (loading) {
        return (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                Loading Addresses...
            </div>
        );
    }

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <h2 className="mb-6 text-2xl font-bold">
                Shipping Address
            </h2>

            <div className="space-y-4">

                {addresses.length === 0 && (
                    <div className="rounded-xl border border-dashed p-6 text-center text-slate-500">
                        No shipping address found.
                        <br />
                        Please add one from your profile.
                    </div>
                )}

                {addresses.map((address) => (

                    <label
                        key={address.id}
                        className={`block cursor-pointer rounded-xl border p-4 transition ${address.is_default
                                ? "border-blue-600 bg-blue-50"
                                : "border-slate-200"
                            }`}
                    >

                        <div className="flex items-start justify-between">

                            <div>

                                <h3 className="font-semibold">
                                    {address.full_name}
                                </h3>

                                <p className="mt-1 text-sm text-slate-600">
                                    {address.address_line_1}
                                </p>

                                {address.address_line_2 && (
                                    <p className="text-sm text-slate-600">
                                        {address.address_line_2}
                                    </p>
                                )}

                                <p className="mt-1 text-sm text-slate-600">
                                    {address.city},{" "}
                                    {address.state} -{" "}
                                    {address.postal_code}
                                </p>

                                <p className="mt-1 text-sm text-slate-600">
                                    {address.phone}
                                </p>

                            </div>

                            <input
                                type="radio"
                                checked={address.is_default}
                                onChange={() => {
                                    changeDefault(address.id);

                                    if (onSelect) {
                                        onSelect(address.id);
                                    }
                                }}
                            />

                        </div>

                    </label>

                ))}

            </div>

        </div>
    );
};

export default ShippingAddress;