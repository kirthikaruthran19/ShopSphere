import { FiShoppingBag, FiGrid } from "react-icons/fi";
import { motion } from "framer-motion";
const HeroButtons = () => {
  return (
    <motion.div
  className="hero-buttons"
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    delay: .3,
    duration: .6
  }}
>
      <button className="hero-btn hero-btn-primary">
        <FiShoppingBag className="hero-btn-icon" />
        <span>Shop Now</span>
      </button>

      <button className="hero-btn hero-btn-secondary">
        <FiGrid className="hero-btn-icon" />
        <span>Explore Products</span>
      </button>
    </motion.div>
  );
};

export default HeroButtons;