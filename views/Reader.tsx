
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Printer, Copy, Check, Search, List } from 'lucide-react';

const eBookContent = [
  {
    title: "Prefácio: A Verdade sobre os Cartórios",
    content: `Bem-vindo ao guia que os cartórios não querem que você leia. Meu nome é Fabrício Lima e atuei por 24 anos como escrevente. Durante esse tempo, vi milhares de pessoas pagando taxas abusivas por puro desconhecimento.

Este material não é apenas um texto; é uma ferramenta de defesa do cidadão. O sistema extrajudicial brasileiro é complexo, mas a lei é clara: a dignidade e a cidadania básica não podem ser mercadoria. Se você é pobre na forma da lei, o Estado deve garantir seu acesso aos registros públicos sem custos.`
  },
  {
    title: "Capítulo 1: Entendendo o Poder Delegado",
    content: `Muitos acreditam que o cartório é um órgão público como o INSS. Não é. É uma delegação do poder público a um particular (o Tabelião ou Oficial).

Pontos cruciais:
- Eles são fiscalizados pela Corregedoria do Tribunal de Justiça.
- Eles são obrigados por lei a afixar em local visível a tabela de custas e as hipóteses de gratuidade.
- O descumprimento de gratuidades legais gera sanções administrativas graves e até a perda da delegação.`
  },
  {
    title: "Capítulo 2: A Lei Federal 9.534/97",
    content: `Esta é a sua "pedra fundamental". Ela alterou a Lei 6.015/73 para garantir que o nascimento e o óbito sejam gratuitos para todos.

Mas o segredo está no Artigo 1º, que estende a gratuidade para os reconhecidamente pobres em diversos outros atos. A "pobreza" jurídica não significa miséria extrema, mas sim a impossibilidade de pagar as custas sem comprometer o sustento básico (alimentação, aluguel, luz).`
  },
  {
    title: "Capítulo 3: Gratuidades no Registro Civil",
    content: `O Registro Civil de Pessoas Naturais (RCPN) é o que mais lida com gratuidades.
- Casamento: A celebração e a certidão são gratuitas para quem declarar pobreza. O cartório não pode exigir "atestado de pobreza" emitido por prefeitura; a sua declaração assinada basta.
- Divórcio Extrajudicial: Se você teria direito à justiça gratuita no fórum, você tem direito à gratuidade na escritura de divórcio no cartório.`
  },
  {
    title: "Capítulo 4: Imóveis e Regularização",
    content: `A casa é o maior sonho do brasileiro. A Lei 13.465/2017 criou a REURB.
- REURB-S: Se o seu bairro está em processo de regularização social, o cartório NÃO PODE cobrar nada pelo primeiro registro da sua casa.
- Inventário Extrajudicial: Muitos herdeiros perdem o prazo por não terem dinheiro para as custas. Saiba que a gratuidade também se aplica aqui se o monte-mor (herança) for de baixo valor e os herdeiros forem hipossuficientes.`
  },
  {
    title: "Capítulo 5: O Guia de Sobrevivência no Balcão",
    content: `Como se comportar diante de um "não"?
1. Peça o embasamento legal da cobrança.
2. Apresente sua Declaração de Hipossuficiência (gere no nosso app!).
3. Se persistirem na cobrança, peça a "Nota de Devolução" ou a "Negativa de Gratuidade" por escrito.
4. Informe que irá levar o caso ao Juiz Corregedor da Comarca. Geralmente, o cartório recua ao ver que o cidadão conhece seus direitos.`
  },
  {
    title: "Capítulo 6: Bônus - Links e Fiscalização",
    content: `Você não está sozinho. O CNJ (Conselho Nacional de Justiça) possui o portal "Justiça Aberta" onde você pode denunciar abusos. Todo estado tem uma Corregedoria Geral de Justiça com canais de ouvidoria. Use-os sem medo. O cartório teme a fiscalização.`
  }
];

const ReaderView: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showIndex, setShowIndex] = useState(false);
  const [search, setSearch] = useState('');

  const handleCopy = () => {
    navigator.clipboard.writeText(eBookContent[currentPage].content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const filteredIndex = eBookContent.filter(c => 
    c.title.toLowerCase().includes(search.toLowerCase()) || 
    c.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fadeIn pb-24 max-w-4xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold legal-title text-indigo-950">Biblioteca do Cidadão</h2>
          <p className="text-slate-600 italic">"Segredos dos Cartórios" por Fabrício Lima</p>
        </div>
        <div className="flex gap-2 w-full md:w-auto no-print">
          <button 
            onClick={() => setShowIndex(!showIndex)}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-700 font-medium"
          >
            <List className="w-4 h-4" /> Índice
          </button>
          <button 
            onClick={handleCopy}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors text-slate-700 font-medium"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copiado' : 'Copiar'}
          </button>
          <button 
            onClick={() => window.print()}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2 bg-indigo-700 text-white rounded-lg hover:bg-indigo-800 transition-colors font-medium shadow-md shadow-indigo-100"
          >
            <Printer className="w-4 h-4" /> Imprimir
          </button>
        </div>
      </header>

      {/* Index Modal/Overlay */}
      {showIndex && (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl p-6 no-print animate-scaleUp">
          <div className="flex items-center gap-2 mb-4">
            <Search className="w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar no conteúdo..." 
              className="flex-1 bg-slate-50 border-none rounded-lg p-2 text-sm focus:ring-2 focus:ring-indigo-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            {filteredIndex.map((chapter, idx) => {
              const originalIdx = eBookContent.indexOf(chapter);
              return (
                <button 
                  key={idx}
                  onClick={() => { setCurrentPage(originalIdx); setShowIndex(false); }}
                  className={`text-left p-3 rounded-xl transition-all ${currentPage === originalIdx ? 'bg-indigo-50 text-indigo-700 font-bold' : 'hover:bg-slate-50'}`}
                >
                  <span className="text-[10px] text-slate-400 block mb-1">CAPÍTULO {originalIdx + 1}</span>
                  {chapter.title}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Book Container */}
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden">
        {/* eBook Meta Header */}
        <div className="bg-indigo-950 px-8 py-5 text-white flex justify-between items-center no-print">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 p-1.5 rounded-lg">
              <BookOpen className="w-5 h-5 text-indigo-950" />
            </div>
            <div>
              <h3 className="font-bold text-xs uppercase tracking-widest text-indigo-200">Volume I: Guia de Defesa</h3>
              <p className="text-sm font-medium">Página {currentPage + 1} de {eBookContent.length}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button 
              disabled={currentPage === 0}
              onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
              className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full disabled:opacity-30 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              disabled={currentPage === eBookContent.length - 1}
              onClick={() => setCurrentPage(p => Math.min(eBookContent.length - 1, p + 1))}
              className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full disabled:opacity-30 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Paper Texture and Content */}
        <div className="relative bg-white min-h-[600px] shadow-inner">
          {/* Visual Book Spine */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-200 to-transparent opacity-30 pointer-events-none" />
          
          <div className="p-10 md:p-16 space-y-8 print:p-0 relative">
            <div className="space-y-2">
              <span className="text-indigo-600 font-bold text-xs uppercase tracking-[0.3em]">Capítulo {currentPage + 1}</span>
              <h1 className="text-4xl font-bold legal-title text-indigo-950 leading-tight">
                {eBookContent[currentPage].title}
              </h1>
            </div>
            
            <div className="prose prose-indigo prose-lg max-w-none text-slate-800 leading-relaxed font-serif whitespace-pre-wrap first-letter:text-6xl first-letter:font-bold first-letter:text-indigo-900 first-letter:mr-3 first-letter:float-left first-letter:mt-1">
              {eBookContent[currentPage].content}
            </div>
          </div>
        </div>

        {/* Bottom Pagination */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between no-print px-10">
          <button 
            disabled={currentPage === 0}
            onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 disabled:opacity-30 flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" /> Anterior
          </button>
          
          <div className="flex gap-2">
            {eBookContent.map((_, idx) => (
              <div 
                key={idx} 
                onClick={() => setCurrentPage(idx)}
                className={`cursor-pointer w-2.5 h-2.5 rounded-full transition-all duration-300 ${idx === currentPage ? 'w-10 bg-indigo-600' : 'bg-slate-300 hover:bg-slate-400'}`}
              />
            ))}
          </div>

          <button 
            disabled={currentPage === eBookContent.length - 1}
            onClick={() => setCurrentPage(p => Math.min(eBookContent.length - 1, p + 1))}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-800 disabled:opacity-30 flex items-center gap-1"
          >
            Próximo <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReaderView;
