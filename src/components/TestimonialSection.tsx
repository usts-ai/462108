import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: 'Sophie Martin',
    role: 'Propriétaire',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=800',
    content: 'Grâce à cette plateforme, j\'ai pu louer mon appartement en seulement 3 jours ! Le système d\'abonnement premium m\'a permis de mettre en avant mon annonce et d\'attirer des locataires sérieux et fiables.',
    rating: 5
  },
  {
    id: 2,
    name: 'Thomas Dubois',
    role: 'Freelance WordPress',
    image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=800',
    content: 'Je trouve régulièrement des missions grâce aux annonces premium sur ce site. L\'interface est intuitive et la mise en relation avec les clients est vraiment efficace. Je recommande à tous les développeurs !',
    rating: 4
  },
  {
    id: 3,
    name: 'Camille Leroux',
    role: 'Chef d\'entreprise',
    image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=800',
    content: 'La qualité des annonces et le système de filtrage avancé m\'ont fait gagner un temps précieux dans ma recherche de prestataires. Le support client est également très réactif, bravo !',
    rating: 5
  },
  {
    id: 4,
    name: 'Lucas Bernard',
    role: 'Acheteur',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=800',
    content: 'J\'ai trouvé ma voiture de rêve grâce aux annonces vérifiées. La transparence des informations et les photos de qualité m\'ont permis de faire mon choix en toute confiance, sans mauvaise surprise.',
    rating: 5
  }
];

const TestimonialSection: React.FC = () => {
  const [active, setActive] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0
      };
    },
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => {
      return {
        zIndex: 0,
        x: direction < 0 ? 1000 : -1000,
        opacity: 0
      };
    }
  };

  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
    setActive((prev) => (prev + newDirection + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden">
      <motion.div 
        className="absolute top-10 right-10 w-40 h-40 rounded-full bg-blue-100 opacity-40"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 25,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />
      <motion.div 
        className="absolute bottom-10 left-10 w-60 h-60 rounded-full bg-blue-100 opacity-30"
        animate={{
          scale: [1, 1.1, 1],
          x: [0, 30, 0],
        }}
        transition={{
          duration: 20,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">Ce que nos utilisateurs disent</h2>
          <p className="text-lg text-gray-600">
            Découvrez les témoignages de personnes qui ont trouvé ce qu'elles cherchaient sur notre plateforme
          </p>
        </motion.div>
        
        <div className="relative h-[420px] md:h-[320px] px-4 max-w-4xl mx-auto">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={active}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="absolute w-full"
            >
              <div className="bg-white p-6 md:p-10 rounded-2xl shadow-xl">
                <div className="flex flex-col md:flex-row gap-6 items-center">
                  <div className="w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden flex-shrink-0 border-4 border-blue-100">
                    <img 
                      src={testimonials[active].image} 
                      alt={testimonials[active].name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-grow text-center md:text-left">
                    <div className="flex mb-3 justify-center md:justify-start">
                      {[...Array(5)].map((_, i) => (
                        <svg 
                          key={i}
                          className={`w-5 h-5 ${i < testimonials[active].rating ? 'text-yellow-400' : 'text-gray-300'}`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    
                    <blockquote className="text-gray-600 italic mb-4">
                      "{testimonials[active].content}"
                    </blockquote>
                    
                    <div>
                      <h4 className="font-bold text-lg text-gray-800">{testimonials[active].name}</h4>
                      <p className="text-blue-600">{testimonials[active].role}</p>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 left-12 w-8 h-8 bg-blue-600 rounded-full"></div>
                <div className="absolute -bottom-8 left-6 w-4 h-4 bg-blue-400 rounded-full"></div>
                <div className="absolute -top-6 right-20 w-6 h-6 bg-blue-200 rounded-full"></div>
              </div>
            </motion.div>
          </AnimatePresence>
          
          <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-0 md:-translate-x-12 z-20">
            <motion.button
              onClick={() => paginate(-1)}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-blue-800 hover:bg-blue-50"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
          </div>
          
          <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-0 md:translate-x-12 z-20">
            <motion.button
              onClick={() => paginate(1)}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-blue-800 hover:bg-blue-50"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
        
        <div className="flex justify-center mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`w-3 h-3 mx-1 rounded-full ${active === index ? 'bg-blue-600' : 'bg-gray-300'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
