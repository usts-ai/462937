import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import PopularServices from '../components/PopularServices';
import PopularProfessionals from '../components/PopularProfessionals';
import Testimonials from '../components/Testimonials';
import AppDownloadCta from '../components/AppDownloadCta';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <PopularServices />
        <PopularProfessionals />
        <Testimonials />
        <AppDownloadCta />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
