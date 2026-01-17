
import React from 'react';

const Reviews: React.FC = () => {
  const reviews = [
    {
      name: "Marco Rossi",
      role: "Atleta Bodybuilding",
      text: "La competenza del Dott. Fulco fa la differenza. Finalmente una palestra dove non sei un numero, ma un atleta da valorizzare.",
      stars: 5
    },
    {
      name: "Giulia Bianchi",
      role: "Membro Evolution",
      text: "Ambiente pulito, macchinari nuovi e personale sempre pronto a correggere la tua tecnica. La migliore ad Enna senza dubbio.",
      stars: 5
    },
    {
      name: "Antonio Greco",
      role: "Powerlifter",
      text: "Le piattaforme sono ottime. Il clima che si respira è di pura concentrazione e duro lavoro. Evolution Gym è casa mia.",
      stars: 5
    }
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 italic tracking-tighter uppercase">Cosa dicono di noi</h2>
          <p className="text-zinc-500 uppercase tracking-widest text-sm">Oltre 500 clienti soddisfatti ad Enna</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="glass-card p-10 rounded-2xl relative">
              <div className="absolute top-8 right-8 text-red-600/20">
                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H15.017C14.4647 8 14.017 7.55228 14.017 7V5C14.017 3.89543 14.9124 3 16.017 3H19.017C21.2261 3 23.017 4.79086 23.017 7V15C23.017 18.866 19.883 22 16.017 22H14.017V21ZM1 21L1 18C1 16.8954 1.89543 16 3 16H6C6.55228 16 7 15.5523 7 15V9C7 8.44772 6.55228 8 6 8H2C1.44772 8 1 7.55228 1 7V5C1 3.89543 1.89543 3 3 3H6C8.20914 3 10 4.79086 10 7V15C10 18.866 6.86599 22 3 22H1V21Z" />
                </svg>
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(r.stars)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-zinc-300 italic mb-8 leading-relaxed">"{r.text}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-zinc-800 rounded-full"></div>
                <div>
                  <div className="font-bold text-lg tracking-tight">{r.name}</div>
                  <div className="text-xs text-red-500 uppercase font-bold tracking-widest">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
