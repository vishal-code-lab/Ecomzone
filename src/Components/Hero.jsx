import React from 'react';
import { assets } from '../assets/assets';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className='flex flex-col sm:flex-row border border-gray-400'>
      {/* Hero Left Side */}
      <motion.div
        className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0 '
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className='bg-gradient-to-r from-gray-400 via-gray-500 to-gray-900 p-6 rounded-2xl text-gray-100'
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          {/* Top label */}
          <motion.div
            className='flex items-center gap-3 mb-2'
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <p className='w-10 h-1 bg-gray-100 rounded-full animate-pulse'></p>
            <p className='uppercase tracking-widest font-semibold text-sm md:text-base'>
              Featured Collection
            </p>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            className='font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-4'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            Trending Now
          </motion.h1>

          {/* Call to action text */}
          <motion.div
            className='flex items-center gap-4'
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <p className='uppercase font-semibold text-sm md:text-base animate-pulse'>Shop Now</p>
            <p className='w-10 h-1 bg-gray-100 rounded-full animate-pulse'></p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Hero Right Side */}
     <motion.div className="w-full sm:w-1/2 overflow-hidden rounded-2xl">
  <motion.img
    className="w-full h-full object-cover"
    src={assets.hero_img}
    alt="Hero"
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1 }}
  />
</motion.div>
    </div>
  );
};

export default Hero;
