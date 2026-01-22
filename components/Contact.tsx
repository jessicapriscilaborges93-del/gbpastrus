import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import FadeIn from './FadeIn';
import { useContent } from '../contexts/ContentContext';

const Contact: React.FC = () => {
  const { content } = useContent();

  return (
    <section id="contact" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          
          <FadeIn direction="right">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Vamos escalar seu negócio?</h2>
              <p className="text-slate-600 text-lg mb-8">
                A Astrus Marketing aceita um número limitado de novos parceiros por mês para garantir a qualidade de entrega. Preencha o formulário para verificar disponibilidade.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-google-blue shadow-sm">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-medium">WhatsApp / Telefone</h4>
                    <p className="text-slate-500">{content.contact.phone}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-google-red shadow-sm">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-medium">Email Corporativo</h4>
                    <p className="text-slate-500">{content.contact.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-google-green shadow-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-medium">Escritório</h4>
                    <p className="text-slate-500">{content.contact.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2}>
            <form className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 space-y-4">
               <div className="grid md:grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nome</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-slate-900 focus:border-google-blue focus:ring-1 focus:ring-google-blue outline-none transition-all" placeholder="Seu nome" />
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Empresa</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-slate-900 focus:border-google-blue focus:ring-1 focus:ring-google-blue outline-none transition-all" placeholder="Nome da empresa" />
                 </div>
               </div>
               
               <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Email</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-slate-900 focus:border-google-blue focus:ring-1 focus:ring-google-blue outline-none transition-all" placeholder="seu@email.com" />
               </div>

               <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Mensagem</label>
                  <textarea className="w-full bg-slate-50 border border-slate-200 rounded px-4 py-3 text-slate-900 focus:border-google-blue focus:ring-1 focus:ring-google-blue outline-none h-32 resize-none transition-all" placeholder="Conte um pouco sobre suas metas..."></textarea>
               </div>

               <button type="button" className="w-full py-4 bg-slate-900 text-white font-bold uppercase tracking-wider hover:bg-google-blue transition-colors rounded shadow-lg">
                 Solicitar Contato
               </button>
            </form>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};

export default Contact;