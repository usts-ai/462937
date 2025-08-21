import React from 'react';
import { motion } from 'framer-motion';
import { FiInstagram, FiFacebook, FiTwitter, FiLinkedin } from 'react-icons/fi';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-purple-900 to-pink-800 text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold mb-4">BeautyBook</h2>
            <p className="text-gray-300 mb-6">
              Prenez rendez-vous facilement avec les meilleurs professionnels de beauté près de chez vous.
            </p>
            <div className="flex space-x-4">
              <SocialIcon icon={<FiInstagram />} />
              <SocialIcon icon={<FiFacebook />} />
              <SocialIcon icon={<FiTwitter />} />
              <SocialIcon icon={<FiLinkedin />} />
            </div>
          </motion.div>

          {/* Services */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <FooterLink text="Coiffure" />
              <FooterLink text="Soins du visage" />
              <FooterLink text="Manucure & Pédicure" />
              <FooterLink text="Maquillage" />
              <FooterLink text="Massage & Spa" />
            </ul>
          </motion.div>

          {/* Informations */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Informations</h3>
            <ul className="space-y-2">
              <FooterLink text="À propos" />
              <FooterLink text="Comment ça marche" />
              <FooterLink text="Devenir partenaire" />
              <FooterLink text="Contactez-nous" />
              <FooterLink text="FAQ" />
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-300 mb-4">
              Recevez nos offres spéciales et nouveautés
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="px-3 py-2 rounded-l-md text-gray-800 w-full focus:outline-none"
              />
              <motion.button 
                className="bg-pink-500 text-white px-4 py-2 rounded-r-md"
                whileHover={{ backgroundColor: '#db2777' }}
                whileTap={{ scale: 0.95 }}
              >
                OK
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Bottom footer */}
        <motion.div 
          className="border-t border-pink-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-sm text-gray-300">
            &copy; {new Date().getFullYear()} BeautyBook. Tous droits réservés.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0 text-sm text-gray-300">
            <span className="hover:text-white cursor-pointer">Mentions légales</span>
            <span className="hover:text-white cursor-pointer">Politique de confidentialité</span>
            <span className="hover:text-white cursor-pointer">CGV</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

const SocialIcon: React.FC<{ icon: React.ReactNode }> = ({ icon }) => (
  <motion.div 
    className="bg-white bg-opacity-20 p-2 rounded-full cursor-pointer"
    whileHover={{ scale: 1.1, backgroundColor: 'rgba(255,255,255,0.3)' }}
    whileTap={{ scale: 0.9 }}
  >
    {icon}
  </motion.div>
);

const FooterLink: React.FC<{ text: string }> = ({ text }) => (
  <li>
    <motion.a 
      href="#" 
      className="text-gray-300 hover:text-white transition-colors"
      whileHover={{ x: 5 }}
    >
      {text}
    </motion.a>
  </li>
);

export default Footer;
