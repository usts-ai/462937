import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiUser, FiCalendar, FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    document.addEventListener('scroll', handleScroll);
    return () => {
      document.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  return (
    <motion.header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100 }}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
        >
          <span className={`text-2xl font-extrabold ${scrolled ? 'text-pink-500' : 'text-white'}`}>BeautyBook</span>
        </motion.div>

        {/* Navigation - Desktop */}
        <div className="hidden md:flex items-center space-x-6">
          <NavItem icon={<FiSearch />} text="Rechercher" scrolled={scrolled} />
          <NavItem icon={<FiCalendar />} text="Rendez-vous" scrolled={scrolled} />
          <NavItem icon={<FiUser />} text="Profil" scrolled={scrolled} />
          
          <motion.button 
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-5 py-2 rounded-full font-medium"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Réserver maintenant
          </motion.button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <motion.button 
            onClick={() => setMenuOpen(!menuOpen)}
            className={`p-2 rounded-full ${scrolled ? 'text-pink-500' : 'text-white'}`}
            whileTap={{ scale: 0.9 }}
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div 
        className={`md:hidden ${menuOpen ? 'block' : 'hidden'} bg-white shadow-lg`}
        initial={{ opacity: 0, height: 0 }}
        animate={{ 
          opacity: menuOpen ? 1 : 0,
          height: menuOpen ? 'auto' : 0
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="container mx-auto px-4 py-3">
          <div className="flex flex-col space-y-4 py-3">
            <MobileNavItem icon={<FiSearch />} text="Rechercher" />
            <MobileNavItem icon={<FiCalendar />} text="Rendez-vous" />
            <MobileNavItem icon={<FiUser />} text="Profil" />
            <motion.button 
              className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-5 py-3 rounded-full font-medium w-full mt-3"
              whileTap={{ scale: 0.95 }}
            >
              Réserver maintenant
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode, text: string, scrolled: boolean }> = ({ icon, text, scrolled }) => (
  <motion.div 
    className="flex items-center cursor-pointer"
    whileHover={{ scale: 1.1 }}
  >
    <span className={`mr-1 ${scrolled ? 'text-gray-800' : 'text-white'}`}>{icon}</span>
    <span className={`font-medium ${scrolled ? 'text-gray-800' : 'text-white'}`}>{text}</span>
  </motion.div>
);

const MobileNavItem: React.FC<{ icon: React.ReactNode, text: string }> = ({ icon, text }) => (
  <motion.div 
    className="flex items-center px-2 py-3 border-b border-gray-100"
    whileTap={{ scale: 0.95 }}
  >
    <span className="mr-3 text-pink-500">{icon}</span>
    <span className="font-medium text-gray-800">{text}</span>
  </motion.div>
);

export default Header;
