import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="mt-20 bg-gradient-to-r from-blue-500 via-blue-500 to-blue-500 text-blue-100">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">

        {/* Logo */}

        <div>

          <h2 className="text-4xl font-bold text-white">
            ShopSphere
          </h2>

          <p className="mt-5 leading-8 text-blue-100/80">
            Your one-stop destination for premium shopping.
            Discover quality products with secure checkout,
            fast delivery, and the best shopping experience.
          </p>

        </div>

        {/* Quick Links */}

        <div>

          <h3 className="mb-6 text-2xl font-semibold text-white">
            Quick Links
          </h3>

          <ul className="space-y-4">

            <li>
              <Link
                to="/"
                className="transition duration-300 hover:text-yellow-300"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/products"
                className="transition duration-300 hover:text-yellow-300"
              >
                Products
              </Link>
            </li>

            <li>
              <Link
                to="/categories"
                className="transition duration-300 hover:text-yellow-300"
              >
                Categories
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="transition duration-300 hover:text-yellow-300"
              >
                Contact
              </Link>
            </li>

          </ul>

        </div>

        {/* Customer */}

        <div>

          <h3 className="mb-6 text-2xl font-semibold text-white">
            Customer
          </h3>

          <ul className="space-y-4">

            <li>
              <Link
                to="/profile"
                className="transition duration-300 hover:text-yellow-300"
              >
                My Profile
              </Link>
            </li>

            <li>
              <Link
                to="/wishlist"
                className="transition duration-300 hover:text-yellow-300"
              >
                Wishlist
              </Link>
            </li>

            <li>
              <Link
                to="/cart"
                className="transition duration-300 hover:text-yellow-300"
              >
                Cart
              </Link>
            </li>

            <li>
              <Link
                to="/orders"
                className="transition duration-300 hover:text-yellow-300"
              >
                My Orders
              </Link>
            </li>

          </ul>

        </div>

        {/* Contact */}

        <div>

          <h3 className="mb-6 text-2xl font-semibold text-white">
            Contact Us
          </h3>

          <div className="space-y-5">

            <div className="flex items-center gap-3">

              <FaMapMarkerAlt className="text-xl text-yellow-300" />

              <span>Chennai, Tamil Nadu</span>

            </div>

            <div className="flex items-center gap-3">

              <FaPhoneAlt className="text-xl text-yellow-300" />

              <span>+91 9876543210</span>

            </div>

            <div className="flex items-center gap-3">

              <FaEnvelope className="text-xl text-yellow-300" />

              <span>shopsphere@gmail.com</span>

            </div>

          </div>

          {/* Social Icons */}

          <div className="mt-8 flex gap-4">

            <a
              href="#"
              className="rounded-full bg-white/10 p-3 transition-all duration-300 hover:scale-110 hover:bg-white hover:text-blue-600"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="rounded-full bg-white/10 p-3 transition-all duration-300 hover:scale-110 hover:bg-white hover:text-pink-600"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="rounded-full bg-white/10 p-3 transition-all duration-300 hover:scale-110 hover:bg-white hover:text-blue-700"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="#"
              className="rounded-full bg-white/10 p-3 transition-all duration-300 hover:scale-110 hover:bg-white hover:text-black"
            >
              <FaGithub />
            </a>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="border-t border-white/20">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-blue-100 md:flex-row">

          <p>
            © 2026 <span className="font-semibold">ShopSphere</span>. All Rights Reserved.
          </p>

          <div className="flex gap-6">

            <Link
              to="/privacy-policy"
              className="transition duration-300 hover:text-yellow-300"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="transition duration-300 hover:text-yellow-300"
            >
              Terms & Conditions
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;