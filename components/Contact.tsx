
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contato" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="bg-gradient-to-br from-teal-900/40 to-slate-900 border border-teal-500/20 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-teal-500 to-transparent"></div>
        
        <h2 className="text-4xl md:text-6xl font-bold mb-8">Pronto para o próximo <span className="gradient-text">Nível</span>?</h2>
        <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-12">
          Agende uma consultoria estratégica gratuita e descubra o potencial inexplorado do seu negócio.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <input 
            type="email" 
            placeholder="Seu melhor e-mail corporativo" 
            className="w-full md:w-96 bg-white/5 border border-white/10 px-6 py-4 rounded-xl focus:outline-none focus:border-teal-500 transition-colors"
          />
          <button className="w-full md:w-auto bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-10 py-4 rounded-xl transition-all shadow-xl shadow-teal-500/20">
            Quero uma Consultoria
          </button>
        </div>
        
        <div className="mt-12 flex items-center justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
          <i className="fab fa-google text-2xl"></i>
          <i className="fab fa-facebook text-2xl"></i>
          <i className="fab fa-instagram text-2xl"></i>
          <i className="fab fa-linkedin text-2xl"></i>
        </div>
      </div>
    </section>
  );
};

export default Contact;
