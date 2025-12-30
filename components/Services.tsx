
import React from 'react';

const services = [
  {
    icon: 'fa-magnifying-glass-chart',
    title: 'Google Ads & SEO',
    desc: 'Visibilidade máxima onde seus clientes procuram. Dominamos a busca orgânica e paga.'
  },
  {
    icon: 'fa-share-nodes',
    title: 'Meta Ads (FB/IG)',
    desc: 'Campanhas de alta conversão no Instagram e Facebook com segmentação avançada.'
  },
  {
    icon: 'fa-laptop-code',
    title: 'Web Design High-End',
    desc: 'Landing pages e sites otimizados para converter visitantes em clientes fiéis.'
  },
  {
    icon: 'fa-bullseye',
    title: 'Branding & Social Media',
    desc: 'Posicionamento de marca que gera autoridade e desejo imediato no seu público.'
  }
];

const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Nossa Expertise</h2>
          <div className="h-1.5 w-24 bg-teal-500 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, idx) => (
            <div key={idx} className="glass p-8 rounded-3xl group hover:border-teal-500/50 transition-all duration-500">
              <div className="w-16 h-16 bg-teal-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <i className={`fas ${s.icon} text-teal-400 text-2xl`}></i>
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-teal-400 transition-colors">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
