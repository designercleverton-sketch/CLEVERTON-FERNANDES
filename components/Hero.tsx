
import React from 'react';
import { AreaChart, Area, ResponsiveContainer, YAxis, XAxis, Tooltip } from 'recharts';

const mockData = [
  { value: 10 }, { value: 25 }, { value: 18 }, { value: 45 }, { value: 38 }, { value: 70 }, { value: 65 }, { value: 95 }
];

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-32 pb-20 px-6 max-w-7xl mx-auto min-h-screen flex flex-col md:flex-row items-center overflow-hidden">
      {/* Left Content */}
      <div className="w-full md:w-1/2 z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-xs font-bold mb-6 tracking-wider uppercase">
          <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
          Agência de Marketing de Elite
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6">
          Dominamos o mercado através de <span className="gradient-text">Performance</span> e Estratégia.
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
          Transformamos investimento em <span className="text-emerald-400 font-semibold">Resultados</span> reais. Tecnologia de ponta e análise de dados para escalar o seu <span className="text-teal-400 font-semibold">Crescimento</span> exponencial.
        </p>
        
        <div className="flex flex-wrap gap-4 mb-12">
          <button className="bg-white text-slate-950 font-bold px-8 py-4 rounded-xl hover:bg-teal-400 transition-all shadow-xl shadow-white/5">
            Começar Agora
          </button>
          <button className="glass px-8 py-4 rounded-xl font-bold hover:bg-white/5 transition-all">
            Ver Cases
          </button>
        </div>

        {/* Floating Metrics Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass p-4 rounded-2xl border-l-4 border-teal-500 animate-float" style={{animationDelay: '0.2s'}}>
            <div className="text-teal-400 font-bold text-2xl">+340%</div>
            <div className="text-slate-500 text-xs uppercase tracking-wider font-bold">ROI Médio Mensal</div>
          </div>
          <div className="glass p-4 rounded-2xl border-l-4 border-emerald-500 animate-float" style={{animationDelay: '1.2s'}}>
            <div className="text-emerald-400 font-bold text-2xl">R$ 12M+</div>
            <div className="text-slate-500 text-xs uppercase tracking-wider font-bold">Gerados p/ Clientes</div>
          </div>
        </div>
      </div>

      {/* Right Content - Visual Masterpiece */}
      <div className="w-full md:w-1/2 relative flex justify-center items-center h-[500px] md:h-[700px]">
        {/* Background Chart Visualization */}
        <div className="absolute inset-0 opacity-20 z-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={mockData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="value" stroke="#2dd4bf" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* The Chess Piece (Knight) Illustration */}
        <div className="relative z-10 group w-full max-w-[400px]">
          <div className="relative aspect-square flex items-center justify-center">
            {/* Holographic Circles */}
            <div className="absolute w-[120%] h-[120%] border border-teal-500/10 rounded-full animate-spin [animation-duration:15s]" />
            <div className="absolute w-[90%] h-[90%] border border-emerald-500/20 rounded-full animate-spin [animation-duration:20s] direction-reverse" />
            
            {/* The Main Symbol */}
            <div className="relative w-full h-full flex items-center justify-center">
               <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_0_30px_rgba(20,184,166,0.5)]">
                 <defs>
                    <linearGradient id="knightGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor: '#0f172a', stopOpacity: 1}} />
                      <stop offset="100%" style={{stopColor: '#1e293b', stopOpacity: 1}} />
                    </linearGradient>
                    <filter id="neon">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                        <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                 </defs>
                 {/* Stylized Knight - Minimalist Metallic/Glass */}
                 <path 
                   d="M50,160 L150,160 L140,140 Q130,130 110,130 L90,130 Q70,130 60,140 Z" 
                   fill="url(#knightGradient)" 
                   stroke="#2dd4bf" 
                   strokeWidth="2"
                 />
                 <path 
                   d="M110,130 L110,80 Q110,40 140,30 Q110,20 80,30 Q50,45 50,90 Q50,120 70,130 L90,130" 
                   fill="url(#knightGradient)" 
                   stroke="#10b981" 
                   strokeWidth="2"
                   className="animate-pulse"
                 />
                 <path d="M70,50 L60,40" stroke="#2dd4bf" strokeWidth="2" />
                 
                 {/* Shattered Fragments */}
                 <polygon points="160,50 170,45 165,60" fill="#2dd4bf" className="animate-float opacity-70" style={{animationDelay: '0.5s'}} />
                 <rect x="30" y="40" width="8" height="8" fill="#10b981" transform="rotate(45)" className="animate-float opacity-50" style={{animationDelay: '1.5s'}} />
                 <circle cx="170" cy="140" r="4" fill="#2dd4bf" className="animate-float opacity-80" style={{animationDelay: '0.8s'}} />
               </svg>
            </div>
            
            {/* Floating HUD Elements */}
            <div className="absolute top-0 right-0 glass px-4 py-2 rounded-lg border border-teal-500/30 text-[10px] font-mono text-teal-400">
               SYS_STATUS: OPTIMIZED
               <br/>
               STRATEGY: ACTIVE
            </div>
            <div className="absolute bottom-10 left-0 glass px-4 py-2 rounded-lg border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
               GROWTH: +24.8%
               <br/>
               LATENCY: 12ms
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
