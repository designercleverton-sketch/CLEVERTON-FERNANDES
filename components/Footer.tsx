
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-teal-500/20 rounded flex items-center justify-center border border-teal-500/30">
            <i className="fas fa-chess-knight text-teal-400"></i>
          </div>
          <span className="text-xl font-bold tracking-tighter">STRATAGEM</span>
        </div>
        
        <p className="text-slate-500 text-sm">
          © 2024 Stratagem Digital. Todos os direitos reservados. 
          <br className="md:hidden" />
          <span className="hidden md:inline mx-2">•</span> 
          Performance com Inteligência Estratégica.
        </p>
        
        <div className="flex items-center gap-6 text-slate-500">
          <a href="#" className="hover:text-teal-400"><i className="fab fa-instagram text-xl"></i></a>
          <a href="#" className="hover:text-teal-400"><i className="fab fa-linkedin text-xl"></i></a>
          <a href="#" className="hover:text-teal-400"><i className="fab fa-whatsapp text-xl"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
