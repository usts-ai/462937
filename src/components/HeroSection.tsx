import React from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiMapPin, FiCalendar } from 'react-icons/fi';

const HeroSection: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ 
          backgroundImage: 'url("https://images.pexels.com/photos/3997993/pexels-photo-3997993.jpeg")',
          filter: 'brightness(0.7)'
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/60 to-pink-800/80 z-10"></div>

      {/* Content */}
      <div className="container mx-auto px-4 z-20 mt-16">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Votre beauté, <br className="md:hidden" />
            <span className="text-pink-300">à portée de main</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-white/90 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Réservez les meilleurs services de beauté près de chez vous en quelques clics
          </motion.p>

          {/* Search Bar */}
          <motion.div 
            className="bg-white p-2 rounded-full shadow-lg flex flex-col md:flex-row mb-8 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex items-center px-4 py-3 md:py-0 border-b md:border-b-0 md:border-r border-gray-200 flex-1">
              <FiSearch className="text-pink-500 mr-2" />
              <input 
                type="text" 
                placeholder="Coiffeur, manucure, massage..." 
                className="bg-transparent border-none w-full focus:outline-none text-gray-700"
              />
            </div>
            
            <div className="flex items-center px-4 py-3 md:py-0 flex-1">
              <FiMapPin className="text-pink-500 mr-2" />
              <input 
                type="text" 
                placeholder="Localisation" 
                className="bg-transparent border-none w-full focus:outline-none text-gray-700"
              />
            </div>
            
            <motion.button
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-full font-medium w-full md:w-auto mt-2 md:mt-0"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Rechercher
            </motion.button>
          </motion.div>
          
          {/* Quick Buttons */}
          <motion.div 
            className="flex flex-wrap justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <QuickButton text="Coiffure" />
            <QuickButton text="Manucure" />
            <QuickButton text="Massage" />
            <QuickButton text="Maquillage" />
            <QuickButton text="Spa" />
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div 
        className="absolute -bottom-16 -right-16 w-64 h-64 bg-pink-500/30 rounded-full blur-3xl z-0"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.6, 0.4]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          repeatType: "reverse" 
        }}
      />
      
      <motion.div 
        className="absolute -top-16 -left-16 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl z-0"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity,
          repeatType: "reverse",
          delay: 1
        }}
      />
    </div>
  );
};

const QuickButton: React.FC<{ text: string }> = ({ text }) => (
  <motion.button
    className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium"
    whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.3)' }}
    whileTap={{ scale: 0.95 }}
  >
    {text}
  </motion.button>
);

export default HeroSection;
