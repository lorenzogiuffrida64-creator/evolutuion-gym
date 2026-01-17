
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DetailedValueProp from './components/DetailedValueProp';
import Courses from './components/Courses';
import WeightRoom from './components/WeightRoom';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-red-600 selection:text-white">
      <BackgroundEffects />
      
      <Navbar />
      
      <main>
        <Hero />
        
        <div id="valore">
          <DetailedValueProp />
        </div>

        <div id="corsi">
          <Courses />
        </div>

        <div id="sala-pesi">
          <WeightRoom />
        </div>

        <div id="recensioni">
          <Reviews />
        </div>

        <div id="contatti">
          <Contact />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
