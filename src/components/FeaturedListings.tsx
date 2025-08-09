import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const listings = [
  {
    id: 1,
    title: 'Appartement lumineux au centre-ville',
    category: 'Immobilier',
    price: '1 250 €',
    location: 'Paris, 75008',
    rating: 4.8,
    reviews: 32,
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    premium: true,
    featured: true
  },
  {
    id: 2,
    title: 'Développeur WordPress Senior',
    category: 'Emploi',
    price: '450 €/jour',
    location: 'Lyon',
    rating: 4.5,
    reviews: 24,
    image: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=800',
    premium: true,
    featured: false
  },
  {
    id: 3,
    title: 'Création de site web e-commerce',
    category: 'Services',
    price: '1 800 €',
    location: 'Marseille',
    rating: 4.9,
    reviews: 56,
    image: 'https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    premium: false,
    featured: true
  },
  {
    id: 4,
    title: 'Renault Clio 5 comme neuve',
    category: 'Véhicules',
    price: '13 500 €',
    location: 'Bordeaux',
    rating: 4.2,
    reviews: 17,
    image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800',
    premium: true,
    featured: false
  },
  {
    id: 5,
    title: 'iPhone 13 Pro Max - 256Go',
    category: 'Électronique',
    price: '850 €',
    location: 'Toulouse',
    rating: 4.7,
    reviews: 21,
    image: 'https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800',
    premium: true,
    featured: true
  },
  {
    id: 6,
    title: 'Veste en cuir véritable',
    category: 'Mode',
    price: '220 €',
    location: 'Strasbourg',
    rating: 4.3,
    reviews: 14,
    image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=800',
    premium: false,
    featured: false
  },
];

const FeaturedListings: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  
  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center mb-12"
        >
          <div className="mb-6 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Annonces en vedette</h2>
            <p className="text-lg text-gray-600 mt-2">
              Découvrez nos annonces premium sélectionnées pour vous
            </p>
          </div>
          
          <div className="flex space-x-4">
            <motion.button
              className="px-5 py-2 border border-gray-300 rounded-full text-gray-600 hover:border-blue-500 hover:text-blue-700 transition-colors"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Plus récentes
            </motion.button>
            <motion.button
              className="px-5 py-2 border border-gray-300 rounded-full text-gray-600 hover:border-blue-500 hover:text-blue-700 transition-colors"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Populaires
            </motion.button>
            <motion.button
              className="px-5 py-2 border border-gray-300 rounded-full text-gray-600 hover:border-blue-500 hover:text-blue-700 transition-colors"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Mieux notées
            </motion.button>
          </div>
        </motion.div>
        
        <motion.div 
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {listings.map((listing) => (
            <motion.div
              key={listing.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              variants={cardVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className="relative">
                <img 
                  src={listing.image} 
                  alt={listing.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4 flex space-x-2">
                  {listing.premium && (
                    <div className="bg-blue-800 text-white text-xs px-2 py-1 rounded-full font-medium">
                      Premium
                    </div>
                  )}
                  {listing.featured && (
                    <div className="bg-yellow-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                      En vedette
                    </div>
                  )}
                </div>
                <div className="absolute top-4 right-4">
                  <motion.button
                    className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-red-500"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </motion.button>
                </div>
              </div>
              
              <div className="p-5">
                <div className="flex items-center mb-2">
                  <span className="text-sm font-medium text-blue-700 bg-blue-50 px-2 py-1 rounded-full">
                    {listing.category}
                  </span>
                  <div className="ml-auto flex items-center">
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm text-gray-600 ml-1">{listing.rating}</span>
                    <span className="text-xs text-gray-400 ml-1">({listing.reviews})</span>
                  </div>
                </div>
                
                <h3 className="text-lg font-bold mb-2 text-gray-800">{listing.title}</h3>
                
                <div className="flex items-center text-gray-600 mb-4">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm">{listing.location}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-xl font-bold text-blue-800">{listing.price}</div>
                  <motion.button
                    className="px-3 py-1.5 bg-gradient-to-r from-blue-800 to-blue-600 text-white text-sm font-medium rounded-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Voir l'annonce
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="px-6 py-3 bg-white border border-blue-800 text-blue-800 rounded-md font-medium shadow hover:bg-blue-50 transition-colors flex items-center"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Voir toutes les annonces
            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedListings;
