import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteContent } from '../types';

const defaultContent: SiteContent = {
  scripts: {
    head: "",
    body: ""
  },
  hero: {
    badgeText: "Seu concorrente está na frente",
    headline: "Pare de perder clientes no Google Maps.",
    subheadline: "Enquanto você lê isso, alguém no seu bairro está procurando pelo seu serviço e ligando para outra empresa. Nós mudamos isso em 30 dias.",
    ctaText: "Quero Dominar Minha Cidade"
  },
  socialProof: [
    { value: "+150k", label: "Leads Gerados" },
    { value: "98%", label: "Taxa de Retenção" },
    { value: "R$ 4M", label: "Receita para Clientes" },
    { value: "#1", label: "Foco em Resultado" },
  ],
  painPoints: {
    title: "A dura verdade sobre o Google",
    subtitle: "Existem apenas dois tipos de empresas no Google Maps: as que vendem todo dia e as que ninguém sabe que existem. Onde você está?",
    currentScenario: [
      "Aparece na 2ª ou 3ª página (ninguém vê).",
      "Informações desatualizadas que frustram clientes.",
      "Poucas avaliações ou sem respostas.",
      "Telefone que raramente toca vindo do Google."
    ],
    astrusScenario: [
      "Top 3 do Mapa na sua região (Pack Local).",
      "Perfil blindado, otimizado e persuasivo.",
      "Automação para gerar avaliações 5 estrelas.",
      "Explosão de chamadas e pedidos de rota."
    ]
  },
  services: {
    title: "Como dominamos sua cidade",
    description: "Não fazemos apenas 'marketing'. Aplicamos um processo de engenharia reversa no algoritmo do Google para forçar seu crescimento.",
    items: [
      {
        title: "Auditoria & SEO Técnico",
        description: "Analisamos 100+ pontos do seu perfil e do seu site para entender exatamente o que está impedindo você de ser o #1.",
        iconName: "BarChart3"
      },
      {
        title: "Otimização Completa (GMB)",
        description: "Transformamos seu perfil em uma máquina de vendas. Descrições persuasivas, categorias secretas e fotos geolocalizadas.",
        iconName: "Map"
      },
      {
        title: "Acelerador de Tráfego",
        description: "Criamos campanhas de 'Pin Patrocinado' no Google Ads para colocar você no topo enquanto o SEO orgânico sobe.",
        iconName: "Zap"
      },
      {
        title: "Máquina de Reputação",
        description: "Avaliações vendem. Implementamos um sistema para seus clientes deixarem 5 estrelas e respondemos com keywords estratégicas.",
        iconName: "Star"
      }
    ]
  },
  faq: {
    title: "Perguntas Frequentes",
    subtitle: "Tire suas dúvidas e entenda por que somos a melhor escolha.",
    items: [
      {
        question: "Quanto tempo demora para ver resultados?",
        answer: "Nossos clientes costumam ver um aumento significativo nas chamadas e solicitações de rota nos primeiros 30 a 45 dias."
      },
      {
        question: "Eu preciso pagar anúncios para o Google?",
        answer: "Não necessariamente. Nosso foco é orgânico, mas recomendamos verba inicial para anúncios patrocinados para gerar caixa rápido."
      },
      {
        question: "Serve para o meu tipo de negócio?",
        answer: "Se você tem um endereço físico ou atende em uma área local (delivery, prestação de serviço), a Astrus é para você."
      },
      {
        question: "Vocês garantem a primeira posição?",
        answer: "Garantimos aplicar as melhores práticas que colocaram 98% dos nossos clientes na primeira página."
      }
    ]
  },
  contact: {
    title: "Vamos escalar seu negócio?",
    description: "A Astrus Marketing aceita um número limitado de novos parceiros por mês para garantir a qualidade de entrega. Preencha o formulário para verificar disponibilidade.",
    phone: "(11) 99999-8888",
    email: "contato@astrus.com.br",
    address: "Av. Paulista, 1000 - São Paulo, SP"
  }
};

interface ContentContextType {
  content: SiteContent;
  updateContent: (section: keyof SiteContent, data: any) => void;
  resetContent: () => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(defaultContent);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('astrus_site_content_v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Merge with default to ensure new fields exist if structure changed
        setContent({ ...defaultContent, ...parsed });
      } catch (e) {
        console.error("Failed to parse content", e);
      }
    }
  }, []);

  const updateContent = (section: keyof SiteContent, data: any) => {
    setContent(prev => {
      const newContent = { ...prev, [section]: { ...prev[section], ...data } };
      // Handle direct array replacement or simple objects
      if (Array.isArray(data)) {
         newContent[section] = data as any;
      }
      localStorage.setItem('astrus_site_content_v2', JSON.stringify(newContent));
      return newContent;
    });
  };

  const resetContent = () => {
    setContent(defaultContent);
    localStorage.setItem('astrus_site_content_v2', JSON.stringify(defaultContent));
  };

  return (
    <ContentContext.Provider value={{ content, updateContent, resetContent }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (context === undefined) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};