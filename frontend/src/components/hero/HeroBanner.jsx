import {
    FiTruck,
    FiTag,
    FiStar,
} from "react-icons/fi";
import heroImage from "../../assets/hero/hero-shopping.png";
import { motion } from "framer-motion";
const HeroBanner = () => {
    return (
        <motion.div
  className="hero-banner"
  initial={{ opacity: 0, x: 80 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{
    duration: .8
  }}
>

            <div className="hero-banner-image">
                <img
                    src={heroImage}
                    alt="Premium Shopping"
                    className="hero-banner-img"
                />
            </div>

            <div className="floating-info info-sale">
                <FiTag />
                <span>Up to 50% OFF</span>
            </div>

            <div className="floating-info info-delivery">
                <FiTruck />
                <span>Free Delivery</span>
            </div>

            <div className="floating-info info-rating">
                <FiStar />
                <span>4.9 Customer Rating</span>
            </div>

        </motion.div>
    );
};

export default HeroBanner;