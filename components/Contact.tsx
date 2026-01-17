
import React from 'react';

const Contact: React.FC = () => {
  // URL dell'embed di Google Maps configurato per Vista Satellitare (5e1)
  // Parametro 1d2500 per una visuale più ampia (dezoomed) rispetto al precedente 1d800
  const googleMapsEmbedUrl = "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2500.0!2d14.2915414!3d37.5583964!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sit!2sit!4v1715855234567!5m2!1sit!2sit";

  return (
    <section className="py-24 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div>
              <h2 className="text-5xl font-bold italic tracking-tighter mb-6">Pronto per il <span className="text-red-600">Cambio</span>?</h2>
              <p className="text-zinc-400 text-lg">Contattaci oggi per effettuare una prova gratuita all'interno della nostra sala ed inizia il tuo percorso di trasformazione.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all shadow-lg shadow-black/50">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Sede Enna</div>
                  <div className="text-xl font-bold italic">Via dello Sport, 94100 Enna EN</div>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all shadow-lg shadow-black/50">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Telefono</div>
                  <div className="text-xl font-bold italic">+39 327 588 7851</div>
                </div>
              </div>
            </div>

            {/* Mappa con vista satellitare "Interactive Design" - Quadrata su mobile e dezoomata */}
            <div className="relative group rounded-3xl overflow-hidden border border-zinc-800 aspect-square md:aspect-auto md:h-[450px] shadow-[0_0_50px_rgba(220,38,38,0.1)] transition-shadow duration-500 hover:shadow-[0_0_60px_rgba(220,38,38,0.2)]">
              {/* Overlay estetico solo per i bordi, non blocca l'interazione */}
              <div className="absolute inset-0 z-10 pointer-events-none ring-1 ring-inset ring-white/10"></div>
              
              <iframe 
                src={googleMapsEmbedUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Evolution Gym Enna Satellite Interaction"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>

          <div className="glass-card p-10 rounded-2xl">
            <h3 className="text-2xl font-bold italic mb-8 uppercase tracking-tight">Scrivici un messaggio</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Nome</label>
                  <input type="text" className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 focus:outline-none focus:border-red-600 transition-colors" placeholder="Il tuo nome" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Email</label>
                  <input type="email" className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 focus:outline-none focus:border-red-600 transition-colors" placeholder="email@esempio.it" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Interesse</label>
                <select className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 focus:outline-none focus:border-red-600 transition-colors appearance-none">
                  <option>Personal Training</option>
                  <option>Bodybuilding</option>
                  <option>Functional Training</option>
                  <option>Powerlifting</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">Messaggio</label>
                <textarea rows={4} className="w-full bg-zinc-900 border border-zinc-800 rounded px-4 py-3 focus:outline-none focus:border-red-600 transition-colors" placeholder="Come possiamo aiutarti?"></textarea>
              </div>
              <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded uppercase tracking-widest transition-all shadow-lg shadow-red-600/20 active:scale-95">
                Invia Messaggio
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
