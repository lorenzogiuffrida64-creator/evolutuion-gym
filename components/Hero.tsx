
import React from 'react';

const Hero: React.FC = () => {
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

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=2000" 
          alt="Evolution Gym Interior" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="space-y-8">
          <div className="inline-block px-4 py-1 border border-red-600/30 bg-red-600/10 rounded-full text-red-500 text-xs font-bold tracking-widest uppercase">
            Diretta dal Dott. Ivan Fulco
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold leading-tight tracking-tighter uppercase">
            Evolution Gym <br />
            <span className="text-red-600">Enna</span>
          </h1>
          
          <p className="text-xl text-zinc-400 max-w-xl leading-relaxed">
            Non è solo fitness. È scienza applicata al movimento. La nuova Evolution Gym Enna è lo studio d'eccellenza dove tecnica e passione si incontrano.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => scrollTo('contatti')}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded font-bold tracking-widest uppercase transition-all transform hover:scale-105 shadow-xl shadow-red-600/30"
            >
              Prenota Prova Gratuita
            </button>
            <button 
              onClick={() => scrollTo('corsi')}
              className="bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 text-white px-8 py-4 rounded font-bold tracking-widest uppercase transition-all"
            >
              Scopri i Corsi
            </button>
          </div>

          <div className="flex items-center gap-8 pt-4">
            <div>
              <div className="text-3xl font-bold">100%</div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest">Risultati Garantiti</div>
            </div>
            <div className="w-px h-10 bg-zinc-800"></div>
            <div>
              <div className="text-3xl font-bold">20+</div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest">Corsi Settimanali</div>
            </div>
          </div>
        </div>

      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-zinc-700 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-red-600 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
