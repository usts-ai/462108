import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  controls: any;
}

const Header: React.FC<HeaderProps> = ({ controls }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const menuVariants = {
    hidden: { 
      opacity: 0,
      y: -20,
      transition: {
        staggerChildren: 0.05,
        staggerDirection: -1
      }
    },
    visible: { 
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.07,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.header 
      animate={controls}
      initial={{ backgroundColor: 'transparent', boxShadow: 'none', padding: '1rem 0' }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <div className="font-bold text-2xl md:text-3xl text-blue-800 mr-2">
              <span className="bg-gradient-to-r from-blue-800 to-blue-500 text-transparent bg-clip-text">PremiumAds</span>
            </div>
            <div className="hidden md:flex space-x-1">
              <div className="h-2 w-2 rounded-full bg-blue-800"></div>
              <div className="h-2 w-2 rounded-full bg-blue-600"></div>
              <div className="h-2 w-2 rounded-full bg-blue-400"></div>
            </div>
          </motion.div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <motion.nav className="flex space-x-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              {['Accueil', 'Annonces', 'Catégories', 'À propos', 'Contact'].map((item, index) => (
                <motion.a 
                  key={index}
                  href="#"
                  className="text-gray-700 hover:text-blue-800 font-medium relative"
                  whileHover={{ 
                    color: '#1E40AF',
                    transition: { duration: 0.2 }
                  }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  {item}
                  <motion.span 
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-800"
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  ></motion.span>
                </motion.a>
              ))}
            </motion.nav>
            
            <div className="flex space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 text-blue-800 border border-blue-800 rounded-md font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                Connexion
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-gradient-to-r from-blue-800 to-blue-600 text-white rounded-md font-medium shadow-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                Publier une annonce
              </motion.button>
            </div>
          </div>
          
          <div className="md:hidden">
            <button 
              onClick={toggleMenu} 
              className="text-gray-700 focus:outline-none"
              aria-label="Menu"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={menuVariants}
            className="absolute top-full left-0 right-0 bg-white shadow-lg py-4 px-4 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {['Accueil', 'Annonces', 'Catégories', 'À propos', 'Contact'].map((item, index) => (
                <motion.a 
                  key={index}
                  href="#"
                  variants={itemVariants}
                  className="text-gray-700 hover:text-blue-800 py-2 border-b border-gray-100"
                >
                  {item}
                </motion.a>
              ))}
              <motion.div variants={itemVariants} className="pt-2 flex flex-col space-y-3">
                <button className="px-4 py-2 text-blue-800 border border-blue-800 rounded-md font-medium w-full">
                  Connexion
                </button>
                <button className="px-4 py-2 bg-gradient-to-r from-blue-800 to-blue-600 text-white rounded-md font-medium shadow-lg w-full">
                  Publier une annonce
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
