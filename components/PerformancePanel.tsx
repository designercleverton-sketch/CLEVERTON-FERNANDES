
import React from 'react';

const PerformancePanel: React.FC = () => {
  return (
    <section id="performance" className="py-24 px-6 bg-slate-900/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
            Seus Dados em <span className="text-teal-400">Tempo Real</span>
          </h2>
          <p className="text-slate-400 text-lg mb-10">
            Nossos clientes acompanham cada centavo investido através de dashboards exclusivos. Transparência total e foco no que importa: <span className="text-white font-bold italic">Vendas.</span>
          </p>
          
          <ul className="space-y-4 mb-10">
            {[
              "Dashboards Customizados",
              "Relatórios de ROI em tempo real",
              "Acompanhamento de Funil de Vendas",
              "Heatmaps e UX Analysis"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-slate-300">
                <i className="fas fa-check-circle text-teal-400"></i>
                {item}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="w-full lg:w-1/2 relative">
          {/* Laptop Mockup Representation */}
          <div className="relative z-10 p-4 glass rounded-t-3xl border-b-0 shadow-2xl">
            <div className="bg-slate-950 rounded-xl p-2 aspect-[16/9] overflow-hidden border border-white/5 relative">
               {/* Simplified Dashboard UI */}
               <div className="absolute inset-0 p-4 flex flex-col gap-4">
                  <div className="flex justify-between items-center">
                    <div className="h-6 w-32 bg-white/5 rounded-md"></div>
                    <div className="flex gap-2">
                      <div className="w-4 h-4 rounded-full bg-red-500/50"></div>
                      <div className="w-4 h-4 rounded-full bg-yellow-500/50"></div>
                      <div className="w-4 h-4 rounded-full bg-green-500/50"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-20 bg-teal-500/10 border border-teal-500/20 rounded-lg p-3">
                      <div className="text-[10px] text-teal-400 uppercase font-bold">CPC</div>
                      <div className="text-xl font-bold">R$ 0,42</div>
                    </div>
                    <div className="h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
                      <div className="text-[10px] text-emerald-400 uppercase font-bold">ROAS</div>
                      <div className="text-xl font-bold">12.4x</div>
                    </div>
                    <div className="h-20 bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-3">
                      <div className="text-[10px] text-cyan-400 uppercase font-bold">CONV.</div>
                      <div className="text-xl font-bold">8.1%</div>
                    </div>
                  </div>
                  <div className="flex-1 bg-white/5 rounded-lg flex items-end p-4 gap-2">
                    {[40, 70, 45, 90, 65, 80, 55, 95].map((h, i) => (
                      <div key={i} className="flex-1 bg-gradient-to-t from-teal-500/80 to-teal-400/20 rounded-t-sm transition-all hover:brightness-125" style={{height: `${h}%`}}></div>
                    ))}
                  </div>
               </div>
            </div>
            {/* Base of laptop */}
            <div className="h-4 bg-slate-800 rounded-b-xl border-t border-white/10 shadow-lg"></div>
          </div>
          
          {/* Mobile Mockup overlapping */}
          <div className="absolute -bottom-10 -right-6 md:-right-12 w-48 aspect-[9/19] glass p-2 rounded-[2rem] border-white/10 shadow-2xl z-20 hidden md:block">
            <div className="bg-slate-950 rounded-[1.8rem] h-full overflow-hidden border border-white/5 relative p-4 flex flex-col gap-4">
               <div className="w-12 h-1 bg-white/10 mx-auto rounded-full mb-2"></div>
               <div className="h-32 bg-emerald-500/20 rounded-2xl flex items-center justify-center">
                 <i className="fas fa-chart-line text-emerald-400 text-3xl"></i>
               </div>
               <div className="space-y-3">
                 <div className="h-3 w-full bg-white/5 rounded"></div>
                 <div className="h-3 w-3/4 bg-white/5 rounded"></div>
                 <div className="h-8 w-full bg-emerald-500 rounded-lg mt-4"></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PerformancePanel;
