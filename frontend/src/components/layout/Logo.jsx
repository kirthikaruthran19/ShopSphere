import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";

function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3"
    >
      <img
        src={logo}
        alt="ShopSphere Logo"
        className="h-14 w-auto object-contain transition-transform duration-300 hover:scale-105"
      />

      <div className="hidden sm:block">
        <h1 className="text-2xl font-bold text-slate-900">
          ShopSphere
        </h1>

        <p className="text-xs tracking-wide text-slate-500">
          Premium Shopping Experience
        </p>
      </div>
    </Link>
  );
}

export default Logo;