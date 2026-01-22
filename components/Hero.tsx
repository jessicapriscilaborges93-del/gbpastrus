import React from 'react';
import { ArrowRight, PhoneCall, MapPin, TrendingUp } from 'lucide-react';
import FadeIn from './FadeIn';
import { useContent } from '../contexts/ContentContext';

const Hero: React.FC = () => {
  const { content } = useContent();

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-[200px] opacity-60" />
        <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-slate-50 to-transparent" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Sales Copy */}
          <div className="lg:w-1/2 text-left space-y-8">
            <FadeIn delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 border border-red-100 shadow-sm">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                <span className="text-xs font-bold text-red-600 tracking-wide uppercase">Seu concorrente está na frente</span>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] text-slate-900 tracking-tight">
                {content.hero.headline}
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.3}>
              <p className="text-xl text-slate-600 leading-relaxed font-medium max-w-lg">
                {content.hero.subheadline}
              </p>
            </FadeIn>
            
            <FadeIn delay={0.4} className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#ai-consultant"
                className="px-8 py-5 bg-google-blue text-white text-lg font-bold rounded-xl hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/20 transition-all flex items-center justify-center gap-3 group transform hover:-translate-y-1"
              >
                {content.hero.ctaText}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center gap-4 px-4 text-sm text-slate-500">
                <div className="flex -space-x-2">
                   {[1,2,3,4].map(i => (
                     <div key={i} className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-600">
                        {String.fromCharCode(64+i)}
                     </div>
                   ))}
                </div>
                <p>+500 empresas<br/>posicionadas</p>
              </div>
            </FadeIn>
          </div>

          {/* Visual Proof / Metaphor */}
          <div className="lg:w-1/2 w-full relative">
             <FadeIn direction="left" delay={0.5}>
               <div className="relative mx-auto w-full max-w-[500px]">
                 {/* Card Principal - O Resultado */}
                 <div className="bg-white rounded-3xl shadow-2xl shadow-blue-900/10 border border-slate-100 p-6 relative z-20">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <PhoneCall className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900">Chamadas Recebidas</h3>
                          <p className="text-xs text-green-600 font-bold">+142% vs mês anterior</p>
                        </div>
                      </div>
                      <div className="px-3 py-1 bg-green-50 text-green-700 text-xs font-bold rounded-full">
                        Agora
                      </div>
                    </div>
                    
                    {/* Simulated Graph */}
                    <div className="flex items-end justify-between h-32 gap-2 mb-6">
                      {[30, 45, 40, 60, 75, 50, 90, 85, 100].map((h, i) => (
                        <div key={i} className="w-full bg-blue-50 rounded-t-sm relative group">
                          <div 
                            className={`absolute bottom-0 left-0 w-full rounded-t-sm transition-all duration-1000 ${i > 5 ? 'bg-google-blue' : 'bg-slate-300'}`}
                            style={{ height: `${h}%` }}
                          ></div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <div className="flex-1 bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
                         <p className="text-xs text-slate-500 uppercase font-bold">Visitas ao Perfil</p>
                         <p className="text-xl font-bold text-slate-900">12.4k</p>
                      </div>
                      <div className="flex-1 bg-slate-50 rounded-xl p-3 text-center border border-slate-100">
                         <p className="text-xs text-slate-500 uppercase font-bold">Solicitações de Rota</p>
                         <p className="text-xl font-bold text-slate-900">3.8k</p>
                      </div>
                    </div>
                 </div>

                 {/* Floating Badges */}
                 <div className="absolute -right-8 top-10 bg-white p-4 rounded-xl shadow-xl border border-slate-100 z-30 animate-bounce duration-[3000ms]">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                         <MapPin className="w-4 h-4 text-yellow-600" />
                       </div>
                       <div>
                         <p className="text-xs font-bold text-slate-400">Posição</p>
                         <p className="text-sm font-bold text-slate-900">#1 no Google</p>
                       </div>
                    </div>
                 </div>

                 <div className="absolute -left-8 bottom-20 bg-white p-4 rounded-xl shadow-xl border border-slate-100 z-30 animate-pulse">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                         <TrendingUp className="w-4 h-4 text-blue-600" />
                       </div>
                       <div>
                         <p className="text-xs font-bold text-slate-400">ROI</p>
                         <p className="text-sm font-bold text-slate-900">10x Retorno</p>
                       </div>
                    </div>
                 </div>

               </div>
             </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;