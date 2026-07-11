import { FiShield } from "react-icons/fi";
import { motion } from "framer-motion";
const HeroContent = () => {
  return (
    <motion.div
  className="hero-content"
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{
    duration: 0.8,
    ease: "easeOut",
  }}
>
      <span className="hero-badge">
    <FiShield />
    <span>Trusted by 50,000+ Happy Customers</span>
</span>

      <h1 className="hero-title">
        Discover Premium
        <br />
        Shopping Experience
      </h1>

      <p className="hero-description">
        Shop the latest electronics, fashion, home essentials, groceries,
        beauty products, and more from trusted brands—all in one place.
      </p>
    </motion.div>
  );
};

export default HeroContent;