
import React, { useState } from 'react';
import { Printer, FileText, User, MapPin, Briefcase, Info, Copy, Check, ChevronDown } from 'lucide-react';
import { FormState } from '../types';

const actTypes = [
  "Escritura de Inventário e Partilha",
  "Escritura de Divórcio Consensual",
  "Registro de Casamento",
  "Procuração Pública para INSS",
  "Procuração para Assistência Judiciária",
  "Segunda Via de Certidão de Nascimento",
  "Segunda Via de Certidão de Casamento",
  "Segunda Via de Certidão de Óbito",
  "Petição de Retificação Administrativa",
  "Registro de Primeiro Imóvel (REURB)"
];

const FormsView: React.FC = () => {
  const [activeForm, setActiveForm] = useState<'poverty' | 'request'>('poverty');
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    rg: '',
    cpf: '',
    address: '',
    profession: '',
    maritalStatus: '',
    city: '',
    date: new Date().toLocaleDateString('pt-BR'),
    actType: actTypes[0],
    income: ''
  });
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = () => {
    const text = document.getElementById('document-content')?.innerText || '';
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <header className="space-y-2 no-print">
        <h2 className="text-3xl font-bold legal-title text-indigo-950">Oficina de Requerimentos</h2>
        <p className="text-slate-600">Gere documentos com linguagem jurídica profissional para garantir seus direitos.</p>
      </header>

      <div className="flex gap-2 no-print bg-slate-100 p-1.5 rounded-xl">
        <button 
          onClick={() => setActiveForm('poverty')}
          className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${activeForm === 'poverty' ? 'bg-white text-indigo-950 shadow-sm' : 'text-slate-500 hover:text-indigo-700'}`}
        >
          <FileText className="w-4 h-4" /> Declaração de Hipossuficiência
        </button>
        <button 
          onClick={() => setActiveForm('request')}
          className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${activeForm === 'request' ? 'bg-white text-indigo-950 shadow-sm' : 'text-slate-500 hover:text-indigo-700'}`}
        >
          <FileText className="w-4 h-4" /> Requerimento de Isenção
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Form Inputs */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6 no-print">
          <section className="space-y-4">
            <h3 className="text-sm font-bold flex items-center gap-2 text-indigo-600 uppercase tracking-widest">
              <User className="w-4 h-4" /> Identificação
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Nome Completo</label>
                <input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" placeholder="Ex: Maria Souza Santos" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Profissão</label>
                  <input type="text" name="profession" value={formData.profession} onChange={handleInputChange} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" placeholder="Ex: Autônoma" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Estado Civil</label>
                  <input type="text" name="maritalStatus" value={formData.maritalStatus} onChange={handleInputChange} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" placeholder="Ex: Solteira" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Documento RG</label>
                  <input type="text" name="rg" value={formData.rg} onChange={handleInputChange} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" placeholder="00.000.000-0" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">CPF</label>
                  <input type="text" name="cpf" value={formData.cpf} onChange={handleInputChange} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" placeholder="000.000.000-00" />
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-sm font-bold flex items-center gap-2 text-indigo-600 uppercase tracking-widest">
              <MapPin className="w-4 h-4" /> Localidade
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Endereço de Residência</label>
                <input type="text" name="address" value={formData.address} onChange={handleInputChange} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" placeholder="Rua, Número, Bairro" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Cidade / UF</label>
                  <input type="text" name="city" value={formData.city} onChange={handleInputChange} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" placeholder="Ex: Rio de Janeiro/RJ" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Data do Documento</label>
                  <input type="text" name="date" value={formData.date} onChange={handleInputChange} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" />
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-sm font-bold flex items-center gap-2 text-indigo-600 uppercase tracking-widest">
              <Briefcase className="w-4 h-4" /> Detalhes do Ato
            </h3>
            <div className="space-y-3">
              {activeForm === 'request' && (
                <div className="relative">
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Ato Objeto da Isenção</label>
                  <select 
                    name="actType" 
                    value={formData.actType} 
                    onChange={handleInputChange} 
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none pr-10"
                  >
                    {actTypes.map(act => <option key={act} value={act}>{act}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-[34px] w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              )}
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Renda Estimada (para reforço)</label>
                <input type="text" name="income" value={formData.income} onChange={handleInputChange} className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm" placeholder="Ex: R$ 1.412,00" />
              </div>
            </div>
          </section>
        </div>

        {/* Document Preview */}
        <div className="bg-white p-8 md:p-12 rounded-xl shadow-2xl border border-slate-200 min-h-[700px] flex flex-col relative print:shadow-none print:border-none print:p-0">
          <div className="absolute top-6 right-6 no-print flex gap-2">
            <button 
              onClick={handleCopy} 
              title="Copiar texto"
              className="p-2.5 bg-slate-100 hover:bg-indigo-100 hover:text-indigo-700 rounded-lg text-slate-600 transition-all flex items-center gap-2 text-xs font-bold"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copiado' : 'Copiar'}
            </button>
            <button 
              onClick={handlePrint} 
              title="Imprimir documento"
              className="p-2.5 bg-indigo-700 hover:bg-indigo-800 rounded-lg text-white transition-all flex items-center gap-2 text-xs font-bold"
            >
              <Printer className="w-4 h-4" /> Imprimir
            </button>
          </div>

          <div id="document-content" className="flex-1 text-slate-900 space-y-8 text-sm md:text-base leading-relaxed text-justify font-serif">
            <div className="text-center space-y-2 border-b-2 border-slate-900 pb-6 uppercase font-bold">
              <h1 className="text-lg">
                {activeForm === 'poverty' ? 'Declaração de Hipossuficiência Econômica' : 'Requerimento Administrativo de Isenção de Emolumentos'}
              </h1>
              <p className="text-[10px] tracking-[0.2em] font-sans">Extrajudicial - Brasil</p>
            </div>

            {activeForm === 'poverty' ? (
              <div className="space-y-6">
                <p>
                  Eu, <strong>{formData.fullName || '__________________________________________________'}</strong>, 
                  brasileiro(a), <strong>{formData.maritalStatus || '__________________'}</strong>, 
                  <strong> {formData.profession || '__________________'}</strong>, portador(a) da cédula de identidade RG nº 
                  <strong> {formData.rg || '__________________'}</strong> e devidamente inscrito(a) no CPF/MF sob o nº 
                  <strong> {formData.cpf || '__________________'}</strong>, residente e domiciliado(a) no endereço 
                  <strong> {formData.address || '____________________________________________________'}</strong>, 
                  na cidade de <strong>{formData.city || '__________________'}</strong>, 
                  DECLARO para os devidos fins de direito, especialmente para os efeitos da Lei nº 1.060/50, Lei nº 7.115/83 e Art. 5º, inciso LXXIV da Constituição Federal, que:
                </p>
                <p>
                  Encontro-me em situação de <strong>HIPOSSUFICIÊNCIA ECONÔMICA</strong>, não possuindo condições financeiras de arcar com o pagamento de custas, taxas, emolumentos e demais despesas cartorárias sem prejuízo do sustento próprio e de minha família.
                </p>
                <p>
                  Declaro ainda estar ciente das sanções penais previstas no Artigo 299 do Código Penal Brasileiro (Falsidade Ideológica) em caso de omissão ou inserção de dados falsos na presente declaração.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <p className="font-bold">AO(À) ILUSTRÍSSIMO(A) SENHOR(A) TABELIÃO(Ã) OU OFICIAL DE REGISTRO DO CARTÓRIO COMPETENTE:</p>
                <p>
                  <strong>{formData.fullName || '__________________________________________________'}</strong>, 
                  já devidamente qualificado(a) em seus documentos pessoais, vem respeitosamente à presença de Vossa Senhoria, com fulcro na <strong>Lei Federal nº 9.534/97</strong>, no <strong>Art. 1.512 do Código Civil</strong> e/ou legislação estadual pertinente, REQUERER:
                </p>
                <p className="font-bold bg-slate-50 p-2 border-l-4 border-indigo-700">
                  A ISENÇÃO TOTAL DO PAGAMENTO DE EMOLUMENTOS E TAXAS PARA A LAVRATURA DO ATO DE: {formData.actType.toUpperCase()}.
                </p>
                <p>
                  O presente pedido se justifica pela condição de pobreza do requerente, conforme declaração anexa, sendo o acesso aos registros públicos um direito fundamental para o exercício pleno da cidadania, conforme assegurado pela Carta Magna de 1988.
                </p>
                <p>
                  Nestes termos, pede e aguarda deferimento.
                </p>
              </div>
            )}

            <div className="pt-24 space-y-16">
              <div className="text-right">
                <p>{formData.city || '_________________'}, {formData.date}</p>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-80 border-t border-slate-900" />
                <p className="font-bold text-center uppercase tracking-wide">
                  {formData.fullName || '(Assinatura do Requerente)'}
                </p>
                <p className="text-[10px] text-slate-500 font-sans">(Assinar conforme documento de identidade)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl flex gap-4 no-print shadow-sm">
        <div className="bg-amber-100 p-2 rounded-lg h-fit">
          <Info className="w-5 h-5 text-amber-700 shrink-0" />
        </div>
        <div className="space-y-2">
          <h4 className="font-bold text-amber-900">Orientações de Impressão e Uso</h4>
          <ul className="text-sm text-amber-800 space-y-2 list-disc pl-4">
            <li>Imprima <strong>duas vias</strong>: uma para o cartório e outra para você guardar como comprovante de entrega (peça o "recebido").</li>
            <li>Se for assinar no cartório, leve seu <strong>documento original com foto</strong>.</li>
            <li>A declaração de hipossuficiência tem <strong>presunção de veracidade</strong>. O cartório só pode negar se tiver provas concretas de que você não é pobre (ex: carros de luxo em seu nome).</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default FormsView;
