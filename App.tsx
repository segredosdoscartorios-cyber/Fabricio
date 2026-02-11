
import React, { useState } from 'react';
import { 
  Home as HomeIcon, 
  Search, 
  FileText, 
  QrCode, 
  BookOpen, 
  ExternalLink,
  Scale,
  Menu,
  X
} from 'lucide-react';
import { View } from './types';
import HomeView from './views/Home';
import GratuitiesView from './views/Gratuities';
import FormsView from './views/Forms';
import ScannerView from './views/Scanner';
import ReaderView from './views/Reader';
import LinksView from './views/Links';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Home);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'Início', icon: HomeIcon, view: View.Home },
    { name: 'Guia de Gratuidades', icon: Search, view: View.Gratuities },
    { name: 'Gerador de Documentos', icon: FileText, view: View.Forms },
    { name: 'Validar Selo (QR)', icon: QrCode, view: View.Scanner },
    { name: 'Ler eBook', icon: BookOpen, view: View.Reader },
    { name: 'Órgãos da Justiça', icon: ExternalLink, view: View.Links },
  ];

  const renderView = () => {
    switch (currentView) {
      case View.Home: return <HomeView setView={setCurrentView} />;
      case View.Gratuities: return <GratuitiesView />;
      case View.Forms: return <FormsView />;
      case View.Scanner: return <ScannerView />;
      case View.Reader: return <ReaderView />;
      case View.Links: return <LinksView />;
      default: return <HomeView setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden bg-indigo-900 text-white p-4 flex justify-between items-center sticky top-0 z-50 shadow-md no-print">
        <div className="flex items-center gap-2">
          <Scale className="w-6 h-6 text-yellow-400" />
          <span className="font-bold tracking-tight">CARTÓRIO LEGAL</span>
        </div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <nav className={`
        no-print fixed inset-y-0 left-0 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:relative md:translate-x-0 transition duration-200 ease-in-out z-40
        w-64 bg-indigo-950 text-indigo-100 flex flex-col shadow-xl
      `}>
        <div className="p-6 hidden md:flex items-center gap-3 border-b border-indigo-900">
          <Scale className="w-8 h-8 text-yellow-400" />
          <span className="font-bold text-xl tracking-tight legal-title">Justiça Extrajudicial</span>
        </div>
        
        <div className="flex-1 overflow-y-auto py-4">
          {navigation.map((item) => (
            <button
              key={item.view}
              onClick={() => {
                setCurrentView(item.view);
                setIsMenuOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-6 py-4 transition-colors
                ${currentView === item.view 
                  ? 'bg-indigo-800 text-white border-r-4 border-yellow-400 shadow-inner' 
                  : 'hover:bg-indigo-900/50 hover:text-white'}
              `}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </button>
          ))}
        </div>

        <div className="p-6 text-xs text-indigo-400 border-t border-indigo-900">
          <p>© 2026 Guia de Gratuidade Cartorial</p>
          <p className="mt-1">Inspirado na obra de Fabrício Lima</p>
        </div>
      </nav>

      {/* Overlay for mobile menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 bg-slate-50 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-4 md:p-8">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
