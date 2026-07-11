import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { navbarLinks } from "../../utils/navbarLinks";

function DesktopMenu() {
  return (
    <nav className="hidden items-center gap-8 lg:flex">
      {navbarLinks.map((link) => (
        <motion.div
          key={link.name}
          whileHover={{
            y: -2,
            scale: 1.05,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
          }}
        >
          <NavLink
            to={link.path}
            className={({ isActive }) =>
              `
              rounded-full
              px-5
              py-2
              font-medium
              transition-all
              duration-300
              ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
              }
              `
            }
          >
            {link.name}
          </NavLink>
        </motion.div>
      ))}
    </nav>
  );
}

export default DesktopMenu;