
import React from 'react';
import { ExternalLink, Shield, Landmark, Scale, Gavel, HelpCircle } from 'lucide-react';
import { LegalLink } from '../types';

const legalLinks: LegalLink[] = [
  {
    name: "Conselho Nacional de Justiça (CNJ)",
    url: "https://www.cnj.jus.br",
    description: "Órgão que fiscaliza e regulamenta o serviço extrajudicial no Brasil. Onde nascem as regras de gratuidade.",
    category: "Federal"
  },
  {
    name: "Portal Justiça Aberta",
    url: "https://www.cnj.jus.br/corregedoria/justica_aberta/",
    description: "Pesquise qualquer cartório pelo nome, cidade ou tipo de ato e veja quem é o responsável.",
    category: "Consulta"
  },
  {
    name: "e-Notariado",
    url: "https://www.e-notariado.org.br",
    description: "Portal para assinar escrituras e procurações de forma digital sem sair de casa.",
    category: "Notarial"
  },
  {
    name: "Defensoria Pública da União",
    url: "https://www.dpu.def.br",
    description: "Assistência jurídica gratuita em âmbito federal (questões de INSS, saúde federal, etc).",
    category: "Assistência"
  },
  {
    name: "ARPEN Brasil",
    url: "https://www.arpenbrasil.org.br",
    description: "Associação dos Registradores de Pessoas Naturais. Útil para certidões de nascimento/casamento.",
    category: "Registro Civil"
  },
  {
    name: "CENAD",
    url: "https://www.cenad.org.br",
    description: "Central Notarial de Autenticação Digital. Para conferir selos e atos digitais.",
    category: "Autenticidade"
  },
  {
    name: "ANOREG",
    url: "https://www.anoreg.org.br",
    description: "Associação Nacional dos Notários e Registradores. Traz notícias e legislações do setor.",
    category: "Corporativo"
  }
];

const LinksView: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="space-y-2">
        <h2 className="text-3xl font-bold legal-title text-indigo-950">Ecossistema Jurídico</h2>
        <p className="text-slate-600">Diretório de portais essenciais para fiscalização, certidões e apoio legal.</p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {legalLinks.map((link, idx) => (
          <a 
            key={idx}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-indigo-200 transition-all flex flex-col h-full"
          >
            <div className="flex-1 space-y-4">
              <div className="flex justify-between items-start">
                <span className="px-2.5 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold rounded-lg uppercase tracking-wider border border-slate-200">
                  {link.category}
                </span>
                <ExternalLink className="w-5 h-5 text-slate-200 group-hover:text-indigo-500 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-700 transition-colors">{link.name}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{link.description}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-50 text-indigo-600 font-bold text-xs flex items-center gap-2">
              Visitar Portal <ExternalLink className="w-3.5 h-3.5" />
            </div>
          </a>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-12">
        <div className="bg-indigo-950 p-8 rounded-3xl text-white space-y-6 shadow-2xl relative overflow-hidden">
          <Landmark className="absolute -right-10 -bottom-10 w-48 h-48 opacity-10" />
          <h3 className="text-2xl font-bold flex items-center gap-3 relative">
            <Shield className="w-8 h-8 text-yellow-400" />
            Canais de Denúncia
          </h3>
          <div className="space-y-4 relative">
            <div className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-yellow-400 text-indigo-950 flex items-center justify-center font-bold text-xs shrink-0 mt-1">1</div>
              <div>
                <h4 className="font-bold">Corregedoria Estadual</h4>
                <p className="text-sm text-indigo-200">Cada Tribunal de Justiça (TJ) tem sua corregedoria. Busque por "TJ + [Seu Estado] Corregedoria" no Google.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-6 h-6 rounded-full bg-yellow-400 text-indigo-950 flex items-center justify-center font-bold text-xs shrink-0 mt-1">2</div>
              <div>
                <h4 className="font-bold">Ouvidoria do CNJ</h4>
                <p className="text-sm text-indigo-200">Para casos que não foram resolvidos no estado ou envolvem conduta generalizada.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-indigo-100 space-y-6 shadow-sm">
          <h3 className="text-2xl font-bold flex items-center gap-3 text-indigo-950">
            <HelpCircle className="w-8 h-8 text-indigo-500" />
            Precisa de Advogado?
          </h3>
          <p className="text-slate-600 leading-relaxed">
            Muitas gratuidades cartoriais dependem de acompanhamento jurídico (como inventários e divórcios). Se você não pode pagar um advogado particular, procure:
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <div className="w-2 h-2 rounded-full bg-indigo-500" /> Defensoria Pública do Estado (DPE)
            </li>
            <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <div className="w-2 h-2 rounded-full bg-indigo-500" /> Núcleos de Prática Jurídica (NPJ) das Faculdades
            </li>
            <li className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <div className="w-2 h-2 rounded-full bg-indigo-500" /> Convênio OAB/Defensoria (Assistência Judiciária)
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LinksView;
