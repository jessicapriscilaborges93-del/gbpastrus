import React, { useState, useEffect } from 'react';
import { Lock, User, LayoutDashboard, Users, Edit3, Save, LogOut, Code, MessageSquare, Briefcase, Zap, HelpCircle, Layers } from 'lucide-react';
import { LeadData, SiteContent } from '../types';
import { useContent } from '../contexts/ContentContext';

interface AdminDashboardProps {
  onLogout: () => void;
}

type TabType = 'leads' | 'content_hero' | 'content_services' | 'content_faq' | 'integrations';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<TabType>('leads');
  const [leads, setLeads] = useState<LeadData[]>([]);
  const { content, updateContent, resetContent } = useContent();
  
  // Local state for editing (initialized with content)
  // We will map inputs directly to updateContent for simpler code, 
  // but a real app might want local buffering.

  useEffect(() => {
    const savedLeads = localStorage.getItem('astrus_leads');
    if (savedLeads) {
      setLeads(JSON.parse(savedLeads).reverse());
    }
  }, []);

  const handleArrayUpdate = (section: keyof SiteContent, arrayName: string, index: number, field: string, value: string) => {
    const currentArray = (content[section] as any)[arrayName] as any[];
    const newArray = [...currentArray];
    newArray[index] = { ...newArray[index], [field]: value };
    
    updateContent(section, { [arrayName]: newArray });
  };

  const handleSimpleArrayUpdate = (section: keyof SiteContent, arrayName: string, index: number, value: string) => {
      const currentArray = (content[section] as any)[arrayName] as string[];
      const newArray = [...currentArray];
      newArray[index] = value;
      updateContent(section, { [arrayName]: newArray });
  }

  const handleSaveNotification = () => {
    const notification = document.createElement('div');
    notification.textContent = 'Alterações Salvas com Sucesso!';
    notification.className = 'fixed top-4 right-4 bg-green-600 text-white px-6 py-3 rounded-lg shadow-xl z-[60] animate-bounce';
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col fixed h-full md:relative z-20">
        <div className="p-6 border-b border-slate-800">
          <span className="text-2xl font-bold tracking-tight text-white">
            Astrus<span className="text-gold-500">.</span> <span className="text-xs text-slate-500 font-normal">CMS</span>
          </span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="text-xs font-bold text-slate-500 uppercase px-4 mb-2 mt-2">Geral</div>
          <button onClick={() => setActiveTab('leads')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'leads' ? 'bg-gold-500 text-slate-900 font-bold' : 'text-slate-400 hover:bg-slate-800'}`}>
            <Users className="w-4 h-4" /> Leads
          </button>
          
          <div className="text-xs font-bold text-slate-500 uppercase px-4 mb-2 mt-6">Editor do Site</div>
          <button onClick={() => setActiveTab('content_hero')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'content_hero' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:bg-slate-800'}`}>
            <Layers className="w-4 h-4" /> Início & Contato
          </button>
          <button onClick={() => setActiveTab('content_services')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'content_services' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:bg-slate-800'}`}>
            <Briefcase className="w-4 h-4" /> Serviços
          </button>
          <button onClick={() => setActiveTab('content_faq')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'content_faq' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400 hover:bg-slate-800'}`}>
            <HelpCircle className="w-4 h-4" /> FAQ & Dores
          </button>

          <div className="text-xs font-bold text-slate-500 uppercase px-4 mb-2 mt-6">Configurações</div>
          <button onClick={() => setActiveTab('integrations')} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'integrations' ? 'bg-purple-600 text-white font-bold' : 'text-purple-400 hover:bg-slate-800'}`}>
            <Code className="w-4 h-4" /> Scripts & Pixel
          </button>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button onClick={onLogout} className="w-full flex items-center gap-2 px-4 py-2 text-red-400 hover:text-red-300 transition-colors">
            <LogOut className="w-4 h-4" /> Sair
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-950 p-8 ml-0 md:ml-0">
        <header className="mb-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-white capitalize">
            {activeTab.replace('_', ' ')}
          </h1>
          <div className="flex items-center gap-4">
            <button onClick={() => { resetContent(); alert('Conteúdo resetado para o padrão!'); }} className="text-xs text-red-500 underline">Restaurar Padrão</button>
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
              <User className="w-5 h-5 text-gold-500" />
            </div>
          </div>
        </header>

        {/* LEADS TAB */}
        {activeTab === 'leads' && (
          <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-xl">
             {leads.length === 0 ? (
                <div className="p-12 text-center text-slate-500">Nenhum lead capturado ainda.</div>
             ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-800 text-slate-400 uppercase text-xs font-bold tracking-wider">
                            <tr>
                                <th className="p-4">Data</th>
                                <th className="p-4">Nome</th>
                                <th className="p-4">Contato</th>
                                <th className="p-4">Negócio</th>
                                <th className="p-4 text-right">Perda Estimada</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {leads.map((lead) => (
                                <tr key={lead.id} className="hover:bg-slate-800/50">
                                    <td className="p-4 text-slate-400 text-sm">{lead.date}</td>
                                    <td className="p-4 font-medium text-white">{lead.name}</td>
                                    <td className="p-4 text-sm"><div className="text-slate-300">{lead.email}</div><div className="text-slate-500">{lead.phone}</div></td>
                                    <td className="p-4 text-sm text-slate-300">{lead.businessType} - {lead.city}</td>
                                    <td className="p-4 text-right font-bold text-red-400">{lead.estimatedLostRevenue}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
             )}
          </div>
        )}

        {/* HERO & CONTACT TAB */}
        {activeTab === 'content_hero' && (
            <div className="space-y-8 max-w-4xl animate-[fadeIn_0.3s]">
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                    <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-800 pb-4">Hero (Topo do Site)</h3>
                    <div className="space-y-4">
                        <Input label="Badge (Texto Pequeno)" value={content.hero.badgeText} onChange={(v) => updateContent('hero', { badgeText: v })} />
                        <Input label="Headline (Título Principal)" value={content.hero.headline} onChange={(v) => updateContent('hero', { headline: v })} />
                        <TextArea label="Subtítulo" value={content.hero.subheadline} onChange={(v) => updateContent('hero', { subheadline: v })} />
                        <Input label="Texto do Botão" value={content.hero.ctaText} onChange={(v) => updateContent('hero', { ctaText: v })} />
                    </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                    <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-800 pb-4">Seção de Contato</h3>
                    <div className="space-y-4">
                        <Input label="Título do Contato" value={content.contact.title} onChange={(v) => updateContent('contact', { title: v })} />
                        <TextArea label="Descrição" value={content.contact.description} onChange={(v) => updateContent('contact', { description: v })} />
                        <div className="grid md:grid-cols-2 gap-4">
                            <Input label="Telefone / WhatsApp" value={content.contact.phone} onChange={(v) => updateContent('contact', { phone: v })} />
                            <Input label="Email" value={content.contact.email} onChange={(v) => updateContent('contact', { email: v })} />
                        </div>
                        <Input label="Endereço" value={content.contact.address} onChange={(v) => updateContent('contact', { address: v })} />
                    </div>
                </div>
                
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                    <h3 className="text-xl font-bold text-white mb-6 border-b border-slate-800 pb-4">Prova Social (Números)</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {content.socialProof.map((item, idx) => (
                            <div key={idx} className="p-4 bg-slate-950 rounded border border-slate-700">
                                <Input label={`Valor #${idx+1}`} value={item.value} onChange={(v) => {
                                    const newStats = [...content.socialProof];
                                    newStats[idx].value = v;
                                    updateContent('socialProof', newStats);
                                }} />
                                <div className="mt-2">
                                  <Input label="Legenda" value={item.label} onChange={(v) => {
                                      const newStats = [...content.socialProof];
                                      newStats[idx].label = v;
                                      updateContent('socialProof', newStats);
                                  }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === 'content_services' && (
            <div className="space-y-8 max-w-4xl animate-[fadeIn_0.3s]">
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                    <h3 className="text-xl font-bold text-white mb-6">Cabeçalho de Serviços</h3>
                    <Input label="Título da Seção" value={content.services.title} onChange={(v) => updateContent('services', { title: v })} />
                    <div className="mt-4">
                        <TextArea label="Descrição da Seção" value={content.services.description} onChange={(v) => updateContent('services', { description: v })} />
                    </div>
                </div>

                <div className="grid gap-6">
                    {content.services.items.map((item, idx) => (
                        <div key={idx} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 relative group">
                            <div className="absolute top-4 right-4 text-xs font-bold text-slate-600">#{idx + 1}</div>
                            <div className="grid md:grid-cols-2 gap-4">
                                <Input label="Título do Serviço" value={item.title} onChange={(v) => handleArrayUpdate('services', 'items', idx, 'title', v)} />
                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-slate-500 uppercase">Ícone (Nome Lucide)</label>
                                    <select 
                                        value={item.iconName} 
                                        onChange={(e) => handleArrayUpdate('services', 'items', idx, 'iconName', e.target.value)}
                                        className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white outline-none"
                                    >
                                        {['BarChart3', 'Map', 'Zap', 'Star', 'CheckCircle', 'Award', 'Target', 'Rocket'].map(icon => (
                                            <option key={icon} value={icon}>{icon}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="mt-4">
                                <TextArea label="Descrição do Serviço" value={item.description} onChange={(v) => handleArrayUpdate('services', 'items', idx, 'description', v)} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {/* FAQ & PAIN POINTS TAB */}
        {activeTab === 'content_faq' && (
            <div className="space-y-8 max-w-4xl animate-[fadeIn_0.3s]">
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                     <h3 className="text-xl font-bold text-white mb-6">Dores vs Soluções</h3>
                     <Input label="Título" value={content.painPoints.title} onChange={(v) => updateContent('painPoints', { title: v })} />
                     <div className="mt-4 mb-6">
                        <TextArea label="Subtítulo" value={content.painPoints.subtitle} onChange={(v) => updateContent('painPoints', { subtitle: v })} />
                     </div>
                     
                     <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-red-400 font-bold mb-4">Cenário Atual (Ruim)</h4>
                            {content.painPoints.currentScenario.map((text, i) => (
                                <div key={i} className="mb-2">
                                    <Input label={`Item ${i+1}`} value={text} onChange={(v) => handleSimpleArrayUpdate('painPoints', 'currentScenario', i, v)} />
                                </div>
                            ))}
                        </div>
                        <div>
                            <h4 className="text-green-400 font-bold mb-4">Cenário Astrus (Bom)</h4>
                            {content.painPoints.astrusScenario.map((text, i) => (
                                <div key={i} className="mb-2">
                                    <Input label={`Item ${i+1}`} value={text} onChange={(v) => handleSimpleArrayUpdate('painPoints', 'astrusScenario', i, v)} />
                                </div>
                            ))}
                        </div>
                     </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                    <h3 className="text-xl font-bold text-white mb-6">FAQ</h3>
                    <Input label="Título FAQ" value={content.faq.title} onChange={(v) => updateContent('faq', { title: v })} />
                    <div className="mt-4 mb-8">
                        <TextArea label="Subtítulo FAQ" value={content.faq.subtitle} onChange={(v) => updateContent('faq', { subtitle: v })} />
                    </div>

                    <div className="space-y-6">
                        {content.faq.items.map((item, idx) => (
                            <div key={idx} className="p-4 border border-slate-700 rounded-xl bg-slate-950">
                                <Input label="Pergunta" value={item.question} onChange={(v) => handleArrayUpdate('faq', 'items', idx, 'question', v)} />
                                <div className="mt-3">
                                    <TextArea label="Resposta" value={item.answer} onChange={(v) => handleArrayUpdate('faq', 'items', idx, 'answer', v)} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {/* INTEGRATIONS TAB */}
        {activeTab === 'integrations' && (
            <div className="space-y-8 max-w-4xl animate-[fadeIn_0.3s]">
                <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 p-6 rounded-2xl border border-purple-500/30">
                    <div className="flex items-center gap-3 mb-4">
                        <Zap className="w-6 h-6 text-yellow-400" />
                        <h3 className="text-xl font-bold text-white">Injeção de Código</h3>
                    </div>
                    <p className="text-slate-300 text-sm mb-6">
                        Insira aqui seus códigos de rastreamento (Google Analytics, Facebook Pixel, Google Tag Manager, etc.). 
                        <br/>
                        <span className="text-red-300 font-bold">Cuidado:</span> Inserir código inválido pode quebrar o layout do site.
                    </p>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-purple-300 uppercase mb-2 flex justify-between">
                                <span>Head Scripts (Dentro da tag &lt;head&gt;)</span>
                                <span className="text-[10px] bg-slate-800 px-2 py-1 rounded">Analytics, Pixel, Meta Tags</span>
                            </label>
                            <textarea 
                                value={content.scripts.head}
                                onChange={(e) => updateContent('scripts', { head: e.target.value })}
                                className="w-full h-48 bg-slate-950 border border-slate-700 rounded-xl p-4 text-green-400 font-mono text-xs focus:border-purple-500 outline-none transition-colors leading-relaxed"
                                placeholder="<!-- Exemplo -->&#10;<script>...</script>"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-purple-300 uppercase mb-2 flex justify-between">
                                <span>Body Scripts (Início da tag &lt;body&gt;)</span>
                                <span className="text-[10px] bg-slate-800 px-2 py-1 rounded">GTM NoScript, Chat Widgets</span>
                            </label>
                            <textarea 
                                value={content.scripts.body}
                                onChange={(e) => updateContent('scripts', { body: e.target.value })}
                                className="w-full h-48 bg-slate-950 border border-slate-700 rounded-xl p-4 text-green-400 font-mono text-xs focus:border-purple-500 outline-none transition-colors leading-relaxed"
                                placeholder="<noscript>...</noscript>"
                            />
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Global Save Button - Floating on Mobile */}
        <div className="fixed bottom-6 right-6 z-50 md:relative md:bottom-auto md:right-auto md:mt-8 md:flex md:justify-end">
            <button 
                onClick={handleSaveNotification}
                className="px-8 py-4 bg-green-600 hover:bg-green-500 text-white font-bold rounded-full md:rounded-xl shadow-2xl hover:shadow-green-500/30 transition-all flex items-center gap-2 transform hover:scale-105"
            >
                <Save className="w-5 h-5" />
                <span className="hidden md:inline">Salvar Todas Alterações</span>
                <span className="md:hidden">Salvar</span>
            </button>
        </div>

      </main>
    </div>
  );
};

// Helper Components
const Input = ({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) => (
    <div>
        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{label}</label>
        <input 
            type="text" 
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white focus:border-gold-500 outline-none transition-colors"
        />
    </div>
);

const TextArea = ({ label, value, onChange }: { label: string, value: string, onChange: (val: string) => void }) => (
    <div>
        <label className="block text-xs font-bold text-slate-500 uppercase mb-2">{label}</label>
        <textarea 
            rows={3}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white focus:border-gold-500 outline-none transition-colors"
        />
    </div>
);

export default AdminDashboard;