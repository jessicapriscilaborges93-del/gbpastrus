import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import FadeIn from './FadeIn';
import { useContent } from '../contexts/ContentContext';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-slate-200">
      <button 
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-google-blue' : 'text-slate-800'}`}>
            {question}
        </span>
        <div className={`p-2 rounded-full transition-colors ${isOpen ? 'bg-blue-50 text-google-blue' : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100'}`}>
            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-slate-600 leading-relaxed pr-8">
            {answer}
        </p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const { content } = useContent();

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <FadeIn>
            <div className="text-center mb-16">
                <h2 className="text-3xl font-bold text-slate-900 mb-4">{content.faq.title}</h2>
                <p className="text-slate-600">{content.faq.subtitle}</p>
            </div>
        </FadeIn>
        
        <FadeIn delay={0.2}>
            <div className="bg-white rounded-2xl">
                {content.faq.items.map((faq, i) => (
                    <FAQItem key={i} question={faq.question} answer={faq.answer} />
                ))}
            </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default FAQ;