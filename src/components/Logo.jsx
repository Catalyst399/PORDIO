import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link to="/">
      <motion.div
        className="logo"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        PORDIO
      </motion.div>
    </Link>
  );
}
