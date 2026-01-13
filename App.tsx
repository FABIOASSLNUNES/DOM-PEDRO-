import React, { useState, useEffect, useMemo } from 'react';
import { 
  Calendar, Instagram, Facebook, BarChart3, Target, Snowflake, Zap, Users, MessageSquare, TrendingUp, Activity, Heart, Eye, Link as LinkIcon, UserPlus, Sparkles, Printer
} from 'lucide-react';
import { 
  INSTAGRAM_METRICS, 
  FACEBOOK_METRICS,
  ADS_SUMMARY_METRICS, 
  CAMPAIGNS_DATA, 
  CLIENT_NAME, 
  DATE_RANGE 
} from './constants';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sortedCampaigns = useMemo(() => {
    return [...CAMPAIGNS_DATA].sort((a, b) => parseInt(a.results) - parseInt(b.results));
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const getMetricIcon = (label: string) => {
    const lowLabel = label.toLowerCase();
    if (lowLabel.includes("visualizações") || lowLabel.includes("visualizadores")) return <Eye size={18} />;
    if (lowLabel.includes("interações")) return <Heart size={18} />;
    if (lowLabel.includes("link")) return <LinkIcon size={18} />;
    if (lowLabel.includes("seguidores")) return <UserPlus size={18} />;
    if (lowLabel.includes("visitas") || lowLabel.includes("alcance")) return <Activity size={18} />;
    return <Sparkles size={18} />;
  };

  return (
    <div className="min-h-screen bg-[#f4fbff] text-slate-900 selection:bg-sky-200 overflow-x-hidden uppercase font-bold tracking-tight selection:text-sky-950">
      
      {/* Botão de Exportação PDF - Fixo */}
      <button 
        onClick={handlePrint}
        className="fixed bottom-6 right-6 z-[200] bg-sky-950 text-white p-4 rounded-full shadow-2xl hover:bg-sky-800 transition-all hover:scale-110 group no-print"
        title="Gerar PDF"
      >
        <Printer size={24} className="group-hover:animate-bounce" />
      </button>

      {/* Background Cinético */}
      <div className="fixed inset-0 pointer-events-none z-0 no-print">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-300/15 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-400/10 rounded-full blur-[150px]"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02]"></div>
      </div>

      <header className={`fixed top-3 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 w-[95%] max-w-7xl no-print`}>
        <div className="bg-white/70 backdrop-blur-2xl border border-white/40 shadow-[0_4px_24px_rgba(0,0,0,0.06)] rounded-xl md:rounded-full px-6 py-2 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-sky-950 rounded-lg flex items-center justify-center text-white shadow-lg">
              <Snowflake size={16} className="animate-spin-slow" />
            </div>
            <span className="text-[10px] tracking-[0.2em] text-sky-950 hidden sm:block">RELATÓRIO DOM PEDRO REFRIGERAÇÃO</span>
          </div>
          
          <div className="px-4 py-1.5 bg-sky-950 text-white rounded-full text-[10px] font-black tracking-widest">
            {DATE_RANGE}
          </div>
        </div>
      </header>

      {/* Header específico para Impressão */}
      <div className="hidden only-print flex justify-between items-center mb-10 border-b-2 border-sky-950 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sky-950 rounded flex items-center justify-center text-white">
            <Snowflake size={24} />
          </div>
          <span className="text-xl font-black text-sky-950">RELATÓRIO DOM PEDRO REFRIGERAÇÃO</span>
        </div>
        <div className="text-right">
          <p className="text-xs text-sky-400 font-black">RELATÓRIO DE INTELIGÊNCIA</p>
          <p className="text-lg font-black text-sky-950">{DATE_RANGE}</p>
        </div>
      </div>

      <main className="relative z-10 pt-14 pb-6 px-4 md:px-6 max-w-8xl mx-auto space-y-4 print:pt-0">
        
        {/* SEÇÃO PERFORMANCE */}
        <div id="performance" className="relative overflow-hidden bg-white border border-white/80 rounded-[2.5rem] shadow-2xl print:shadow-none print:border-sky-100">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Lado Esquerdo: Hero Stats */}
            <div className="lg:col-span-8 p-8 md:p-12 flex flex-col justify-center relative group">
              {/* O desenho de fundo SVG foi removido daqui conforme solicitado */}

              <div className="flex flex-col md:flex-row items-center md:items-start gap-12 md:gap-24 relative z-10">
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                  <span className="text-8xl md:text-[10rem] font-black text-sky-950 tracking-tighter leading-none mb-2">251</span>
                  <div className="h-2 w-16 bg-sky-500 rounded-full mb-4"></div>
                  <span className="text-xs md:text-sm text-sky-500 font-black tracking-[0.4em]">MENSAGENS</span>
                </div>
                
                <div className="flex flex-col items-center md:items-start text-center md:text-left">
                  <span className="text-8xl md:text-[10rem] font-black text-sky-950 tracking-tighter leading-none mb-2">125K</span>
                  <div className="h-2 w-16 bg-sky-400 rounded-full mb-4"></div>
                  <span className="text-xs md:text-sm text-sky-500 font-black tracking-[0.4em]">VISUALIZAÇÕES</span>
                </div>
              </div>
            </div>

            {/* Lado Direito: Análise Estratégica */}
            <div className="lg:col-span-4 bg-[#051c2c] p-8 md:p-10 flex flex-col justify-between border-l border-white/10 relative overflow-hidden print:bg-sky-950 print:text-white">
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-sky-600/10 to-transparent pointer-events-none no-print"></div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-sky-400/10 rounded-2xl mb-8 border border-sky-400/20">
                  <Zap size={24} className="text-sky-400" />
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-white leading-[0.9] tracking-normal mb-10">
                  ANÁLISE ESTRATÉGICA
                </h3>
              </div>

              <div className="space-y-8 relative z-10">
                <div className="flex flex-col border-b border-white/5 pb-4">
                  <span className="text-[10px] md:text-xs text-sky-400/50 tracking-[0.3em] mb-2">CUSTO MENSAGEM</span>
                  <span className="text-3xl md:text-4xl font-black text-white tracking-tighter">R$ 8,25</span>
                </div>
                
                <div className="flex flex-col">
                  <span className="text-[10px] md:text-xs text-sky-400/50 tracking-[0.3em] mb-2">ALCANCE TOTAL</span>
                  <span className="text-3xl md:text-4xl font-black text-white tracking-tighter">35.074</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SUMMARY METRICS */}
        <div id="elite" className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {ADS_SUMMARY_METRICS.map((m, idx) => (
            <div key={idx} className="bg-white border border-white/80 p-5 rounded-2xl shadow-sm group print:border-sky-100">
              <span className="text-[10px] text-sky-400 font-black tracking-widest block mb-2 opacity-70 group-hover:opacity-100 group-hover:text-sky-600 transition-all">{m.label}</span>
              <span className="text-xl md:text-2xl font-black text-sky-950 tracking-tighter">{m.value}</span>
            </div>
          ))}
        </div>

        {/* CAMPAIGNS (CONSULTANTS) */}
        <div className="bg-white border border-sky-100 rounded-[2.5rem] p-6 md:p-10 print:mt-10">
          <div className="flex items-start space-x-4 mb-8">
            <div className="w-12 h-12 bg-sky-950 text-white rounded-2xl flex items-center justify-center shadow-xl mt-1">
              <BarChart3 size={24} />
            </div>
            <div className="flex flex-col">
              <h3 className="text-2xl md:text-3xl font-black text-sky-950 uppercase tracking-normal leading-none mb-1">
                RESULTADO POR CONSULTOR
              </h3>
              <p className="text-[10px] md:text-xs text-sky-500 font-black tracking-[0.1em] opacity-80">
                ESTÃO USANDO A MESMA CONFIGURAÇÃO E CRIATIVO
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {sortedCampaigns.map((campaign, i) => (
              <div key={i} className="group relative bg-white border border-sky-100 p-6 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 print:break-inside-avoid">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center text-sky-600 group-hover:bg-sky-950 group-hover:text-white transition-all">
                    <Users size={20} />
                  </div>
                  <div>
                    <span className="text-[10px] text-sky-300 block mb-1 uppercase">CONSULTOR</span>
                    <span className="text-xl md:text-2xl font-black text-sky-950 tracking-tight leading-none">{campaign.name}</span>
                  </div>
                </div>

                <div className="space-y-4">
                   <div className="flex justify-between items-end">
                      <span className="text-[11px] text-sky-400 font-black tracking-widest uppercase">MENSAGENS</span>
                      <span className="text-4xl font-black text-sky-950 leading-none tracking-tighter">{campaign.results}</span>
                   </div>
                   <div className="w-full bg-sky-50 h-2.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-sky-400 to-sky-600 h-full rounded-full" style={{width: `${(parseInt(campaign.results)/71)*100}%`}}></div>
                   </div>
                </div>

                <div className="mt-10 pt-6 border-t border-sky-50 flex justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-sky-300 font-black mb-1">CUSTO LEAD</span>
                    <span className="text-xl font-black text-sky-600 tracking-tighter">{campaign.cost}</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-[10px] text-sky-300 font-black mb-1 uppercase">VALOR TOTAL</span>
                    <span className="text-xl font-black text-sky-950 tracking-tighter">{campaign.spent}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="print:break-before-page"></div>

        {/* INSTAGRAM SECTION */}
        <div id="social-instagram" className="relative overflow-hidden rounded-[3rem] border border-pink-100 bg-white p-8 md:p-14">
          {/* Detalhes levemente rosa no fundo */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-pink-500/10 to-transparent blur-[120px] no-print"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-pink-400/5 to-transparent blur-[100px] no-print"></div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-6 mb-12">
              <div className="w-16 h-16 bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] p-[3px] rounded-2xl shadow-xl">
                <div className="w-full h-full bg-white rounded-[13px] flex items-center justify-center text-[#dc2743]">
                  <Instagram size={32} strokeWidth={2.5} />
                </div>
              </div>
              <h3 className="text-3xl md:text-5xl font-black tracking-normal text-slate-900 uppercase">
                MÉTRICAS DO INSTAGRAM
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {INSTAGRAM_METRICS.map((m, idx) => (
                <div key={idx} className="group bg-white/90 border border-pink-50 p-6 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 print:break-inside-avoid">
                  <div className="flex justify-between items-start mb-6">
                    <div className="text-slate-200 group-hover:text-pink-500 transition-colors">
                      {getMetricIcon(m.label || "")}
                    </div>
                  </div>
                  <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter block mb-2">
                    {m.value}
                  </span>
                  <span className="text-[11px] text-slate-400 font-black tracking-widest leading-tight block">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FACEBOOK SECTION */}
        <div id="social-facebook" className="relative overflow-hidden rounded-[3rem] border border-sky-200 bg-sky-50/70 p-8 md:p-14 mt-4 print:bg-white print:border-sky-100">
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-blue-500/5 to-transparent blur-[120px] no-print"></div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-6 mb-12">
              <div className="w-16 h-16 bg-[#1877F2] p-[3px] rounded-2xl shadow-xl">
                <div className="w-full h-full bg-white rounded-[13px] flex items-center justify-center text-[#1877F2]">
                  <Facebook size={32} strokeWidth={2.5} />
                </div>
              </div>
              <h3 className="text-3xl md:text-5xl font-black tracking-normal text-slate-900 uppercase">
                MÉTRICAS DO FACEBOOK
              </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {FACEBOOK_METRICS.map((m, idx) => (
                <div key={idx} className="group bg-white border border-white p-6 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 print:break-inside-avoid">
                  <div className="flex justify-between items-start mb-6">
                    <div className="text-slate-200 group-hover:text-blue-500 transition-colors">
                      {getMetricIcon(m.label || "")}
                    </div>
                  </div>
                  <span className="text-3xl md:text-4xl font-black text-slate-900 tracking-tighter block mb-2">
                    {m.value}
                  </span>
                  <span className="text-[11px] text-slate-400 font-black tracking-widest leading-tight block">
                    {m.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </main>

      <footer className="py-12 flex flex-col items-center no-print">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-sky-950 shadow-md opacity-30 hover:opacity-100 transition-opacity">
          <Snowflake size={24} />
        </div>
      </footer>

      <style>{`
        @keyframes spin-slow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #f4fbff; }
        ::-webkit-scrollbar-thumb { background: #bae6fd; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #0c4a6e; }

        @media print {
          .no-print { display: none !important; }
          .only-print { display: flex !important; }
          body { background: white !important; font-size: 12pt; }
          .min-h-screen { height: auto !important; min-height: 0 !important; }
          main { padding: 0 !important; margin: 0 !important; width: 100% !important; max-width: 100% !important; }
          .rounded-[2.5rem], .rounded-[3rem], .rounded-[2rem] { border-radius: 1rem !important; }
          .shadow-2xl, .shadow-xl, .shadow-md, .shadow-sm { box-shadow: none !important; border: 1px solid #e2e8f0 !important; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          @page { margin: 1.5cm; }
          h3, h1, h2 { color: #082f49 !important; }
        }
      `}</style>
    </div>
  );
};

export default App;