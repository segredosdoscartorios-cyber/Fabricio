
import React from 'react';
import { View } from '../types';
import { ShieldCheck, Info, FileEdit, QrCode, BookOpen, AlertTriangle, Scale, CheckCircle } from 'lucide-react';

interface HomeProps {
  setView: (view: View) => void;
}

const HomeView: React.FC<HomeProps> = ({ setView }) => {
  return (
    <div className="space-y-12 animate-fadeIn pb-20">
      <section className="text-center space-y-6 pt-6 md:pt-12">
        <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-indigo-200">
          <Scale className="w-4 h-4" /> Especialista Extrajudicial
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold legal-title text-indigo-950 leading-tight">
          O Guia Definitivo da <br/><span className="text-indigo-600 underline decoration-yellow-400 underline-offset-8 decoration-4">Gratuidade Cartorial</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Baseado em 24 anos de experiência no balcão e no eBook <strong>"Segredos dos Cartórios"</strong>. Transformamos a lei em ferramenta prática para você.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <button 
            onClick={() => setView(View.Gratuities)}
            className="px-10 py-4 bg-indigo-700 hover:bg-indigo-800 text-white font-bold rounded-2xl shadow-2xl shadow-indigo-200 transition-all transform hover:-translate-y-1 flex items-center gap-3"
          >
            <ShieldCheck className="w-6 h-6" />
            Descobrir Meus Direitos
          </button>
          <button 
            onClick={() => setView(View.Forms)}
            className="px-10 py-4 bg-white border-2 border-indigo-100 hover:border-indigo-300 hover:bg-slate-50 text-indigo-700 font-bold rounded-2xl shadow-sm transition-all transform hover:-translate-y-1 flex items-center gap-3"
          >
            <FileEdit className="w-6 h-6" />
            Gerar Documentos
          </button>
        </div>
      </section>

      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {[
          { icon: Info, color: "text-indigo-500", title: "Embasamento Jurídico", desc: "Leis 9.534/97, 6.015/73 e provimentos CNJ atualizados para 2024.", border: "border-indigo-100" },
          { icon: QrCode, color: "text-emerald-500", title: "Verificador de Selos", desc: "Valide a autenticidade de documentos cartorários escaneando o QR Code oficial.", border: "border-emerald-100" },
          { icon: CheckCircle, color: "text-amber-500", title: "Documentos Prontos", desc: "Gere declarações de pobreza e requerimentos de isenção em PDF para imprimir.", border: "border-amber-100" },
        ].map((item, i) => (
          <div key={i} className={`bg-white p-8 rounded-3xl shadow-sm border ${item.border} hover:shadow-xl transition-all group`}>
            <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <item.icon className={`w-8 h-8 ${item.color}`} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
            <p className="text-slate-600 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-black text-white p-10 md:p-14 rounded-[3rem] shadow-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-400/5 rounded-full blur-3xl -ml-20 -mb-20"></div>
        
        <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="bg-indigo-800/50 p-6 rounded-3xl border border-indigo-700/50 backdrop-blur-sm">
            <AlertTriangle className="w-16 h-16 text-yellow-400 animate-pulse" />
          </div>
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold legal-title">O Cartório Negou a Gratuidade?</h2>
            <div className="space-y-4">
              <p className="text-indigo-100 text-lg leading-relaxed">
                Não aceite um "não" verbal. Pela lei, o oficial deve fornecer uma <strong>Nota de Devolução</strong> fundamentada por escrito.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["Peça a negativa por escrito", "Use o requerimento deste app", "Acione o Juiz Corregedor", "Denuncie na Ouvidoria do CNJ"].map(step => (
                  <li key={step} className="flex items-center gap-2 text-indigo-200">
                    <CheckCircle className="w-5 h-5 text-yellow-400 shrink-0" />
                    <span className="text-sm font-medium">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-4">
              <button 
                onClick={() => setView(View.Reader)}
                className="bg-yellow-400 hover:bg-yellow-500 text-indigo-950 font-black px-8 py-4 rounded-2xl transition-all shadow-lg hover:shadow-yellow-400/20 active:scale-95 flex items-center gap-2"
              >
                <BookOpen className="w-5 h-5" /> Ler o Guia de Combate
              </button>
            </div>
          </div>
        </div>
      </div>

      <footer className="text-center pt-10 border-t border-slate-200 opacity-60">
        <p className="text-sm">Desenvolvido com expertise em Direito Notarial e Sucessório.</p>
      </footer>
    </div>
  );
};

export default HomeView;
