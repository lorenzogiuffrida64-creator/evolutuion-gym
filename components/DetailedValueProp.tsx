
import React from 'react';

const DetailedValueProp: React.FC = () => {
  const pillars = [
    {
      title: "Approccio Scientifico",
      desc: "Ogni programma è supervisionato dal Dott. Ivan Fulco, garantendo massima efficacia e sicurezza grazie alla laurea in Scienze Motorie.",
      icon: (
        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    {
      title: "Attrezzature Premium",
      desc: "Allenati con il meglio. La nostra sala pesi è equipaggiata con macchinari di ultima generazione progettati per la perfetta biomeccanica.",
      icon: (
        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      title: "Ambiente Esclusivo",
      desc: "Dimentica le palestre affollate. Evolution Gym offre un'atmosfera motivante e professionale, curata nei minimi dettagli.",
      icon: (
        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 italic tracking-tight">Perché scegliere Evolution Gym?</h2>
          <div className="w-20 h-1 bg-red-600 mx-auto mb-6"></div>
          <p className="text-zinc-400 text-lg">Il fitness ad Enna ha una nuova dimensione. Uniamo competenza medica, tecnologia e un ambiente pensato per farti superare ogni limite.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <div key={i} className="glass-card p-10 rounded-2xl group hover:bg-zinc-900 transition-all duration-500 border-l-2 border-l-transparent hover:border-l-red-600">
              <div className="mb-6 bg-red-600/10 w-16 h-16 flex items-center justify-center rounded-xl group-hover:scale-110 transition-transform duration-500">
                {p.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{p.title}</h3>
              <p className="text-zinc-500 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DetailedValueProp;
