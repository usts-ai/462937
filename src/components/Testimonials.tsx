import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';

interface TestimonialProps {
  quote: string;
  author: string;
  role: string;
  avatar: string;
  rating: number;
}

const testimonials: TestimonialProps[] = [
  {
    quote: "J'ai découvert mon salon de coiffure préféré grâce à BeautyBook. L'application est intuitive et la réservation est vraiment simple. Je ne peux plus m'en passer !",
    author: "Marie Dupont",
    role: "Utilisatrice régulière",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5
  },
  {
    quote: "En tant que professionnel du bien-être, cette application m'a permis d'augmenter ma clientèle de 30%. L'interface pour gérer les rendez-vous est vraiment bien pensée.",
    author: "Thomas Moreau",
    role: "Massothérapeute",
    avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5
  },
  {
    quote: "J'apprécie beaucoup de pouvoir lire les avis avant de réserver. Cela m'a aidé à trouver d'excellentes esthéticiennes que je n'aurais pas découvert autrement !",
    author: "Sophie Lambert",
    role: "Cliente satisfaite",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 4
  },
  {
    quote: "L'application est vraiment pratique pour organiser mes rendez-vous beauté. Les rappels et la possibilité de payer directement via l'app sont des fonctionnalités que j'adore.",
    author: "Julien Petit",
    role: "Utilisateur régulier",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };
  
  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-16 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl font-bold mb-2">Ce que nos utilisateurs disent</h2>
          <p className="text-gray-600">Découvrez les témoignages de notre communauté</p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Desktop Navigation Arrows */}
          <div className="hidden md:block">
            <motion.button 
              className="absolute top-1/2 -left-12 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-lg text-pink-600 z-10"
              onClick={prevTestimonial}
              whileHover={{ scale: 1.1, backgroundColor: "#fdf2f8" }}
              whileTap={{ scale: 0.9 }}
            >
              <FiChevronLeft size={24} />
            </motion.button>
            
            <motion.button 
              className="absolute top-1/2 -right-12 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-lg text-pink-600 z-10"
              onClick={nextTestimonial}
              whileHover={{ scale: 1.1, backgroundColor: "#fdf2f8" }}
              whileTap={{ scale: 0.9 }}
            >
              <FiChevronRight size={24} />
            </motion.button>
          </div>

          {/* Testimonial Slider */}
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-pink-100 rounded-full transform translate-x-10 -translate-y-10"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-purple-100 rounded-full transform -translate-x-8 translate-y-8"></div>
            
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 text-pink-200">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 flex flex-col md:flex-row items-center"
              >
                <div className="md:w-1/3 mb-6 md:mb-0 flex justify-center">
                  <motion.div 
                    className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-pink-100"
                    whileHover={{ scale: 1.05 }}
                  >
                    <img 
                      src={testimonials[currentIndex].avatar} 
                      alt={testimonials[currentIndex].author}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </div>
                
                <div className="md:w-2/3 md:pl-8">
                  <div className="flex mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar 
                        key={i}
                        size={18} 
                        className={i < testimonials[currentIndex].rating ? "text-yellow-400 fill-current" : "text-gray-300"}
                      />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 text-lg italic mb-6">"{testimonials[currentIndex].quote}"</p>
                  
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonials[currentIndex].author}</h4>
                    <p className="text-pink-600">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            
            {/* Dots navigation */}
            <div className="flex justify-center space-x-2 mt-8">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  className={`w-2 h-2 rounded-full ${currentIndex === index ? 'bg-pink-600 w-6' : 'bg-pink-200'}`}
                  onClick={() => setCurrentIndex(index)}
                  whileHover={{ scale: 1.2 }}
                  transition={{ duration: 0.2 }}
                ></motion.button>
              ))}
            </div>
          </div>
          
          {/* Mobile Navigation Arrows */}
          <div className="flex justify-center space-x-4 mt-8 md:hidden">
            <motion.button 
              className="bg-white p-3 rounded-full shadow-md text-pink-600"
              onClick={prevTestimonial}
              whileTap={{ scale: 0.9 }}
            >
              <FiChevronLeft size={20} />
            </motion.button>
            
            <motion.button 
              className="bg-white p-3 rounded-full shadow-md text-pink-600"
              onClick={nextTestimonial}
              whileTap={{ scale: 0.9 }}
            >
              <FiChevronRight size={20} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
