import React, { useState } from 'react';
import Joyride, { Step, CallBackProps, STATUS, TooltipRenderProps } from 'react-joyride';
import { 
  Search, Plus, Download, FileText, RefreshCw, Trash2, ChevronDown, ChevronUp,
  LogOut, Sun, TrendingUp, AlertCircle, CheckCircle2, ArrowRightLeft, HelpCircle,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const MOCK_COMPANY = {
  id: '101',
  name: '101 COMERCIO DE FERRAGENS E FERRAMENTAS LTDA',
  cnpj: '39.424.050/0001-31',
  period: 'Jan/2026',
  pgdas: {
    rpa: 176965.20,
    valorProd: 178361.33,
    pisCofinsRate: 1.41,
    icmsRate: 3.10,
    pisCofinsPaid: 2503.91,
    icmsPaid: 5490.22,
  },
  xmlNotes: {
    totalRevenue: 178361.33,
    icmsExemptRevenue: 31000.00, 
    pisCofinsExemptRevenue: 52000.00,
  }
};

// Custom Athena Logo SVG Component
const AthenaLogo = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FDE047" />
        <stop offset="40%" stopColor="#EAB308" />
        <stop offset="100%" stopColor="#854D0E" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <g filter="url(#glow)">
      {/* Owl Head Top & Ears */}
      <path d="M30 50 Q65 20 100 45 Q135 20 170 50 Q140 65 100 55 Q60 65 30 50 Z" fill="url(#gold)" />
      {/* Owl Face Base */}
      <path d="M40 55 Q100 75 160 55 Q150 110 100 120 Q50 110 40 55 Z" fill="url(#gold)" />
      
      {/* Eyes */}
      <path d="M65 70 Q80 60 90 75 Q75 85 65 70 Z" fill="#121212" />
      <path d="M135 70 Q120 60 110 75 Q125 85 135 70 Z" fill="#121212" />
      <circle cx="80" cy="72" r="4" fill="url(#gold)" />
      <circle cx="120" cy="72" r="4" fill="url(#gold)" />
      
      {/* Beak */}
      <path d="M95 85 L105 85 L100 105 Z" fill="#121212" />
      
      {/* Left Wing */}
      <path d="M30 90 Q10 140 40 180 Q60 190 80 180 Q60 140 60 100 Z" fill="url(#gold)" />
      
      {/* Magnifying Glass */}
      <circle cx="45" cy="115" r="22" stroke="url(#gold)" strokeWidth="8" fill="#121212" />
      <line x1="45" y1="137" x2="45" y2="165" stroke="url(#gold)" strokeWidth="10" strokeLinecap="round" />
      
      {/* Right Shield */}
      <path d="M110 100 L170 100 L170 145 Q170 180 140 195 Q110 180 110 145 Z" fill="url(#gold)" />
      <path d="M118 108 L162 108 L162 143 Q162 170 140 182 Q118 170 118 143 Z" fill="#121212" />
      
      {/* Document / Chart inside Shield */}
      <path d="M125 115 L155 115 L155 120 L125 120 Z" fill="url(#gold)" />
      <path d="M125 125 L145 125 L145 130 L125 130 Z" fill="url(#gold)" />
      <rect x="125" y="135" width="8" height="35" fill="url(#gold)" />
      <rect x="136" y="145" width="8" height="25" fill="url(#gold)" />
      <rect x="147" y="155" width="8" height="15" fill="url(#gold)" />
    </g>
  </svg>
);

// Custom Tooltip Component for Joyride to make it look premium
const CustomTooltip = ({
  index,
  step,
  backProps,
  primaryProps,
  skipProps,
  tooltipProps,
  isLastStep,
  size,
}: TooltipRenderProps) => {
  return (
    <div 
      {...tooltipProps} 
      className="bg-[#121212] border border-zinc-800 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.8)] w-[400px] overflow-hidden font-sans"
    >
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AthenaLogo className="w-6 h-6 drop-shadow-[0_0_5px_rgba(234,179,8,0.5)]" />
            <h3 className="text-lg font-bold text-white">{step.title}</h3>
          </div>
          <span className="text-[10px] font-bold text-yellow-500 bg-yellow-500/10 border border-yellow-500/20 px-2 py-1 rounded-full">
            {index + 1} / {size}
          </span>
        </div>
        <p className="text-sm text-zinc-400 leading-relaxed">
          {step.content}
        </p>
      </div>
      <div className="bg-[#0d0d0d] px-6 py-4 border-t border-zinc-800 flex items-center justify-between">
        {!isLastStep ? (
          <button 
            {...skipProps} 
            className="text-[10px] font-bold text-zinc-500 hover:text-zinc-300 transition-colors uppercase tracking-wider"
          >
            Pular Tour
          </button>
        ) : <div />}
        
        <div className="flex items-center gap-3">
          {index > 0 && (
            <button 
              {...backProps} 
              className="text-sm font-bold text-zinc-400 hover:text-white transition-colors px-3 py-2"
            >
              Anterior
            </button>
          )}
          <button 
            {...primaryProps} 
            className="px-5 py-2 bg-yellow-500 hover:bg-yellow-400 text-black text-sm font-bold rounded-lg transition-colors shadow-[0_0_15px_rgba(234,179,8,0.3)]"
          >
            {isLastStep ? 'Finalizar' : 'Próximo'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [isExpanded, setIsExpanded] = useState(true);
  const [runTour, setRunTour] = useState(false);

  const icmsRecovery = (MOCK_COMPANY.xmlNotes.icmsExemptRevenue * MOCK_COMPANY.pgdas.icmsRate) / 100;
  const pisCofinsRecovery = (MOCK_COMPANY.xmlNotes.pisCofinsExemptRevenue * MOCK_COMPANY.pgdas.pisCofinsRate) / 100;
  const totalRecovery = icmsRecovery + pisCofinsRecovery;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const tourSteps: Step[] = [
    {
      target: 'body',
      title: 'Bem-vindo ao Athena',
      content: 'Vamos fazer um tour rápido para você entender como analisar e recuperar impostos de forma inteligente e automatizada.',
      placement: 'center',
      disableBeacon: true,
    },
    {
      target: '.tour-summary',
      title: 'Resumo de Operações',
      content: 'Aqui você acompanha o panorama geral das suas operações, como o valor total a restituir e os créditos de ICMS e PIS/COFINS já identificados.',
      placement: 'bottom',
    },
    {
      target: '.tour-actions',
      title: 'Ações e Pesquisa',
      content: 'Nesta área você pode pesquisar empresas cadastradas ou importar novas empresas junto com seus respectivos arquivos do PGDAS e XMLs.',
      placement: 'bottom',
    },
    {
      target: '.tour-company-row',
      title: 'Lista de Empresas',
      content: 'Cada linha representa uma empresa e um período. Clique na setinha para expandir e ver a análise detalhada do cruzamento de dados.',
      placement: 'bottom',
    },
    {
      target: '.tour-pgdas',
      title: 'Dados do PGDAS',
      content: 'Neste bloco superior, mostramos os dados importados do PGDAS. Focamos exclusivamente nas receitas de comércio/produtos, ignorando serviços.',
      placement: 'bottom',
    },
    {
      target: '.tour-xml',
      title: 'Cruzamento com XMLs',
      content: 'No bloco inferior, cruzamos os dados do PGDAS com as Notas Fiscais (XMLs). Aqui o sistema identifica automaticamente as receitas que possuíam benefício (isentas ou monofásicas) mas que acabaram sendo tributadas.',
      placement: 'top',
    },
    {
      target: '.tour-recovery',
      title: 'Cálculo de Recuperação',
      content: 'Por fim, calculamos o valor exato que pode ser recuperado, aplicando a alíquota paga no PGDAS sobre a receita com benefício identificada nos XMLs. Tudo automático!',
      placement: 'top',
    }
  ];

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status } = data;
    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED];
    if (finishedStatuses.includes(status)) {
      setRunTour(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-300 font-sans">
      <Joyride
        steps={tourSteps}
        run={runTour}
        continuous
        showProgress
        showSkipButton
        tooltipComponent={CustomTooltip}
        callback={handleJoyrideCallback}
        styles={{
          options: {
            arrowColor: '#121212',
            overlayColor: 'rgba(0, 0, 0, 0.75)',
            zIndex: 1000,
          }
        }}
      />

      {/* Sidebar / Top Nav */}
      <nav className="border-b border-zinc-800 bg-[#0d0d0d] px-6 py-3 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <AthenaLogo className="w-10 h-10 drop-shadow-[0_0_8px_rgba(234,179,8,0.3)]" />
            <span className="font-bold text-lg tracking-tight text-white">ATHENA <span className="text-zinc-500 font-normal">RECUPERA</span></span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#" className="text-yellow-500 border-b-2 border-yellow-500 pb-1">PAINEL PRINCIPAL</a>
            <a href="#" className="hover:text-white transition-colors">EMPRESAS</a>
            <a href="#" className="hover:text-white transition-colors">RELATÓRIOS</a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setRunTour(true)}
            className="flex items-center gap-2 px-3 py-1.5 bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20 rounded-full transition-colors text-sm font-bold border border-yellow-500/20"
          >
            <HelpCircle className="w-4 h-4" />
            Tour Guiado
          </button>
          <button className="p-2 hover:bg-zinc-800 rounded-full transition-colors">
            <Sun className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-zinc-800">
            <div className="w-8 h-8 bg-zinc-800 rounded-full flex items-center justify-center text-xs font-bold text-yellow-500">AT</div>
            <span className="text-sm font-medium text-white">athena</span>
            <LogOut className="w-4 h-4 text-zinc-500 cursor-pointer hover:text-white" />
          </div>
        </div>
      </nav>

      <main className="max-w-[1600px] mx-auto p-8 space-y-8">
        <header>
          <p className="text-[10px] font-bold text-yellow-500 uppercase tracking-[0.2em] mb-1">Painel Principal</p>
          <h1 className="text-3xl font-bold text-white">Bem-vindo, athena</h1>
        </header>

        <section className="tour-summary grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <SummaryCard title="VALOR A RESTITUIR" value={formatCurrency(133909.40)} color="text-emerald-500" />
          <SummaryCard title="VALOR RESTITUÍDO" value={formatCurrency(0)} />
          <SummaryCard title="CRÉDITO SOLICITADO" value={formatCurrency(0)} />
          <SummaryCard title="CREDITO PIS/COFINS A SOLICITAR" value={formatCurrency(56522.45)} color="text-yellow-500" />
          <SummaryCard title="CREDITO ICMS A COMPENSAR" value={formatCurrency(77386.95)} color="text-emerald-500" />
          <SummaryCard title="AGUARDANDO PAGAMENTO" value="0" />
          <SummaryCard title="EMPRESAS RETIFICADAS" value="0" />
          <SummaryCard title="TOTAL DE EMPRESAS" value="2" color="text-yellow-500" />
        </section>

        <div className="bg-[#121212] border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
          <div className="tour-actions p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input type="text" placeholder="Pesquisar empresa..." className="w-full bg-[#1a1a1a] border border-zinc-800 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-yellow-500 transition-colors" />
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-black text-sm font-bold rounded-lg hover:bg-yellow-400 transition-colors">
                <Plus className="w-4 h-4" /> Nova Empresa
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[10px] text-zinc-500 uppercase tracking-wider border-b border-zinc-800">
                  <th className="px-6 py-4 font-semibold">Empresa</th>
                  <th className="px-6 py-4 font-semibold">CNPJ</th>
                  <th className="px-6 py-4 font-semibold">Declaração</th>
                  <th className="px-6 py-4 font-semibold">Valor PIS/COFINS</th>
                  <th className="px-6 py-4 font-semibold">Valor ICMS</th>
                  <th className="px-6 py-4 font-semibold">Total a Recuperar</th>
                  <th className="px-6 py-4 font-semibold text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                <tr className="tour-company-row border-b border-zinc-800/50 hover:bg-zinc-800/20 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <button onClick={() => setIsExpanded(!isExpanded)} className="p-1 hover:bg-zinc-700 rounded transition-colors">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                      <span className="font-bold text-white text-sm">{MOCK_COMPANY.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm">{MOCK_COMPANY.cnpj}</td>
                  <td className="px-6 py-5">
                    <span className="px-2 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold rounded border border-emerald-500/20 flex items-center gap-1 w-fit">
                      <CheckCircle2 className="w-3 h-3" /> ENVIADA
                    </span>
                  </td>
                  <td className="px-6 py-5 text-sm">R$ 52.132,34</td>
                  <td className="px-6 py-5 text-sm">R$ 69.931,25</td>
                  <td className="px-6 py-5"><span className="text-emerald-500 font-bold text-sm">R$ 122.063,59</span></td>
                  <td className="px-6 py-5">
                    <div className="flex items-center justify-end gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                      <ActionIcon icon={<RefreshCw />} />
                      <ActionIcon icon={<FileText />} />
                      <ActionIcon icon={<Download />} />
                      <ActionIcon icon={<TrendingUp />} />
                      <ActionIcon icon={<Trash2 />} className="text-red-500 hover:bg-red-500/10" />
                    </div>
                  </td>
                </tr>

                <AnimatePresence>
                  {isExpanded && (
                    <tr>
                      <td colSpan={7} className="p-0 bg-[#0d0d0d]">
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <div className="p-8 space-y-8">
                            <div className="flex items-center gap-2 mb-4">
                              <TrendingUp className="w-4 h-4 text-yellow-500" />
                              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Visão Detalhada - {MOCK_COMPANY.period}</h3>
                            </div>

                            <div className="tour-pgdas space-y-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                                  <h4 className="text-sm font-bold text-white">Bloco Superior: Informações PGDAS (Importado)</h4>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded text-[10px] text-blue-400 font-bold">
                                  <AlertCircle className="w-3 h-3" /> FOCO EXCLUSIVO EM COMÉRCIO / PRODUTOS (SEM SERVIÇOS)
                                </div>
                              </div>
                              <div className="grid grid-cols-7 gap-px bg-zinc-800 border border-zinc-800 rounded-lg overflow-hidden">
                                <DataHeader label="Mês" />
                                <DataHeader label="RPA" />
                                <DataHeader label="Total Produtos (PGDAS)" />
                                <DataHeader label="Valor PIS/COF" />
                                <DataHeader label="% PIS/COF" />
                                <DataHeader label="Valor ICMS" />
                                <DataHeader label="% ICMS" />
                                <DataCell value={MOCK_COMPANY.period} />
                                <DataCell value={formatCurrency(MOCK_COMPANY.pgdas.rpa)} className="text-zinc-400" />
                                <DataCell value={formatCurrency(MOCK_COMPANY.pgdas.valorProd)} className="text-blue-400 font-black ring-1 ring-blue-500/30 bg-blue-500/5" />
                                <DataCell value={formatCurrency(MOCK_COMPANY.pgdas.pisCofinsPaid)} />
                                <DataCell value={`${MOCK_COMPANY.pgdas.pisCofinsRate}%`} />
                                <DataCell value={formatCurrency(MOCK_COMPANY.pgdas.icmsPaid)} />
                                <DataCell value={`${MOCK_COMPANY.pgdas.icmsRate}%`} />
                              </div>
                              <p className="text-[10px] text-zinc-500 italic">* As informações acima foram extraídas diretamente do PGDAS-D importado.</p>
                            </div>

                            <div className="flex justify-center py-2">
                              <div className="flex items-center gap-3 px-4 py-2 bg-zinc-800/50 rounded-full border border-zinc-700">
                                <ArrowRightLeft className="w-4 h-4 text-yellow-500" />
                                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Conferência de Receita: PGDAS vs XML</span>
                              </div>
                            </div>

                            <div className="tour-xml space-y-4">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                                  <h4 className="text-sm font-bold text-white">Bloco Inferior: Informações das Notas (XMLs)</h4>
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded text-[10px] text-purple-400 font-bold">
                                  <AlertCircle className="w-3 h-3" /> FOCO EXCLUSIVO EM COMÉRCIO / PRODUTOS (SEM SERVIÇOS)
                                </div>
                              </div>
                              <div className="grid grid-cols-3 gap-px bg-zinc-800 border border-zinc-800 rounded-lg overflow-hidden">
                                <DataHeader label="Total Produtos (XML)" />
                                <DataHeader label="Receita com Benefício Identificado (ICMS Isento/ST)" />
                                <DataHeader label="Receita com Benefício Identificado (PIS/COFINS Monofásico)" />
                                <DataCell value={formatCurrency(MOCK_COMPANY.xmlNotes.totalRevenue)} className="text-blue-400 font-black ring-1 ring-blue-500/30 bg-blue-500/5" />
                                <div className="bg-[#0d0d0d] px-4 py-3 text-center border-t border-zinc-800 flex flex-col items-center justify-center gap-1">
                                  <span className="text-emerald-500 font-bold text-sm">{formatCurrency(MOCK_COMPANY.xmlNotes.icmsExemptRevenue)}</span>
                                  <span className="text-[9px] text-emerald-500/60 font-bold uppercase tracking-tighter">Isento de Pagamento</span>
                                </div>
                                <div className="bg-[#0d0d0d] px-4 py-3 text-center border-t border-zinc-800 flex flex-col items-center justify-center gap-1">
                                  <span className="text-yellow-500 font-bold text-sm">{formatCurrency(MOCK_COMPANY.xmlNotes.pisCofinsExemptRevenue)}</span>
                                  <span className="text-[9px] text-yellow-500/60 font-bold uppercase tracking-tighter">Não Tributado / Monofásico</span>
                                </div>
                              </div>
                              <div className="bg-zinc-900/50 p-3 rounded-lg border border-zinc-800/50">
                                <p className="text-[10px] text-zinc-400 leading-relaxed">
                                  <span className="text-yellow-500 font-bold">Nota:</span> As colunas de benefício acima representam o montante exato de produtos onde o sistema identificou que <span className="text-white">não havia obrigatoriedade de pagamento de imposto</span>, permitindo a recuperação dos valores pagos indevidamente no PGDAS.
                                </p>
                              </div>
                            </div>

                            <div className="tour-recovery pt-6 border-t border-zinc-800">
                              <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-6">
                                <div className="flex items-center justify-between mb-6">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center text-black">
                                      <TrendingUp className="w-6 h-6" />
                                    </div>
                                    <div>
                                      <h4 className="text-lg font-bold text-white">Representatividade de Possíveis Recuperações</h4>
                                      <p className="text-xs text-zinc-500">Cálculo baseado nas receitas identificadas que não deveriam ter pago imposto</p>
                                    </div>
                                  </div>
                                  <div className="text-right">
                                    <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Total Estimado</p>
                                    <p className="text-2xl font-black text-emerald-500">{formatCurrency(totalRecovery)}</p>
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div className="bg-[#1a1a1a] p-5 rounded-lg border border-zinc-800 space-y-3">
                                    <div className="flex justify-between items-start">
                                      <span className="text-xs font-bold text-zinc-400 uppercase">Recuperação ICMS</span>
                                      <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded border border-emerald-500/20">IDENTIFICADO</span>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                      <span className="text-2xl font-bold text-white">{formatCurrency(icmsRecovery)}</span>
                                      <span className="text-xs text-zinc-500">({MOCK_COMPANY.pgdas.icmsRate}% de {formatCurrency(MOCK_COMPANY.xmlNotes.icmsExemptRevenue)})</span>
                                    </div>
                                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                                      Receita de <span className="text-zinc-300 font-medium">{formatCurrency(MOCK_COMPANY.xmlNotes.icmsExemptRevenue)}</span> identificada com isenção ou substituição tributária de ICMS, porém o imposto foi pago no PGDAS.
                                    </p>
                                  </div>

                                  <div className="bg-[#1a1a1a] p-5 rounded-lg border border-zinc-800 space-y-3">
                                    <div className="flex justify-between items-start">
                                      <span className="text-xs font-bold text-zinc-400 uppercase">Recuperação PIS/COFINS</span>
                                      <span className="text-[10px] bg-yellow-500/10 text-yellow-500 px-2 py-0.5 rounded border border-yellow-500/20">IDENTIFICADO</span>
                                    </div>
                                    <div className="flex items-baseline gap-2">
                                      <span className="text-2xl font-bold text-white">{formatCurrency(pisCofinsRecovery)}</span>
                                      <span className="text-xs text-zinc-500">({MOCK_COMPANY.pgdas.pisCofinsRate}% de {formatCurrency(MOCK_COMPANY.xmlNotes.pisCofinsExemptRevenue)})</span>
                                    </div>
                                    <p className="text-[11px] text-zinc-500 leading-relaxed">
                                      Receita de <span className="text-zinc-300 font-medium">{formatCurrency(MOCK_COMPANY.xmlNotes.pisCofinsExemptRevenue)}</span> identificada como Monofásica, onde o imposto foi pago indevidamente no PGDAS.
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

function SummaryCard({ title, value, color = "text-white" }: { title: string, value: string, color?: string }) {
  return (
    <div className="bg-[#121212] border border-zinc-800 p-6 rounded-xl hover:border-zinc-700 transition-all group">
      <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3 group-hover:text-zinc-400 transition-colors">{title}</p>
      <p className={`text-xl font-bold ${color} tracking-tight`}>{value}</p>
    </div>
  );
}

function ActionIcon({ icon, className = "" }: { icon: React.ReactNode, className?: string }) {
  return (
    <button className={`p-2 hover:bg-zinc-700 rounded-lg transition-all ${className}`}>
      {React.cloneElement(icon as React.ReactElement, { className: "w-4 h-4" })}
    </button>
  );
}

function DataHeader({ label }: { label: string }) {
  return (
    <div className="bg-[#1a1a1a] px-4 py-2 text-[10px] font-bold text-zinc-500 uppercase tracking-wider text-center">
      {label}
    </div>
  );
}

function DataCell({ value, className = "" }: { value: string, className?: string }) {
  return (
    <div className={`bg-[#0d0d0d] px-4 py-3 text-sm text-center border-t border-zinc-800 ${className}`}>
      {value}
    </div>
  );
}
