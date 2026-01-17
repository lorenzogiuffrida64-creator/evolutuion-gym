
import React from 'react';

const Courses: React.FC = () => {
  const courses = [
    {
      name: "Personal Training",
      category: "Scienza del Movimento",
      img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=800",
      desc: "Percorsi individuali basati su test posturali e funzionali."
    },
    {
      name: "Bodybuilding",
      category: "Ipertrofia",
      img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800",
      desc: "Allenamento mirato alla costruzione muscolare estetica e funzionale."
    },
    {
      name: "Functional Training",
      category: "Condizionamento",
      img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800",
      desc: "Migliora agilità, forza e resistenza per la vita di tutti i giorni."
    },
    {
      name: "Powerlifting",
      category: "Forza Pura",
      img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800",
      desc: "Padroneggia i grandi sollevamenti: Squat, Panca e Stacco."
    }
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h6 className="text-red-600 font-bold uppercase tracking-widest text-sm mb-4">La nostra offerta</h6>
            <h2 className="text-5xl font-bold italic tracking-tighter">Corsi di Alta Qualità</h2>
          </div>
          <button className="text-zinc-400 hover:text-white border-b border-zinc-700 pb-1 flex items-center gap-2 group transition-all">
            Vedi tutti i programmi
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((c, i) => (
            <div key={i} className="group relative overflow-hidden rounded-2xl h-[450px]">
              <img 
                src={c.img} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={c.name}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-red-500 text-xs font-bold uppercase tracking-widest">{c.category}</span>
                <h3 className="text-2xl font-bold mt-2 mb-3">{c.name}</h3>
                <p className="text-zinc-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">{c.desc}</p>
                <div className="mt-6 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all scale-50 group-hover:scale-100">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
