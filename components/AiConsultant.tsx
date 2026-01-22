import React, { useState } from 'react';
import { generateMarketingStrategy } from '../services/geminiService';
import { StrategyResponse, LeadData } from '../types';
import { Loader2, Bot, CheckCircle2, TrendingUp, Calendar, MapPin, Lightbulb, Search, Lock, Unlock, Phone, Mail, User, ArrowRight, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import FadeIn from './FadeIn';

const AiConsultant: React.FC = () => {
  // Form States
  const [businessType, setBusinessType] = useState('');
  const [goal, setGoal] = useState('');
  const [city, setCity] = useState('');
  
  // Lead Form States
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  
  // UI States
  const [loading, setLoading] = useState(false);
  const [strategy, setStrategy] = useState<StrategyResponse | null>(null);
  const [error, setError] = useState('');
  const [showLeadGate, setShowLeadGate] = useState(false);
  const [unlockedResults, setUnlockedResults] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessType || !goal || !city) return;

    setLoading(true);
    setError('');
    setStrategy(null);
    setShowLeadGate(false);
    setUnlockedResults(false);

    try {
      const result = await generateMarketingStrategy(businessType, goal, city);
      setStrategy(result);
    } catch (err) {
      setError('Ocorreu um erro ao gerar sua estratégia. Tente novamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (leadName && leadPhone && leadEmail && strategy) {
      // Save Lead Data to LocalStorage (Simulating Database for Admin)
      const newLead: LeadData = {
        id: Date.now().toString(),
        date: new Date().toLocaleDateString(),
        name: leadName,
        email: leadEmail,
        phone: leadPhone,
        businessType: businessType,
        city: city,
        goal: goal,
        estimatedLostRevenue: strategy.revenueScenarios.conservative
      };

      const existingLeads = localStorage.getItem('astrus_leads');
      const leads = existingLeads ? JSON.parse(existingLeads) : [];
      leads.push(newLead);
      localStorage.setItem('astrus_leads', JSON.stringify(leads));

      setUnlockedResults(true);
      setShowLeadGate(false);
    }
  };

  return (
    <section id="ai-consultant" className="py-24 bg-slate-950 relative overflow-hidden">
      {/* Decorative bg */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-900/10 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-google-blue/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02]"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
           <FadeIn>
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 backdrop-blur-sm mb-6">
               <Bot className="w-4 h-4 text-gold-400" />
               <span className="text-sm font-bold text-slate-200">Tecnologia Exclusiva Astrus</span>
             </div>
             <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Teste nossa inteligência agora</h2>
             <p className="text-slate-400 text-lg">
               Descubra o volume real de buscas na sua cidade e veja quanto dinheiro você está deixando na mesa. <span className="text-white font-bold">Análise Gratuita.</span>
             </p>
           </FadeIn>
        </div>

        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Input Section (Initial Form) */}
          <div className="w-full lg:w-1/3 space-y-8">
            <FadeIn delay={0.2} direction="up">
              <form onSubmit={handleGenerate} className="space-y-6 bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-2xl relative group">
                {/* Glow Effect on Hover */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-gold-500 to-google-blue rounded-3xl opacity-0 group-hover:opacity-20 transition duration-1000 blur"></div>
                
                <div className="relative">
                  <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Search className="w-5 h-5 text-gold-500" />
                    Dados do Negócio
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">Seu Nicho</label>
                      <input 
                        type="text" 
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        placeholder="Ex: Pizzaria, Dentista..."
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">Cidade de Atuação</label>
                      <input 
                        type="text" 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Ex: São Paulo, Campinas..."
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-2 uppercase tracking-wide">Maior dificuldade hoje</label>
                      <input 
                        type="text" 
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        placeholder="Ex: Poucas ligações..."
                        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-4 text-white placeholder-slate-600 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all outline-none"
                      />
                    </div>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={loading || !businessType || !goal || !city}
                    className="w-full mt-8 py-4 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-slate-900 font-bold text-lg rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-gold-500/20 transform hover:-translate-y-1"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <Bot className="w-5 h-5" />}
                    {loading ? 'Analisando Mercado...' : 'Gerar Análise Grátis'}
                  </button>
                  
                  {error && <p className="mt-4 text-red-400 text-sm text-center bg-red-900/20 py-2 rounded border border-red-900/50">{error}</p>}
                </div>
              </form>
            </FadeIn>
          </div>

          {/* Result Section */}
          <div className="w-full lg:w-2/3">
            {!strategy && !loading && (
              <FadeIn delay={0.3} direction="left" className="h-full">
                <div className="h-full flex flex-col items-center justify-center text-center p-12 border border-slate-800 rounded-3xl bg-slate-900/50 backdrop-blur-sm">
                  <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
                    <MapPin className="w-8 h-8 text-slate-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-300 mb-2">Aguardando Dados</h3>
                  <p className="text-slate-500 max-w-sm mx-auto">
                    Preencha o formulário para a IA cruzar dados do seu nicho com o volume de busca de <span className="text-slate-300 font-medium">{city || "sua cidade"}</span>.
                  </p>
                </div>
              </FadeIn>
            )}

            {loading && (
              <div className="h-full flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                  <div className="relative inline-block mb-8">
                    <div className="w-24 h-24 rounded-full border-4 border-slate-800 absolute top-0 left-0"></div>
                    <div className="w-24 h-24 rounded-full border-4 border-t-gold-500 animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Bot className="w-8 h-8 text-gold-500 animate-pulse" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Analisando Concorrência...</h3>
                  <p className="text-slate-500">Isso pode levar alguns segundos.</p>
                </div>
              </div>
            )}

            {strategy && (
              <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
                
                {/* Search Volume Insight Banner */}
                <FadeIn delay={0.05} direction="up">
                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 shadow-lg">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 border border-blue-500/20">
                                <Search className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm text-slate-400 font-medium uppercase tracking-wide">Buscas em {city}</p>
                                <p className="text-3xl font-bold text-white">{strategy.searchVolume.toLocaleString()} <span className="text-sm font-normal text-slate-500">/mês</span></p>
                            </div>
                        </div>
                        <div className="px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-sm font-bold flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" />
                            Alta Demanda
                        </div>
                    </div>
                </FadeIn>

                {/* Cards Grid - Initial Strategy */}
                <div className="grid md:grid-cols-2 gap-6">
                  <FadeIn delay={0.1} direction="up">
                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl h-full hover:border-slate-700 transition-colors">
                      <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-800">
                        <div className="p-2 bg-green-500/10 rounded-lg">
                            <CheckCircle2 className="w-5 h-5 text-green-500" />
                        </div>
                        <h3 className="font-bold text-white">Plano de Ação Imediato</h3>
                      </div>
                      <ul className="space-y-4">
                        {strategy.gmbTips.map((tip, idx) => (
                          <li key={idx} className="flex gap-4 text-sm text-slate-300 items-start group">
                            <span className="w-6 h-6 bg-slate-800 text-slate-400 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5 group-hover:bg-green-500 group-hover:text-white transition-colors">{idx + 1}</span>
                            <span className="leading-relaxed">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </FadeIn>

                  <FadeIn delay={0.2} direction="up">
                    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl h-full flex flex-col">
                        <div className="flex items-center gap-2 mb-6 pb-4 border-b border-slate-800">
                          <div className="p-2 bg-purple-500/10 rounded-lg">
                            <TrendingUp className="w-5 h-5 text-purple-400" />
                          </div>
                          <h3 className="font-bold text-white">Crescimento Projetado</h3>
                        </div>
                        <div className="flex-1 min-h-[160px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={strategy.projectedGrowth}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                              <XAxis dataKey="month" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                              <YAxis hide />
                              <Tooltip 
                                cursor={{stroke: '#475569', strokeWidth: 1}}
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff', borderRadius: '8px' }}
                                itemStyle={{ color: '#fbbf24' }}
                              />
                              <Line type="monotone" dataKey="value" stroke="#fbbf24" strokeWidth={3} dot={{ r: 4, fill: '#fbbf24', stroke: '#0f172a', strokeWidth: 2 }} activeDot={{ r: 6 }} />
                            </LineChart>
                          </ResponsiveContainer>
                        </div>
                     </div>
                  </FadeIn>
                </div>

                {/* THE GATE - LOST SALES */}
                <FadeIn delay={0.3} direction="up">
                    <div className="relative mt-8 group">
                        {!unlockedResults ? (
                            // LOCKED STATE
                            <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden relative shadow-2xl">
                                
                                <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md z-10 flex flex-col items-center justify-center p-4 md:p-8 text-center transition-all">
                                    {!showLeadGate ? (
                                        <div className="animate-[fadeIn_0.5s]">
                                            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
                                                <Lock className="w-7 h-7 text-red-400" />
                                            </div>
                                            <h3 className="text-3xl font-bold text-white mb-3">Relatório Financeiro Oculto</h3>
                                            <p className="text-slate-400 mb-8 max-w-md mx-auto leading-relaxed">
                                                Nossa IA calculou exatamente quantas vendas e quanto faturamento você está <span className="text-red-400 font-bold">perdendo</span> mensalmente.
                                            </p>
                                            <button 
                                                onClick={() => setShowLeadGate(true)}
                                                className="px-8 py-4 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-red-500/20 transform hover:-translate-y-1 flex items-center gap-3 mx-auto"
                                            >
                                                <Unlock className="w-5 h-5" />
                                                Ver quanto estou perdendo
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="w-full max-w-md bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-[0_20px_60px_rgba(0,0,0,0.5)] animate-[fadeIn_0.3s_ease-out] relative">
                                            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 bg-gold-500/20 rounded-full blur-3xl pointer-events-none"></div>
                                            
                                            <div className="flex justify-between items-center mb-6 border-b border-slate-700 pb-4">
                                                <h4 className="text-xl font-bold text-white flex items-center gap-2">
                                                  <Unlock className="w-5 h-5 text-gold-500" />
                                                  Liberar Acesso
                                                </h4>
                                                <button onClick={() => setShowLeadGate(false)} className="text-slate-500 hover:text-white transition-colors text-sm font-medium">Cancelar</button>
                                            </div>

                                            <form onSubmit={handleUnlock} className="space-y-5 text-left">
                                                <div className="group focus-within:ring-2 focus-within:ring-gold-500/20 rounded-xl transition-all">
                                                    <div className="relative">
                                                        <User className="absolute left-4 top-4 w-5 h-5 text-slate-500 group-focus-within:text-gold-500 transition-colors" />
                                                        <input 
                                                          required 
                                                          type="text" 
                                                          placeholder="Seu Nome Completo" 
                                                          value={leadName} 
                                                          onChange={e => setLeadName(e.target.value)} 
                                                          className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-12 pr-4 py-4 text-white placeholder-slate-600 focus:border-gold-500 focus:ring-0 outline-none transition-all" 
                                                        />
                                                    </div>
                                                </div>
                                                <div className="group focus-within:ring-2 focus-within:ring-gold-500/20 rounded-xl transition-all">
                                                    <div className="relative">
                                                        <Phone className="absolute left-4 top-4 w-5 h-5 text-slate-500 group-focus-within:text-gold-500 transition-colors" />
                                                        <input 
                                                          required 
                                                          type="tel" 
                                                          placeholder="Seu WhatsApp" 
                                                          value={leadPhone} 
                                                          onChange={e => setLeadPhone(e.target.value)} 
                                                          className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-12 pr-4 py-4 text-white placeholder-slate-600 focus:border-gold-500 focus:ring-0 outline-none transition-all" 
                                                        />
                                                    </div>
                                                </div>
                                                <div className="group focus-within:ring-2 focus-within:ring-gold-500/20 rounded-xl transition-all">
                                                    <div className="relative">
                                                        <Mail className="absolute left-4 top-4 w-5 h-5 text-slate-500 group-focus-within:text-gold-500 transition-colors" />
                                                        <input 
                                                          required 
                                                          type="email" 
                                                          placeholder="Seu Melhor Email" 
                                                          value={leadEmail} 
                                                          onChange={e => setLeadEmail(e.target.value)} 
                                                          className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-12 pr-4 py-4 text-white placeholder-slate-600 focus:border-gold-500 focus:ring-0 outline-none transition-all" 
                                                        />
                                                    </div>
                                                </div>
                                                <button type="submit" className="w-full py-4 bg-green-600 hover:bg-green-500 text-white font-bold text-lg rounded-xl transition-all shadow-lg shadow-green-900/20 hover:shadow-green-500/20 transform hover:-translate-y-1 mt-2">
                                                    Ver Resultado Agora
                                                </button>
                                                <p className="text-center text-xs text-slate-500 mt-4">
                                                  Seus dados estão seguros. Não enviamos spam.
                                                </p>
                                            </form>
                                        </div>
                                    )}
                                </div>
                                
                                {/* Background "Fake" Content to imply value underneath */}
                                <div className="p-10 filter blur-sm opacity-30 select-none pointer-events-none bg-slate-800">
                                    <div className="grid md:grid-cols-2 gap-12">
                                        <div className="space-y-4">
                                            <div className="h-4 bg-slate-500 w-1/3 rounded"></div>
                                            <div className="h-10 bg-slate-400 w-2/3 rounded"></div>
                                            <div className="h-4 bg-slate-600 w-full rounded"></div>
                                            <div className="h-4 bg-slate-600 w-4/5 rounded"></div>
                                        </div>
                                        <div className="space-y-4">
                                            <div className="h-4 bg-slate-500 w-1/3 rounded"></div>
                                            <div className="h-10 bg-slate-400 w-2/3 rounded"></div>
                                            <div className="h-32 bg-slate-700 w-full rounded-xl"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            // UNLOCKED RESULT
                            <div className="bg-gradient-to-br from-red-950 to-slate-900 border border-red-900/50 p-8 md:p-12 rounded-3xl shadow-[0_0_100px_rgba(220,38,38,0.15)] animate-[scaleIn_0.5s_ease-out] relative overflow-hidden">
                                {/* Background Glow */}
                                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[100px] pointer-events-none"></div>

                                <div className="text-center mb-10 relative z-10">
                                    <div className="inline-block p-2 bg-red-500/10 border border-red-500/20 rounded-lg mb-4">
                                      <h3 className="text-sm text-red-400 uppercase tracking-widest font-bold">Estimativa de Impacto Mensal</h3>
                                    </div>
                                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
                                        Você perde <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">aproximadamente {strategy.lostSalesEstimate} vendas</span> todo mês
                                    </h2>
                                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                                      Considerando o ticket médio do seu mercado, projetamos 3 cenários de faturamento que estão indo para seus concorrentes:
                                    </p>
                                </div>

                                {/* Scenarios Grid */}
                                <div className="grid md:grid-cols-3 gap-6 relative z-10 mb-10">
                                  {/* Pessimistic */}
                                  <div className="bg-slate-900/80 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm text-center">
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Cenário Pessimista</p>
                                    <p className="text-2xl font-bold text-slate-300">{strategy.revenueScenarios.pessimistic}</p>
                                    <p className="text-xs text-slate-600 mt-2">Baseado em ticket baixo</p>
                                  </div>

                                  {/* Conservative (Highlighted) */}
                                  <div className="bg-slate-800 border-2 border-red-500/50 p-6 rounded-2xl shadow-xl shadow-red-900/20 transform md:-translate-y-2 text-center relative overflow-hidden">
                                    <div className="absolute top-0 inset-x-0 h-1 bg-red-500"></div>
                                    <p className="text-xs font-bold text-red-400 uppercase tracking-wide mb-2">Cenário Conservador</p>
                                    <p className="text-3xl font-extrabold text-white">{strategy.revenueScenarios.conservative}</p>
                                    <p className="text-xs text-slate-400 mt-2">Média de mercado</p>
                                  </div>

                                  {/* Optimistic */}
                                  <div className="bg-slate-900/80 border border-slate-700 p-6 rounded-2xl backdrop-blur-sm text-center">
                                    <p className="text-xs font-bold text-green-500 uppercase tracking-wide mb-2">Cenário Otimista</p>
                                    <p className="text-2xl font-bold text-slate-300">{strategy.revenueScenarios.optimistic}</p>
                                    <p className="text-xs text-slate-600 mt-2">Vendas com Upsell</p>
                                  </div>
                                </div>

                                <div className="bg-slate-900/60 rounded-2xl p-8 border border-white/5 mb-10 relative z-10 backdrop-blur-sm">
                                    <div className="flex flex-col md:flex-row items-start gap-6">
                                        <div className="p-4 bg-gradient-to-br from-gold-500 to-yellow-600 rounded-2xl shadow-lg shrink-0">
                                            <Lightbulb className="w-8 h-8 text-white" />
                                        </div>
                                        <div className="w-full">
                                            <h4 className="text-xl font-bold text-white mb-2">Como recuperar esse dinheiro?</h4>
                                            <p className="text-slate-300 leading-relaxed mb-6">
                                                Baseado na análise, sugerimos esta ação imediata de engajamento:
                                                <br/>
                                                <span className="text-gold-400 italic">"{strategy.calendarIdea}"</span>
                                            </p>
                                            
                                            <div className="p-5 bg-slate-950 rounded-xl border border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between group cursor-default hover:border-slate-700 transition-colors">
                                                <div className="text-left">
                                                  <p className="text-xs text-slate-500 uppercase mb-1 font-bold tracking-wide">Headline Sugerida para Anúncio</p>
                                                  <p className="text-white font-medium text-lg">"{strategy.adHeadline}"</p>
                                                </div>
                                                <div className="px-3 py-1 bg-slate-800 rounded text-xs text-slate-400 font-mono border border-slate-700">Ad Copy</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-center space-y-6 relative z-10">
                                    <div>
                                      <p className="text-white font-medium text-lg mb-1">
                                          Gostou desse plano? Isso foi feito por um robô em 2 segundos.
                                      </p>
                                      <p className="text-slate-400">Imagine o que nossa equipe de especialistas pode fazer pelo seu faturamento.</p>
                                    </div>
                                    
                                    <a 
                                        href="#contact"
                                        className="inline-flex items-center gap-3 px-10 py-5 bg-white text-slate-900 font-bold text-lg rounded-2xl hover:bg-gold-400 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(251,191,36,0.4)] transform hover:-translate-y-1"
                                    >
                                        <Calendar className="w-6 h-6" />
                                        Agendar Consulta Estratégica
                                        <ArrowRight className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </FadeIn>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiConsultant;