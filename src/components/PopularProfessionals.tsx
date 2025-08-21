import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiMapPin } from 'react-icons/fi';

interface ProfessionalProps {
  name: string;
  specialty: string;
  image: string;
  location: string;
  rating: number;
  reviewCount: number;
  index: number;
}

const professionals = [
  {
    name: "Céline Dubois",
    specialty: "Coiffeuse & Styliste",
    image: "https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg",
    location: "Paris 8e",
    rating: 4.9,
    reviewCount: 214
  },
  {
    name: "Antoine Martin",
    specialty: "Massothérapeute",
    image: "https://images.pexels.com/photos/2897531/pexels-photo-2897531.jpeg",
    location: "Lyon Centre",
    rating: 4.8,
    reviewCount: 187
  },
  {
    name: "Sophie Laurent",
    specialty: "Esthéticienne",
    image: "https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg",
    location: "Nice",
    rating: 4.9,
    reviewCount: 163
  },
  {
    name: "Julien Bernard",
    specialty: "Maquilleur professionnel",
    image: "https://images.pexels.com/photos/4938419/pexels-photo-4938419.jpeg",
    location: "Bordeaux",
    rating: 4.7,
    reviewCount: 124
  }
];

const PopularProfessionals: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 className="text-3xl font-bold mb-2">Nos meilleurs professionnels</h2>
          <p className="text-gray-600">Les experts beauté les mieux notés de notre plateforme</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {professionals.map((professional, index) => (
            <ProfessionalCard
              key={index}
              name={professional.name}
              specialty={professional.specialty}
              image={professional.image}
              location={professional.location}
              rating={professional.rating}
              reviewCount={professional.reviewCount}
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
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-3 rounded-full font-medium"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Explorer tous les professionnels
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

const ProfessionalCard: React.FC<ProfessionalProps> = ({ name, specialty, image, location, rating, reviewCount, index }) => {
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ 
        y: -5,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        transition: { duration: 0.2 }
      }}
    >
      <div className="relative pb-[100%] w-full">
        <img 
          src={image} 
          alt={name}
          className="absolute inset-0 w-full h-full object-cover" 
        />
      </div>

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800">{name}</h3>
        <p className="text-pink-600 font-medium mb-2">{specialty}</p>
        
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <FiMapPin className="mr-1" />
          <span>{location}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FiStar className="text-yellow-400 mr-1" />
            <span className="font-medium">{rating}</span>
            <span className="text-gray-400 ml-1">({reviewCount} avis)</span>
          </div>
          
          <motion.button 
            className="text-pink-600 font-medium"
            whileHover={{ scale: 1.05, color: "#db2777" }}
          >
            Voir profil
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default PopularProfessionals;
