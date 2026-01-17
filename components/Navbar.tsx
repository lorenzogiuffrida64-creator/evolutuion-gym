
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const Logo = () => (
    <svg viewBox="0 0 100 100" className="w-12 h-12" xmlns="http://www.w3.org/2000/svg">
      {/* Shield Background */}
      <path d="M50 5 L85 20 V50 C85 70 50 90 50 90 C50 90 15 70 15 50 V20 L50 5Z" fill="#1a1a1a" stroke="#444" strokeWidth="1"/>
      {/* Sun Rays Effect */}
      <g stroke="#333" strokeWidth="0.5">
        {[...Array(12)].map((_, i) => (
          <line key={i} x1="50" y1="35" x2={50 + 40 * Math.cos(i * Math.PI / 6)} y2={35 + 40 * Math.sin(i * Math.PI / 6)} />
        ))}
      </g>
      {/* Bodybuilder Silhouette */}
      <path d="M35 55 Q50 45 65 55 L70 70 Q50 65 30 70 Z" fill="#000" />
      <path d="M50 30 Q45 30 42 35 L45 45 L55 45 L58 35 Q55 30 50 30" fill="#000" />
      <path d="M30 45 Q40 40 50 42 Q60 40 70 45 L75 55 Q50 50 25 55 Z" fill="#000" />
      {/* Text Elements */}
      <text x="50" y="78" fontFamily="Oswald, sans-serif" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle" style={{textTransform: 'uppercase'}}>Evolution</text>
      <text x="50" y="88" fontFamily="Oswald, sans-serif" fontSize="12" fontWeight="bold" fill="#aaa" textAnchor="middle" style={{textTransform: 'uppercase'}}>Gym</text>
      {/* Italian Flag Line */}
      <rect x="25" y="92" width="16.6" height="2" fill="#008C45" />
      <rect x="41.6" y="92" width="16.6" height="2" fill="#F4F5F0" />
      <rect x="58.2" y="92" width="16.6" height="2" fill="#CD212A" />
    </svg>
  );

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-3 border-b border-zinc-800' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Logo />
          <span className="font-bold text-xl tracking-tighter uppercase hidden sm:block">Evolution Gym <span className="text-red-600">Enna</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-widest uppercase">
          <button onClick={() => scrollTo('corsi')} className="hover:text-red-500 transition-colors">I Nostri Corsi</button>
          <button onClick={() => scrollTo('sala-pesi')} className="hover:text-red-500 transition-colors">Sala Pesi</button>
          <button onClick={() => scrollTo('contatti')} className="hover:text-red-500 transition-colors">Contatti</button>
        </div>

        <button 
          onClick={() => scrollTo('contatti')}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded text-xs font-bold tracking-widest uppercase transition-all hover:scale-105 active:scale-95 shadow-lg shadow-red-600/20"
        >
          Inizia Ora
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
