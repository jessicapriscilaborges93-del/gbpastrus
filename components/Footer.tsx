import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 border-t border-slate-200 text-center md:text-left">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            Astrus<span className="text-gold-500">.</span>
          </span>
          <p className="text-slate-500 text-sm mt-2 max-w-xs">
            Agência de Marketing Digital especializada em escalar resultados reais para negócios locais e digitais.
          </p>
        </div>
        
        <div className="flex gap-6 text-sm text-slate-500">
          <a href="#" className="hover:text-google-blue transition-colors">Instagram</a>
          <a href="#" className="hover:text-google-blue transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-google-blue transition-colors">Política de Privacidade</a>
        </div>
      </div>
      <div className="text-center text-slate-400 text-xs mt-12">
        &copy; {new Date().getFullYear()} Astrus Marketing. Todos os direitos reservados.
      </div>
    </footer>
  );
};

export default Footer;