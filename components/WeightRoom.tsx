
import React from 'react';

const WeightRoom: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1 relative">
           <div className="absolute -inset-10 bg-red-600/5 blur-[100px] rounded-full"></div>
           <div className="grid grid-cols-2 gap-4">
             <div className="space-y-4 pt-12">
               <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=400" className="rounded-xl grayscale hover:grayscale-0 transition-all duration-500" alt="Equipaggiamento 1"/>
               <img src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&q=80&w=400" className="rounded-xl grayscale hover:grayscale-0 transition-all duration-500" alt="Equipaggiamento 2"/>
             </div>
             <div className="space-y-4">
               <img src="https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?auto=format&fit=crop&q=80&w=400" className="rounded-xl grayscale hover:grayscale-0 transition-all duration-500" alt="Equipaggiamento 3"/>
               <img src="https://images.unsplash.com/photo-1517963879433-6ad2b056d712?auto=format&fit=crop&q=80&w=400" className="rounded-xl grayscale hover:grayscale-0 transition-all duration-500" alt="Equipaggiamento 4"/>
             </div>
           </div>
        </div>

        <div className="order-1 lg:order-2 space-y-8">
          <h6 className="text-red-600 font-bold uppercase tracking-widest text-sm">La Sala Pesi</h6>
          <h2 className="text-5xl font-bold italic leading-tight tracking-tighter">
            Ingegneria della <br />
            <span className="text-red-600">Performance</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed">
            La nostra sala pesi non è solo uno spazio, è un laboratorio. Ogni macchinario è stato selezionato dal Dott. Ivan Fulco per offrire traiettorie fisiologiche perfette, riducendo lo stress articolare e massimizzando il reclutamento muscolare.
          </p>
          
          <ul className="space-y-4">
            {[
              "Rack Professionali e Piattaforme da Stacco",
              "Macchine Isotoniche a carico libero",
              "Area Dumbbell fino a 60kg",
              "Superficie gommata anti-trauma ad alta densità"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 text-zinc-300">
                <div className="w-5 h-5 rounded-full bg-red-600/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-red-600"></div>
                </div>
                {item}
              </li>
            ))}
          </ul>

          <button className="bg-white text-black px-10 py-4 rounded font-bold uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all transform hover:scale-105">
            Scopri lo studio
          </button>
        </div>
      </div>
    </section>
  );
};

export default WeightRoom;
