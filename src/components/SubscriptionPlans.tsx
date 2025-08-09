import React, { useState } from 'react';
import { motion } from 'framer-motion';

const subscriptionPlans = [
  {
    id: 1,
    name: 'Gratuit',
    price: '0€',
    period: 'pour toujours',
    features: [
      '1 annonce gratuite',
      'Visibilité standard',
      'Durée: 30 jours',
      'Photos: max 3',
      'Support par email'
    ],
    recommended: false,
    color: 'bg-white',
    buttonColor: 'border border-blue-800 text-blue-800 hover:bg-blue-50'
  },
  {
    id: 2,
    name: 'Premium',
    price: '9,99€',
    period: 'par mois',
    features: [
      '10 annonces premium',
      'Visibilité améliorée',
      'Durée: 60 jours',
      'Photos: max 15',
      'Support prioritaire',
      'Statistiques détaillées',
      'Badge "Annonceur certifié"'
    ],
    recommended: true,
    color: 'bg-gradient-to-br from-blue-800 to-blue-600 text-white',
    buttonColor: 'bg-white text-blue-800 hover:bg-blue-50'
  },
  {
    id: 3,
    name: 'Pro',
    price: '24,99€',
    period: 'par mois',
    features: [
      'Annonces illimitées',
      'Visibilité maximale',
      'Durée illimitée',
      'Photos illimitées',
      'Support VIP 24/7',
      'Statistiques avancées',
      'Badge "Pro certifié"',
      'Annonces sponsorisées',
      'API d\'intégration'
    ],
    recommended: false,
    color: 'bg-white',
    buttonColor: 'border border-blue-800 text-blue-800 hover:bg-blue-50'
  }
];

const SubscriptionPlans: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  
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
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white opacity-50 z-0"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Plans d'abonnement</h2>
          <p className="text-lg text-gray-600">
            Choisissez le plan qui correspond le mieux à vos besoins et commencez à publier vos annonces
          </p>
          
          <div className="flex items-center justify-center mt-8">
            <span className={`text-sm mr-3 ${billingCycle === 'monthly' ? 'font-semibold text-blue-800' : 'text-gray-600'}`}>
              Mensuel
            </span>
            <motion.div
              className="w-14 h-7 flex items-center bg-gray-200 rounded-full p-1 cursor-pointer"
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annually' : 'monthly')}
            >
              <motion.div
                className="bg-blue-800 w-5 h-5 rounded-full shadow-md"
                layout
                transition={{ type: "spring", stiffness: 700, damping: 30 }}
                animate={{ x: billingCycle === 'monthly' ? 0 : 25 }}
              />
            </motion.div>
            <span className={`text-sm ml-3 ${billingCycle === 'annually' ? 'font-semibold text-blue-800' : 'text-gray-600'}`}>
              Annuel <span className="text-green-600 font-medium">-20%</span>
            </span>
          </div>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {subscriptionPlans.map((plan) => (
            <motion.div
              key={plan.id}
              className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow ${plan.color}`}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              {plan.recommended && (
                <div className="bg-yellow-500 text-white text-center py-1 font-medium">
                  Recommandé
                </div>
              )}
              
              <div className="p-6 md:p-8">
                <h3 className={`text-2xl font-bold mb-2 ${plan.recommended ? 'text-white' : 'text-gray-800'}`}>{plan.name}</h3>
                
                <div className="flex items-baseline mt-4 mb-6">
                  <span className={`text-4xl font-bold ${plan.recommended ? 'text-white' : 'text-gray-800'}`}>{plan.price}</span>
                  <span className={`ml-1 ${plan.recommended ? 'text-blue-100' : 'text-gray-500'}`}>{plan.period}</span>
                </div>
                
                <ul className="mb-8 space-y-3">
                  {plan.features.map((feature, index) => (
                    <li 
                      key={index} 
                      className={`flex items-center ${plan.recommended ? 'text-white' : 'text-gray-600'}`}
                    >
                      <svg 
                        className={`w-5 h-5 mr-2 ${plan.recommended ? 'text-blue-200' : 'text-blue-600'}`} 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <motion.button
                  className={`w-full py-3 px-4 rounded-lg font-medium ${plan.buttonColor} transition-colors`}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {plan.id === 1 ? "Commencer gratuitement" : "S'abonner maintenant"}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-12 text-gray-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p>Vous avez des questions sur nos abonnements ?</p>
          <a href="#" className="text-blue-800 font-medium hover:underline inline-flex items-center">
            Consulter notre FAQ
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default SubscriptionPlans;
