
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-teal-500/20">
            <i className="fas fa-chess-knight text-white text-xl"></i>
          </div>
          <span className="text-2xl font-extrabold tracking-tighter">STRATAGEM</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#hero" className="hover:text-teal-400 transition-colors">Início</a>
          <a href="#servicos" className="hover:text-teal-400 transition-colors">Soluções</a>
          <a href="#performance" className="hover:text-teal-400 transition-colors">Resultados</a>
          <a href="#contato" className="hover:text-teal-400 transition-colors">Contato</a>
        </div>
        
        <button className="bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold px-6 py-2.5 rounded-full transition-all hover:scale-105 active:scale-95 text-sm">
          Falar com Especialista
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
