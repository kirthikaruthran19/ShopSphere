import { motion, AnimatePresence } from "framer-motion";

const NotificationBadge = ({ count }) => {
  if (count <= 0) return null;

  return (
    <AnimatePresence>
      <motion.span
        key={count}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0 }}
        transition={{ duration: 0.25 }}
        className="
          absolute
          -top-2
          -right-2
          flex
          h-5
          min-w-[20px]
          items-center
          justify-center
          rounded-full
          bg-red-500
          px-1.5
          text-[11px]
          font-bold
          text-white
          shadow-md
        "
      >
        {count}
      </motion.span>
    </AnimatePresence>
  );
};

export default NotificationBadge;