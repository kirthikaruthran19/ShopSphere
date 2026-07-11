import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import AuthLayout from "../../components/auth/AuthLayout";
import axiosInstance from "../../api/axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      toast.error("Please enter your email.");
      return;
    }

    try {
      setLoading(true);

      const response = await axiosInstance.post(
        "accounts/forgot-password/",
        {
          email,
        }
      );

      toast.success(response.data.message);
      setEmail("");

    } catch (error) {
      toast.error(
        error.response?.data?.email?.[0] ||
        error.response?.data?.message ||
        "Unable to send reset link."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Enter your email to receive a password reset link."
    >
      <form onSubmit={handleSubmit} className="space-y-5">

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className="w-full rounded-xl border px-4 py-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 py-3 text-white font-semibold"
        >
          {loading
            ? "Sending..."
            : "Send Reset Link"}
        </button>

        <p className="text-center text-sm">
          Remember your password?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-semibold"
          >
            Login
          </Link>
        </p>

      </form>
    </AuthLayout>
  );
};

export default ForgotPassword;