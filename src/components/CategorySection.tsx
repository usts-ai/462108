import React from 'react';
import { motion } from 'framer-motion';

const categories = [
  {
    id: 1,
    name: 'Immobilier',
    icon: '🏠',
    count: 1240,
    color: 'bg-blue-500',
    image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 2,
    name: 'Emploi',
    icon: '💼',
    count: 860,
    color: 'bg-green-500',
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 3,
    name: 'Services',
    icon: '🛠️',
    count: 753,
    color: 'bg-purple-500',
    image: 'https://images.pexels.com/photos/8867429/pexels-photo-8867429.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 4,
    name: 'Véhicules',
    icon: '🚗',
    count: 521,
    color: 'bg-red-500',
    image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 5,
    name: 'Électronique',
    icon: '📱',
    count: 489,
    color: 'bg-yellow-500',
    image: 'https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 6,
    name: 'Mode',
    icon: '👕',
    count: 327,
    color: 'bg-pink-500',
    image: 'https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

const CategorySection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Parcourez nos catégories</h2>
          <p className="text-lg text-gray-600">
            Des milliers d'annonces classées par catégories pour vous aider à trouver rapidement ce que vous cherchez
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {categories.map((category) => (
            <motion.div
              key={category.id}
              className="relative group cursor-pointer overflow-hidden rounded-xl shadow-md"
              variants={itemVariants}
              whileHover={{ 
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity z-10"></div>
              
              <img 
                src={category.image}
                alt={category.name}
                className="w-full h-40 object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
              />
              
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                <h3 className="text-white font-bold flex items-center justify-between">
                  <span>{category.name}</span> 
                  <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-full">{category.count}</span>
                </h3>
              </div>
              
              <motion.div 
                className="absolute top-3 left-3 w-8 h-8 flex items-center justify-center text-lg rounded-full z-20"
                initial={{ opacity: 0.8 }}
                whileHover={{ scale: 1.2, opacity: 1 }}
              >
                <span>{category.icon}</span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="flex justify-center mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="px-6 py-2 border border-blue-800 text-blue-800 rounded-md font-medium hover:bg-blue-50 transition-colors flex items-center"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Voir toutes les catégories
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CategorySection;
