
import React, { useState } from 'react';
import { Search, Baby, Heart, Skull, Home, FileCheck, Users, Info, Gavel, Accessibility, UserCheck } from 'lucide-react';

const gratuityData = [
  {
    title: "Registro de Nascimento e 1ª Certidão",
    icon: Baby,
    color: "text-blue-500",
    bg: "bg-blue-50",
    description: "Direito universal e incondicional. Ninguém paga para nascer juridicamente no Brasil.",
    law: "Lei Federal nº 9.534/97",
    details: ["Ato de registro gratuito", "Primeira via da certidão gratuita", "Inscrição automática do CPF", "Vale para registros tardios"]
  },
  {
    title: "Registro de Óbito e 1ª Certidão",
    icon: Skull,
    color: "text-slate-700",
    bg: "bg-slate-100",
    description: "Ato essencial para encerramento de personalidade jurídica e direitos sucessórios.",
    law: "Lei Federal nº 9.534/97",
    details: ["Registro e primeira via sem custos", "Fundamental para inventários", "Obrigatório para sepultamento"]
  },
  {
    title: "Casamento Civil (Habilitação e Registro)",
    icon: Heart,
    color: "text-rose-500",
    bg: "bg-rose-50",
    description: "Gratuidade mediante declaração de hipossuficiência econômica.",
    law: "Art. 1.512 do Código Civil",
    details: ["Habilitação gratuita", "Registro e 1ª certidão", "Conversão de união estável em casamento", "Celebração no cartório"]
  },
  {
    title: "Procurações Públicas Específicas",
    icon: Users,
    color: "text-indigo-500",
    bg: "bg-indigo-50",
    description: "Isenção para fins de benefícios sociais e assistência jurídica.",
    law: "Lei 9.265/96 | Lei 1.060/50",
    details: ["Fins previdenciários (INSS)", "Fins eleitorais", "Para assistidos pela Defensoria", "Representação para saque de FGTS/PIS (baixa renda)"]
  },
  {
    title: "Regularização Fundiária (Reurb-S)",
    icon: Home,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
    description: "O 'título de propriedade' para núcleos urbanos informais ocupados por população de baixa renda.",
    law: "Lei 13.465/2017",
    details: ["Primeiro registro do imóvel", "Abertura de matrícula", "Isenção de ITBI (conforme município)", "Emolumentos zero para o morador"]
  },
  {
    title: "Primeiro Registro (Casa Verde e Amarela)",
    icon: FileCheck,
    color: "text-amber-500",
    bg: "bg-amber-50",
    description: "Redução ou isenção para moradias populares vinculadas a programas habitacionais.",
    law: "Lei 14.620/2023",
    details: ["Registro da alienação fiduciária", "Averbações de construção", "Descontos de 50% a 100%"]
  },
  {
    title: "Direitos do Idoso e PCD",
    icon: Accessibility,
    color: "text-purple-500",
    bg: "bg-purple-50",
    description: "Prioridade e isenções específicas em certidões para defesa de direitos.",
    law: "Estatuto do Idoso | Lei 13.146/15",
    details: ["Prioridade no atendimento", "Certidões para fins de BPC/LOAS", "Gratuidade em processos judiciais assistidos"]
  },
  {
    title: "Reconhecimento de Paternidade",
    icon: UserCheck,
    color: "text-cyan-500",
    bg: "bg-cyan-50",
    description: "Incentivo à dignidade e identificação familiar.",
    law: "Provimento 16/CNJ",
    details: ["Ato de reconhecimento gratuito", "Averbação no registro original", "Emissão de nova certidão atualizada"]
  },
  {
    title: "Retificação de Registro Civil",
    icon: Gavel,
    color: "text-orange-500",
    bg: "bg-orange-50",
    description: "Correção de erros óbvios ou mudança de prenome/gênero (hipossuficientes).",
    law: "Lei 6.015/73 | Prov. 73 CNJ",
    details: ["Erros de grafia evidentes", "Alteração de prenome e gênero", "Averbações de divórcio (com justiça gratuita)"]
  }
];

const GratuitiesView: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = gratuityData.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn">
      <header className="space-y-2">
        <h2 className="text-3xl font-bold legal-title text-indigo-950">Catálogo de Gratuidades</h2>
        <p className="text-slate-600">Priorizando o acesso à cidadania através do conhecimento das isenções legais.</p>
      </header>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input 
          type="text" 
          placeholder="Pesquise por ato, lei ou palavra-chave..."
          className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col group hover:shadow-lg transition-all">
            <div className={`p-4 ${item.bg} flex items-center justify-between`}>
              <item.icon className={`w-6 h-6 ${item.color}`} />
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 bg-white/50 px-2 py-0.5 rounded border border-slate-200">{item.law}</span>
            </div>
            <div className="p-5 flex-1 space-y-3">
              <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-700 transition-colors leading-tight">{item.title}</h3>
              <p className="text-sm text-slate-600 leading-snug">{item.description}</p>
              <div className="pt-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-2">Inclui gratuitamente:</p>
                <ul className="space-y-1.5">
                  {item.details.map((detail, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-2 text-xs text-slate-700">
                      <div className="w-1 h-1 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 text-white p-6 rounded-2xl shadow-xl flex flex-col md:flex-row gap-6 items-center">
        <div className="bg-indigo-700/50 p-4 rounded-full border border-indigo-500/30">
          <Info className="w-8 h-8 text-yellow-400" />
        </div>
        <div className="flex-1 space-y-1 text-center md:text-left">
          <h4 className="font-bold text-lg">Dica de Especialista</h4>
          <p className="text-sm text-indigo-100 leading-relaxed">
            Muitos cartórios tentam cobrar pela "busca" ou "conferência" mesmo em atos gratuitos. Lembre-se: <strong>A gratuidade do ato principal abrange todos os sub-atos necessários para sua conclusão.</strong> Não aceite cobranças fracionadas.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GratuitiesView;
