import React from 'react';
import FadeIn from './FadeIn';
import { useContent } from '../contexts/ContentContext';

const SocialProof: React.FC = () => {
  const { content } = useContent();

  return (
    <section className="py-12 bg-slate-900 text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
          {content.socialProof.map((stat, i) => (
            <FadeIn key={i} delay={i * 0.1} className="text-center px-4">
              <p className="text-3xl md:text-5xl font-bold text-white mb-2">{stat.value}</p>
              <p className="text-slate-400 text-sm md:text-base font-medium uppercase tracking-wider">{stat.label}</p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;