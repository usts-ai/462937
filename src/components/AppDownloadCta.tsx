import React from 'react';
import { motion } from 'framer-motion';
import { FiChevronRight, FiDownload, FiSmartphone } from 'react-icons/fi';

const AppDownloadCta: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-900 to-pink-700 text-white overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <motion.div 
          className="absolute -top-24 -right-24 w-96 h-96 bg-white opacity-5 rounded-full"
          animate={{ 
            scale: [1, 1.1, 1],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />
        <motion.div 
          className="absolute -bottom-32 -left-32 w-96 h-96 bg-pink-500 opacity-10 rounded-full"
          animate={{ 
            scale: [1, 1.15, 1],
            rotate: [0, -10, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, delay: 2 }}
        />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Téléchargez l'application BeautyBook</h2>
            <p className="text-lg text-white/90 mb-6">
              Profitez d'une expérience optimale avec notre application mobile. Réservez des rendez-vous beauté en quelques clics, où que vous soyez !
            </p>
            
            <ul className="mb-8">
              {[
                'Réservation simplifiée en quelques secondes',
                'Notifications de rappel de rendez-vous',
                'Paiement sécurisé et sans contact',
                'Avis et recommandations personnalisées'
              ].map((item, index) => (
                <motion.li 
                  key={index}
                  className="flex items-start mb-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <FiChevronRight className="mr-2 mt-1 text-pink-300" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
            
            <div className="flex flex-wrap gap-4">
              <motion.button
                className="flex items-center bg-white text-purple-900 px-6 py-3 rounded-lg font-medium"
                whileHover={{ scale: 1.03, backgroundColor: "#f9fafb" }}
                whileTap={{ scale: 0.97 }}
              >
                <FiDownload className="mr-2" />
                App Store
              </motion.button>
              
              <motion.button
                className="flex items-center bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-medium"
                whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.1)" }}
                whileTap={{ scale: 0.97 }}
              >
                <FiDownload className="mr-2" />
                Google Play
              </motion.button>
            </div>
          </motion.div>
          
          {/* Phone Mockup */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.div 
              className="relative w-64 h-[500px] bg-black rounded-[32px] p-2 border-4 border-gray-800 shadow-2xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            >
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1/3 h-6 bg-black rounded-b-xl z-10"></div>
              <div className="w-full h-full rounded-[24px] overflow-hidden bg-gradient-to-b from-pink-500 to-purple-700 flex flex-col">
                <div className="p-5 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-white/80">12:30</p>
                  </div>
                  <div className="flex space-x-2">
                    <FiWifi />
                    <FiBattery />
                  </div>
                </div>
                
                <div className="flex-1 p-4 flex flex-col">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-white font-bold">Bienvenue, Marie</h3>
                    <div className="w-8 h-8 bg-white rounded-full"></div>
                  </div>
                  
                  <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 mb-3">
                    <p className="text-white text-sm">Prochain rendez-vous</p>
                    <p className="font-bold text-white">Massage relaxant - 14:00</p>
                    <p className="text-xs text-white/80">Spa Éléments - Paris</p>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-2 mb-3">
                    {["Coiffure", "Massage", "Manucure"].map((item) => (
                      <div key={item} className="bg-white/10 backdrop-blur-sm p-2 rounded text-center">
                        <p className="text-xs text-white">{item}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex-1 bg-white rounded-lg p-2">
                    <p className="font-medium text-xs text-purple-900">Suggestions pour vous</p>
                    <div className="mt-2 space-y-2">
                      {[1, 2, 3].map((item) => (
                        <div key={item} className="flex gap-2 items-center bg-gray-100 p-1 rounded">
                          <div className="w-10 h-10 bg-pink-200 rounded"></div>
                          <div>
                            <p className="text-xs font-medium text-gray-900">Service beauté</p>
                            <p className="text-[10px] text-gray-600">Nom du salon</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="bg-black/20 p-2 flex justify-around">
                  <FiHome className="text-white" />
                  <FiSearch className="text-white" />
                  <FiCalendar className="text-white" />
                  <FiUser className="text-white" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Additional icons for the phone mockup
const FiWifi = () => (
  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01M5.05 13.353c3.942-3.942 10.308-3.942 14.25 0M1.909 10.211c5.56-5.56 14.583-5.56 20.143 0"></path>
  </svg>
);

const FiBattery = () => (
  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7h10v10H3V7zm13 2h1a2 2 0 012 2v2a2 2 0 01-2 2h-1V9z"></path>
  </svg>
);

const FiHome = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
  </svg>
);

const FiUser = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zm-4 7a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
  </svg>
);

export default AppDownloadCta;
