import { motion, useScroll } from "framer-motion";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{
        scaleX: scrollYProgress,
      }}
      className="
      fixed
      left-0
      top-0
      z-[100]
      h-1
      w-full
      origin-left
      bg-blue-600
      "
    />
  );
}

export default ScrollProgress;