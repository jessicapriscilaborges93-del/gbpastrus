import React from 'react';
import { Map, Zap, Star, BarChart3, CheckCircle, Award, Target, Rocket } from 'lucide-react';
import { ServiceItemProps } from '../types';
import FadeIn from './FadeIn';
import { useContent } from '../contexts/ContentContext';

// Icon mapping for dynamic rendering
const IconMap: Record<string, React.ReactNode> = {
  'BarChart3': <BarChart3 />,
  'Map': <Map />,
  'Zap': <Zap />,
  'Star': <Star />,
  'CheckCircle': <CheckCircle />,
  'Award': <Award />,
  'Target': <Target />,
  'Rocket': <Rocket />
};

const ServiceCard: React.FC<ServiceItemProps> = ({ title, description, iconName }) => {
  const icon = iconName && IconMap[iconName] ? IconMap[iconName] : <Star />;
  
  return (
    <div className="group relative p-8 bg-white border border-slate-100 hover:border-google-blue rounded-3xl transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 h-full">
      <div className="relative z-10 flex flex-col h-full">
        <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-google-blue">
          {React.cloneElement(icon as React.ReactElement, { className: "w-7 h-7 text-google-blue group-hover:text-white transition-colors" })}
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-500 text-sm leading-relaxed flex-grow">{description}</p>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const { content } = useContent();

  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6">
        <FadeIn direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-google-blue font-bold tracking-wider uppercase text-sm mb-2 block">Nossa Metodologia</span>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">{content.services.title}</h2>
            <p className="text-slate-600 text-lg">
              {content.services.description}
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.services.items.map((s, i) => (
            <FadeIn key={i} delay={i * 0.1} direction="up" className="h-full">
              <ServiceCard title={s.title} description={s.description} iconName={s.iconName} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;