import React, { useState } from 'react';
import { motion } from 'framer-motion';

const HeroSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');

  const categories = [
    'Toutes les catégories',
    'Immobilier',
    'Emploi',
    'Services',
    'Véhicules',
    'Électronique',
    'Mode'
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2,
        duration: 0.8
      }
    }
  };

  const childVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, -0.01, 0.9]
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      boxShadow: "0px 8px 15px rgba(0, 45, 98, 0.2)",
      transition: {
        duration: 0.3,
        yoyo: Infinity
      }
    },
    tap: {
      scale: 0.95,
      boxShadow: "0px 2px 5px rgba(0, 45, 98, 0.1)"
    }
  };

  return (
    <section className="relative w-full pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-white to-blue-50 z-0"></div>
      
      {/* Animated shapes */}
      <motion.div 
        className="absolute top-20 right-5 w-64 h-64 rounded-full bg-blue-100 opacity-50 z-0"
        animate={{ 
          x: [0, 30, 0],
          y: [0, -30, 0],
        }}
        transition={{ 
          repeat: Infinity,
          duration: 25,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-20 left-10 w-40 h-40 rounded-full bg-blue-200 opacity-30 z-0"
        animate={{ 
          x: [0, -20, 0],
          y: [0, 40, 0],
        }}
        transition={{ 
          repeat: Infinity,
          duration: 20,
          ease: "easeInOut"
        }}
      />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1 
            variants={childVariants}
            className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-800 via-blue-700 to-blue-900 text-transparent bg-clip-text"
          >
            Trouvez l'Annonce Idéale <br />
            <span className="text-blue-600">En Quelques Clics</span>
          </motion.h1>
          
          <motion.p 
            variants={childVariants}
            className="text-xl text-gray-600 mb-8 md:mb-12 max-w-3xl mx-auto"
          >
            Des milliers d'annonces premium vérifiées pour vous aider à trouver exactement ce que vous recherchez
          </motion.p>
          
          <motion.div 
            variants={childVariants}
            className="bg-white p-3 md:p-4 rounded-xl shadow-xl max-w-3xl mx-auto flex flex-col md:flex-row gap-3"
          >
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                placeholder="Que recherchez-vous ?"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <select
              className="md:w-1/3 py-3 px-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat, index) => (
                <option key={index} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            
            <motion.button
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              className="py-3 px-6 bg-gradient-to-r from-blue-800 to-blue-600 text-white font-medium rounded-lg shadow-lg"
            >
              Rechercher
            </motion.button>
          </motion.div>
          
          <motion.div
            variants={childVariants}
            className="mt-8 text-gray-600 flex flex-wrap justify-center gap-2 md:gap-6"
          >
            <span className="font-medium">Populaire:</span>
            {["Appartements", "Services Web", "Design", "Marketing", "Formation"].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="text-blue-700 hover:text-blue-900 hover:underline"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>
      
      {/* Floating elements */}
      <div className="hidden md:block">
        <motion.img 
          src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" 
          alt="Ordinateur portable avec site web"
          className="absolute top-40 -right-10 w-40 h-40 object-cover rounded-lg shadow-lg z-10"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        />
        <motion.img 
          src="https://images.unsplash.com/photo-1493119508027-2b584f234d6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" 
          alt="Personne utilisant un ordinateur"
          className="absolute bottom-20 -left-10 w-36 h-36 object-cover rounded-lg shadow-lg z-10"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
        />
      </div>
    </section>
  );
};

export default HeroSection;
