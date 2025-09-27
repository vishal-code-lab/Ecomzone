import React from "react";
import { motion } from "framer-motion";

const Title = ({ text1, text2 }) => {
  return (
    <motion.div
      className="flex flex-col items-center gap-3 mb-10"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Fancy text with gradient + glow */}
      <h2 className="text-2xl sm:text-xl lg:text-xl font-extrabold tracking-wide text-center">
        <span className="text-gray-400">{text1}</span>{" "}
        <span className="bg-gradient-to-r from-gray-800 via-gray-600 to-black bg-clip-text text-transparent drop-shadow-lg">
          {text2}
        </span>
      </h2>

      {/* Animated underline */}
      <motion.div
        className="relative w-24 sm:w-32 h-[3px] bg-gray-300 rounded-full overflow-hidden"
        initial={{ width: 0 }}
        whileInView={{ width: "8rem" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-gray-700 via-gray-500 to-gray-700 animate-[pulse_2s_infinite]" />
      </motion.div>

      
    </motion.div>
  );
};

export default Title;


