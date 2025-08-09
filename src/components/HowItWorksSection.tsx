import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    id: 1,
    title: 'Créez votre compte',
    description: 'Inscrivez-vous gratuitement et accédez à toutes les fonctionnalités du site d\'annonces premium.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    color: 'bg-blue-100 text-blue-800'
  },
  {
    id: 2,
    title: 'Publiez vos annonces',
    description: 'Créez facilement des annonces attrayantes avec photos, vidéos et descriptions détaillées.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'bg-green-100 text-green-800'
  },
  {
    id: 3,
    title: 'Gérez vos contacts',
    description: 'Recevez des messages, organisez vos échanges et concluez vos transactions en toute sécurité.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    color: 'bg-purple-100 text-purple-800'
  },
  {
    id: 4,
    title: 'Concluez vos affaires',
    description: 'Finalisez vos transactions et profitez d\'un système de notation pour garantir la qualité des échanges.',
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'bg-orange-100 text-orange-800'
  },
];

const HowItWorksSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-gray-50 to-transparent"></div>
      <div className="absolute -right-20 top-20 w-64 h-64 bg-blue-50 rounded-full opacity-50"></div>
      <div className="absolute -left-20 bottom-20 w-80 h-80 bg-blue-50 rounded-full opacity-50"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Comment ça marche</h2>
          <p className="text-lg text-gray-600">
            Un processus simple et efficace pour publier et gérer vos annonces premium
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              className="relative"
              variants={itemVariants}
              custom={index}
            >
              <div className="flex flex-col items-center">
                <div className={`${step.color} w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-md`}>
                  {step.icon}
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-gray-800">{step.title}</h3>
                <p className="text-gray-600 text-center">{step.description}</p>
                
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-0.5 bg-gray-200 z-0 transform -translate-x-8">
                    <motion.div 
                      className="absolute right-0 top-1/2 transform -translate-y-1/2 -translate-x-1/4"
                      animate={{ 
                        x: [0, 10, 0], 
                        scale: [1, 1.2, 1],
                      }}
                      transition={{
                        duration: 2,
                        ease: "easeInOut",
                        repeat: Infinity,
                        repeatDelay: 1
                      }}
                    >
                      <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    </motion.div>
                  </div>
                )}
                
                <div className="flex items-center justify-center w-8 h-8 bg-blue-700 text-white rounded-full font-bold text-lg absolute -top-4 -left-4 shadow-md">
                  {step.id}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="px-8 py-3 bg-gradient-to-r from-blue-800 to-blue-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(0, 45, 98, 0.2)" }}
            whileTap={{ scale: 0.95 }}
          >
            Commencer maintenant
          </motion.button>
          
          <motion.p
            className="mt-4 text-gray-600"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
          >
            Déjà plus de <span className="font-bold text-blue-800">50 000</span> utilisateurs satisfaits
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
