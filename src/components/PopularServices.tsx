import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

interface ServiceCardProps {
  title: string;
  image: string;
  rating: number;
  price: string;
  duration: string;
  index: number;
}

const services = [
  {
    title: "Coupe & Brushing",
    image: "https://images.pexels.com/photos/3993447/pexels-photo-3993447.jpeg",
    rating: 4.8,
    price: "45€",
    duration: "60 min"
  },
  {
    title: "Manucure complète",
    image: "https://images.pexels.com/photos/4210347/pexels-photo-4210347.jpeg",
    rating: 4.9,
    price: "35€",
    duration: "45 min"
  },
  {
    title: "Soin du visage",
    image: "https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg",
    rating: 4.7,
    price: "55€",
    duration: "90 min"
  },
  {
    title: "Massage relaxant",
    image: "https://images.pexels.com/photos/3865557/pexels-photo-3865557.jpeg",
    rating: 4.9,
    price: "70€",
    duration: "60 min"
  },
  {
    title: "Maquillage",
    image: "https://images.pexels.com/photos/2734411/pexels-photo-2734411.jpeg",
    rating: 4.8,
    price: "50€",
    duration: "50 min"
  },
  {
    title: "Épilation",
    image: "https://images.pexels.com/photos/3997327/pexels-photo-3997327.jpeg",
    rating: 4.6,
    price: "30€",
    duration: "40 min"
  }
];

const PopularServices: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl font-bold mb-2">Services populaires</h2>
          <p className="text-gray-600">Découvrez les services beauté favoris de nos utilisateurs</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              image={service.image}
              rating={service.rating}
              price={service.price}
              duration={service.duration}
              index={index}
            />
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-10"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <motion.button 
            className="bg-white text-pink-600 border-2 border-pink-600 px-8 py-3 rounded-full font-medium"
            whileHover={{ 
              scale: 1.03, 
              backgroundColor: "#fbcfe8",
              transition: { duration: 0.2 } 
            }}
            whileTap={{ scale: 0.97 }}
          >
            Voir tous les services
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

const ServiceCard: React.FC<ServiceCardProps> = ({ title, image, rating, price, duration, index }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md overflow-hidden h-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="relative">
        <img 
          src={image} 
          alt={title}
          className="w-full h-60 object-cover" 
        />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-black/50"></div>
        
        <motion.div 
          className="absolute bottom-4 left-4 bg-white px-3 py-1.5 rounded-full text-sm font-bold text-pink-600 flex items-center"
          whileHover={{ scale: 1.05 }}
        >
          {price} · {duration}
        </motion.div>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          <div className="flex items-center">
            <FiStar className="text-yellow-400 mr-1" />
            <span className="font-medium">{rating}</span>
          </div>
        </div>

        <motion.button 
          className="w-full bg-pink-600 text-white py-2.5 rounded-lg font-medium mt-2"
          whileHover={{ backgroundColor: "#db2777" }}
          whileTap={{ scale: 0.97 }}
        >
          Réserver
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PopularServices;
