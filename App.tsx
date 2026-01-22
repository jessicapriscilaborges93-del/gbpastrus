import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Services from './components/Services';
import SocialProof from './components/SocialProof';
import AiConsultant from './components/AiConsultant';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import ScriptInjector from './components/ScriptInjector';
import { ContentProvider } from './contexts/ContentContext';
import { Lock, Eye } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'admin' | 'login'>('home');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      setView('admin');
      setError('');
    } else {
      setError('Credenciais inválidas');
    }
  };

  const AdminLogin = () => (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700">
            <Lock className="w-8 h-8 text-gold-500" />
          </div>
          <h2 className="text-2xl font-bold text-white">Área Administrativa</h2>
          <p className="text-slate-500">Faça login para gerenciar o site</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Usuário</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white focus:border-gold-500 outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Senha</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white focus:border-gold-500 outline-none transition-colors"
            />
          </div>
          
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          <button type="submit" className="w-full py-4 bg-gold-500 hover:bg-gold-400 text-slate-900 font-bold rounded-xl transition-all mt-4">
            Entrar no Sistema
          </button>
          
          <button 
            type="button" 
            onClick={() => setView('home')}
            className="w-full py-4 text-slate-500 hover:text-white transition-colors text-sm"
          >
            Voltar ao Site
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <ContentProvider>
      <ScriptInjector />
      {view === 'home' && (
        <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-google-blue relative">
          <Header />
          <main>
            <Hero />
            <SocialProof />
            <PainPoints />
            <Services />
            <AiConsultant />
            <FAQ />
            <Contact />
          </main>
          <Footer />
          
          {/* Secret Admin Button (Bottom Right) */}
          <button 
            onClick={() => setView('login')}
            className="fixed bottom-4 right-4 p-2 bg-slate-100 text-slate-300 hover:text-slate-500 rounded-full opacity-50 hover:opacity-100 transition-all z-50"
            title="Área Administrativa"
          >
            <Lock className="w-4 h-4" />
          </button>

          {/* TEMPORARY DEV BUTTON - REMOVE IN PRODUCTION */}
          <button 
            onClick={() => setView('admin')}
            className="fixed bottom-20 right-4 px-4 py-2 bg-red-600 text-white font-bold text-xs rounded-lg shadow-lg opacity-80 hover:opacity-100 transition-all z-50 flex items-center gap-2 border border-white/20"
          >
            <Eye className="w-3 h-3" />
            [DEV] Ver Admin
          </button>
        </div>
      )}

      {view === 'login' && <AdminLogin />}
      
      {view === 'admin' && (
        <AdminDashboard onLogout={() => setView('home')} />
      )}
    </ContentProvider>
  );
};

export default App;