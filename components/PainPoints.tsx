import React from 'react';
import { X, Check, Ghost, Trophy } from 'lucide-react';
import FadeIn from './FadeIn';
import { useContent } from '../contexts/ContentContext';

const PainPoints: React.FC = () => {
  const { content } = useContent();

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{content.painPoints.title}</h2>
                <p className="text-lg text-slate-600">
                    {content.painPoints.subtitle}
                </p>
            </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* The Old Way / Pain */}
            <FadeIn delay={0.1} direction="right">
                <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 h-full opacity-80 hover:opacity-100 transition-opacity">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 bg-slate-200 rounded-2xl flex items-center justify-center text-slate-500">
                            <Ghost className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-500">Sua empresa hoje</h3>
                    </div>
                    <ul className="space-y-4">
                        {content.painPoints.currentScenario.map((item, idx) => (
                           <li key={idx} className="flex items-start gap-3 text-slate-500">
                               <X className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                               <span>{item}</span>
                           </li>
                        ))}
                    </ul>
                </div>
            </FadeIn>

            {/* The Astrus Way / Solution */}
            <FadeIn delay={0.2} direction="left">
                <div className="bg-white p-8 rounded-3xl border-2 border-google-blue shadow-xl shadow-blue-100 h-full relative overflow-hidden">
                    <div className="absolute top-0 right-0 bg-google-blue text-white text-xs font-bold px-4 py-2 rounded-bl-xl">
                        MÉTODO ASTRUS
                    </div>
                    <div className="flex items-center gap-4 mb-8">
                        <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-google-blue">
                            <Trophy className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">Com nossa Gestão</h3>
                    </div>
                    <ul className="space-y-4">
                         {content.painPoints.astrusScenario.map((item, idx) => (
                           <li key={idx} className="flex items-start gap-3 text-slate-700 font-medium">
                               <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                               <span>{item}</span>
                           </li>
                        ))}
                    </ul>
                </div>
            </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default PainPoints;