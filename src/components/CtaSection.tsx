import React from 'react';
import { motion } from 'framer-motion';

const CtaSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-800 to-blue-600 relative overflow-hidden">
      {/* Background decorative elements */}
      <motion.div
        className="absolute top-0 right-0 w-72 h-72 bg-white opacity-10 rounded-full -mr-20 -mt-20"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      
      <motion.div
        className="absolute bottom-0 left-0 w-56 h-56 bg-white opacity-10 rounded-full -ml-20 -mb-20"
        animate={{ 
          scale: [1, 1.1, 1],
          x: [0, 20, 0],
          y: [0, -20, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 overflow-hidden relative">
            <motion.div 
              className="absolute -top-14 -right-14 w-28 h-28 bg-blue-100 rounded-full opacity-70"
              animate={{ 
                scale: [1, 1.1, 1],
                x: [0, 10, 0],
                y: [0, -10, 0],
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <motion.div 
              className="absolute -bottom-10 -left-10 w-20 h-20 bg-blue-100 rounded-full opacity-70"
              animate={{ 
                scale: [1, 1.1, 1],
                x: [0, -5, 0],
                y: [0, 10, 0],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <motion.h2 
                  className="text-3xl font-bold text-gray-800 mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  Prêt à publier votre première annonce ?
                </motion.h2>
                
                <motion.p 
                  className="text-gray-600 mb-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  Rejoignez des milliers d'utilisateurs qui ont déjà trouvé leur bonheur sur notre plateforme d'annonces premium. Que vous soyez acheteur ou vendeur, notre site vous offre une expérience simple, sécurisée et efficace.
                </motion.p>
                
                <motion.div 
                  className="flex flex-col sm:flex-row gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <motion.button
                    className="px-6 py-3 bg-gradient-to-r from-blue-800 to-blue-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Publier une annonce
                  </motion.button>
                  <motion.button
                    className="px-6 py-3 border border-blue-800 text-blue-800 rounded-lg font-medium hover:bg-blue-50 transition-colors"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Découvrir les plans
                  </motion.button>
                </motion.div>
                
                <motion.div 
                  className="flex items-center mt-6 text-sm text-gray-500"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <svg className="w-4 h-4 mr-1 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Inscription gratuite, sans engagement
                </motion.div>
              </div>
              
              <motion.div 
                className="relative"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 relative z-10">
                  <div className="absolute -top-3 -right-3 w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white font-bold">
                    <span className="text-sm">Pro</span>
                  </div>
                  
                  <h3 className="font-bold mb-3 text-blue-800">Devenir annonceur premium</h3>
                  <ul className="space-y-2">
                    {[
                      'Visibilité maximale pour vos annonces',
                      'Statistiques détaillées et performances',
                      'Badge de confiance et vérification',
                      'Support dédié et prioritaire',
                      'Options de promotion avancées'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-700">
                        <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="mt-5">
                    <motion.button
                      className="w-full py-3 bg-blue-800 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Activer maintenant
                    </motion.button>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -right-4 w-full h-full bg-blue-200 rounded-xl -z-10"></div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
