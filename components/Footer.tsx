
import React from 'react';

const Footer: React.FC = () => {
  const Logo = () => (
    <svg viewBox="0 0 100 100" className="w-16 h-16" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 5 L85 20 V50 C85 70 50 90 50 90 C50 90 15 70 15 50 V20 L50 5Z" fill="#1a1a1a" stroke="#444" strokeWidth="1"/>
      <g stroke="#333" strokeWidth="0.5">
        {[...Array(12)].map((_, i) => (
          <line key={i} x1="50" y1="35" x2={50 + 40 * Math.cos(i * Math.PI / 6)} y2={35 + 40 * Math.sin(i * Math.PI / 6)} />
        ))}
      </g>
      <path d="M35 55 Q50 45 65 55 L70 70 Q50 65 30 70 Z" fill="#000" />
      <path d="M50 30 Q45 30 42 35 L45 45 L55 45 L58 35 Q55 30 50 30" fill="#000" />
      <path d="M30 45 Q40 40 50 42 Q60 40 70 45 L75 55 Q50 50 25 55 Z" fill="#000" />
      <text x="50" y="78" fontFamily="Oswald, sans-serif" fontSize="10" fontWeight="bold" fill="white" textAnchor="middle" style={{textTransform: 'uppercase'}}>Evolution</text>
      <text x="50" y="88" fontFamily="Oswald, sans-serif" fontSize="12" fontWeight="bold" fill="#aaa" textAnchor="middle" style={{textTransform: 'uppercase'}}>Gym</text>
      <rect x="25" y="92" width="16.6" height="2" fill="#008C45" />
      <rect x="41.6" y="92" width="16.6" height="2" fill="#F4F5F0" />
      <rect x="58.2" y="92" width="16.6" height="2" fill="#CD212A" />
    </svg>
  );

  return (
    <footer className="bg-black border-t border-zinc-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2 space-y-6">
            <div className="flex items-center gap-4">
              <Logo />
              <span className="font-bold text-2xl tracking-tighter uppercase">Evolution Gym <span className="text-red-600">Enna</span></span>
            </div>
            <p className="text-zinc-500 max-w-sm leading-relaxed">
              Il punto di riferimento per il fitness di alta qualità ad Enna. Sotto la direzione tecnica del Dott. Ivan Fulco.
            </p>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Navigazione</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><button onClick={() => document.getElementById('corsi')?.scrollIntoView({behavior:'smooth'})} className="hover:text-red-600 transition-colors">I Nostri Corsi</button></li>
              <li><button onClick={() => document.getElementById('sala-pesi')?.scrollIntoView({behavior:'smooth'})} className="hover:text-red-600 transition-colors">Sala Pesi</button></li>
              <li><button onClick={() => document.getElementById('recensioni')?.scrollIntoView({behavior:'smooth'})} className="hover:text-red-600 transition-colors">Testimonianze</button></li>
              <li><button onClick={() => document.getElementById('contatti')?.scrollIntoView({behavior:'smooth'})} className="hover:text-red-600 transition-colors">Dove Siamo</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold uppercase tracking-widest text-sm mb-6">Social</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#" className="hover:text-red-600 transition-colors flex items-center gap-2">Instagram</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors flex items-center gap-2">Facebook</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors flex items-center gap-2">TikTok</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-zinc-900 gap-6">
          <div className="text-zinc-600 text-xs tracking-widest uppercase">
            © 2024 Evolution Gym Enna - Dir. Dott. Ivan Fulco. Tutti i diritti riservati.
          </div>
          <div className="flex gap-4">
             <div className="flex h-1.5 w-24 rounded-full overflow-hidden">
               <div className="flex-1 bg-green-600"></div>
               <div className="flex-1 bg-white"></div>
               <div className="flex-1 bg-red-600"></div>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
