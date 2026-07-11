import { motion } from "framer-motion";

import Logo from "./Logo";
import DesktopMenu from "./DesktopMenu";
import SearchBar from "./SearchBar";
import NavIcons from "./NavIcons";
import UserMenu from "./UserMenu";
import ScrollProgress from "./ScrollProgress";

import useScroll from "../../hooks/useScroll";

function Navbar() {
  const scrolled = useScroll();

  return (
    <>
      <ScrollProgress />

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="
        fixed
        top-4
        left-1/2
        z-50
        w-[96%]
        max-w-7xl
        -translate-x-1/2
        rounded-3xl
        border
        border-white/30
        bg-white/70
        shadow-2xl
        backdrop-blur-xl
        "
      >
        <div
          className={`
            mx-auto
            flex
            items-center
            justify-between
            px-6
            transition-all
            duration-500
            ${scrolled ? "h-20" : "h-24"}
          `}
        >
          <Logo />

          <DesktopMenu />

          <SearchBar />

          <div className="flex items-center gap-5">
            <NavIcons />
            <UserMenu />
          </div>
        </div>
      </motion.header>
    </>
  );
}

export default Navbar;