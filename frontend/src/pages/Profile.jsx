import { FaUserCircle, FaBox, FaHeart, FaShoppingCart, FaEdit } from "react-icons/fa";
import { useState } from "react";
function Profile() {
    const user =
        JSON.parse(localStorage.getItem("currentUser")) || {};

    const orders =
        JSON.parse(localStorage.getItem("orders")) || [];

    const wishlist =
        JSON.parse(localStorage.getItem("wishlist")) || [];

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];
    const [showModal, setShowModal] = useState(false);

    const [formData, setFormData] = useState({
        fullName: user.fullName || "",
        email: user.email || "",
        phone: user.phone || "",
    });
    const saveProfile = () => {
        localStorage.setItem(
            "currentUser",
            JSON.stringify(formData)
        );

        setShowModal(false);

        window.location.reload();
    };

    return (
        <section className="min-h-screen bg-slate-50 pt-32 pb-12">
            <div className="mx-auto max-w-4xl px-6">

                {/* Heading */}

                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-slate-800">
                        My Profile
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Manage your account information.
                    </p>
                </div>

                {/* Profile Card */}

                <div className="rounded-3xl bg-white p-8 shadow-sm">

                    <div className="flex flex-col items-center">

                        <FaUserCircle className="text-8xl text-blue-600" />

                        <h2 className="mt-4 text-2xl font-bold text-slate-800">
                            {user.fullName || "Guest User"}
                        </h2>

                        <p className="mt-1 text-slate-500">
                            {user.email || "No Email"}
                        </p>

                        <p className="mt-1 text-slate-500">
                            {user.phone || "No Phone Number"}
                        </p>

                    </div>

                    {/* Statistics */}

                    <div className="mt-10 grid grid-cols-3 gap-5">

                        <div className="rounded-2xl bg-slate-100 p-5 text-center">

                            <FaBox className="mx-auto mb-2 text-2xl text-blue-600" />

                            <h3 className="text-2xl font-bold">
                                {orders.length}
                            </h3>

                            <p className="text-sm text-slate-500">
                                Orders
                            </p>

                        </div>

                        <div className="rounded-2xl bg-slate-100 p-5 text-center">

                            <FaHeart className="mx-auto mb-2 text-2xl text-red-500" />

                            <h3 className="text-2xl font-bold">
                                {wishlist.length}
                            </h3>

                            <p className="text-sm text-slate-500">
                                Wishlist
                            </p>

                        </div>

                        <div className="rounded-2xl bg-slate-100 p-5 text-center">

                            <FaShoppingCart className="mx-auto mb-2 text-2xl text-green-600" />

                            <h3 className="text-2xl font-bold">
                                {cart.length}
                            </h3>

                            <p className="text-sm text-slate-500">
                                Cart
                            </p>

                        </div>

                    </div>

                    {/* Edit Button */}

                    <div className="mt-10 flex justify-center">

                        <button
                            onClick={() => setShowModal(true)}
                            className="
    flex
    items-center
    gap-2
    rounded-xl
    bg-blue-600
    px-8
    py-3
    font-semibold
    text-white
    transition
    hover:bg-blue-700
  "
                        >
                            <FaEdit />
                            Edit Profile
                        </button>

                    </div>

                </div>

            </div>
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">

                        <h2 className="mb-6 text-2xl font-bold">
                            Edit Profile
                        </h2>

                        <div className="space-y-4">

                            <input
                                type="text"
                                placeholder="Full Name"
                                value={formData.fullName}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        fullName: e.target.value,
                                    })
                                }
                                className="w-full rounded-xl border p-3"
                            />

                            <input
                                type="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        email: e.target.value,
                                    })
                                }
                                className="w-full rounded-xl border p-3"
                            />

                            <input
                                type="text"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        phone: e.target.value,
                                    })
                                }
                                className="w-full rounded-xl border p-3"
                            />

                        </div>

                        <div className="mt-6 flex justify-end gap-3">

                            <button
                                onClick={() => setShowModal(false)}
                                className="rounded-xl border px-5 py-2"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={saveProfile}
                                className="rounded-xl bg-blue-600 px-5 py-2 text-white"
                            >
                                Save Changes
                            </button>

                        </div>

                    </div>
                </div>
            )}
        </section>
    );
}

export default Profile;