import {
  FiUsers,
  FiShoppingBag,
  FiAward,
} from "react-icons/fi";
import { motion } from "framer-motion";
const HeroStats = () => {
  return (
    <motion.div
  className="hero-stats"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{
    delay: .5,
    duration: .7
  }}
>
      <div className="hero-stat-card">
        <div className="hero-stat-icon">
          <FiUsers />
        </div>

        <div>
          <h3>50K+</h3>
          <p>Happy Customers</p>
        </div>
      </div>

      <div className="hero-stat-card">
        <div className="hero-stat-icon">
          <FiShoppingBag />
        </div>

        <div>
          <h3>10K+</h3>
          <p>Premium Products</p>
        </div>
      </div>

      <div className="hero-stat-card">
        <div className="hero-stat-icon">
          <FiAward />
        </div>

        <div>
          <h3>500+</h3>
          <p>Trusted Brands</p>
        </div>
      </div>

    </motion.div>
  );
};

export default HeroStats;