import { motion } from "framer-motion";

const ScrollIndicator = () => {
  return (
    <motion.div
      className="scroll-indicator"
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
    >
      ⌄
    </motion.div>
  );
};

export default ScrollIndicator;