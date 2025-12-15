import "./comp.css";

// components
import Navbar from "./shared/Navbar";

import { motion } from "motion/react";

const Header = () => {
  return (
    <div className="">
      <Navbar />

      <div className="banner-bg h-129 w-full relative">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            type: "spring",
            duration: 0.3,
            stiffness: 100,
            damping: 12,
          }}
          className="absolute top-[35%] max-sm:left-[14%] left-[10%] rounded-sm max-sm:w-[75%] w-[35%] bg-black/50 text-white p-5"
        >
          <span className="opacity-100 max-sm:text-3xl text-5xl text-center block">
            Professional Dong Glass Aluminum and Iron Fabrication
          </span>
        </motion.div>
      </div>
    </div>
  );
};

export default Header;
