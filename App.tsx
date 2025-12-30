
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import PerformancePanel from './components/PerformancePanel';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Background elements */}
      <div className="fixed inset-0 bg-grid pointer-events-none opacity-40" />
      <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-teal-500/10 blur-[120px] rounded-full" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-emerald-500/10 blur-[100px] rounded-full" />
      
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <Services />
        <PerformancePanel />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
};

export default App;
