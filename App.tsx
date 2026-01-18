
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Process from './components/Process';
import TargetAudience from './components/TargetAudience';
import Ecosystem from './components/Ecosystem';
import Founder from './components/Founder';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import SubmissionForm from './components/SubmissionForm';
import AdminPanel from './components/AdminPanel';
import ScrollRobot from './components/ScrollRobot';
import CustomCursor from './components/CustomCursor';
import { Lock, Cpu, ShieldAlert } from 'lucide-react';

const AdminLogin: React.FC<{ onLogin: () => void; onBack: () => void }> = ({ onLogin, onBack }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code === 'blueprint2024') {
      onLogin();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-4">
      <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-slate-950 border border-white/10 p-10 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-blue-600" />
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600/10 border border-blue-600/30 mb-6 relative">
            <Lock className="text-blue-500" size={24} />
            <motion.div 
              animate={{ opacity: [0.2, 0.5, 0.2] }} 
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-blue-500/5"
            />
          </div>
          <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">Architect Link</h2>
          <p className="text-slate-500 text-[10px] uppercase font-bold tracking-[0.3em]">Credentials Required for Uplink</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Access Protocol</label>
            <input 
              type="password"
              placeholder="ENTER_SYSTEM_PASS"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className={`w-full bg-slate-900 border ${error ? 'border-red-500' : 'border-white/10'} py-4 px-4 text-white font-mono text-sm placeholder:text-white/10 focus:outline-none focus:border-blue-600 transition-all uppercase tracking-widest`}
            />
            {error && <p className="text-[9px] text-red-500 font-bold uppercase tracking-widest animate-pulse">Access Denied: Invalid Security Signature</p>}
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-4 font-black text-xs uppercase tracking-[0.3em] shadow-[6px_6px_0px_0px_rgba(37,99,235,0.2)] hover:shadow-none transition-all active:translate-y-1"
          >
            Initiate Authentication
          </button>
          
          <button 
            type="button"
            onClick={onBack}
            className="w-full text-slate-600 hover:text-white transition-colors py-2 text-[9px] font-black uppercase tracking-widest"
          >
            Abort Protocol
          </button>
        </form>

        <div className="mt-8 flex justify-center gap-6 opacity-20">
          <Cpu size={16} />
          <ShieldAlert size={16} />
        </div>
      </motion.div>
    </div>
  );
};

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'login' | 'admin'>('landing');

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      <CustomCursor />
      {/* Global Blueprint Background Grid */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="fixed inset-0 blueprint-grid pointer-events-none z-0"
      />
      
      <AnimatePresence mode="wait">
        {view === 'landing' ? (
          <motion.div 
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <Navbar />
            <main>
              <Hero />
              <Features />
              <Process />
              <TargetAudience />
              <Ecosystem />
              <Founder />
              <FAQ />
              <SubmissionForm />
            </main>
            <Footer onAdminClick={() => setView('login')} />
            <ScrollRobot />
          </motion.div>
        ) : view === 'login' ? (
          <AdminLogin 
            key="login"
            onLogin={() => setView('admin')} 
            onBack={() => setView('landing')} 
          />
        ) : (
          <motion.div 
            key="admin"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="relative z-20"
          >
            <AdminPanel onBack={() => setView('landing')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
