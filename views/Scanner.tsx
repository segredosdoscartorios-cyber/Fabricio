
import React, { useState, useRef, useEffect } from 'react';
import { Camera, ShieldCheck, AlertCircle, RefreshCw, ExternalLink } from 'lucide-react';

const ScannerView: React.FC = () => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsScanning(true);
        setHasPermission(true);
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setHasPermission(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      setIsScanning(false);
    }
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const simulateScan = () => {
    // In a real environment, we would use a library like jsQR or similar to parse frames
    // Here we simulate the result to demonstrate UI flow
    setTimeout(() => {
      setScanResult("https://selo.tj.sp.gov.br/conferir?codigo=12345ABCDE");
      stopCamera();
    }, 3000);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <header className="space-y-2">
        <h2 className="text-3xl font-bold legal-title text-indigo-950">Validador de Selos</h2>
        <p className="text-slate-600">Confira a autenticidade dos atos cartorários através do QR Code impresso nos selos de segurança.</p>
      </header>

      <div className="max-w-md mx-auto space-y-6">
        {!isScanning && !scanResult && (
          <div className="bg-white p-8 rounded-3xl border-2 border-dashed border-indigo-200 text-center space-y-6">
            <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
              <Camera className="w-10 h-10 text-indigo-500" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Iniciar Leitor</h3>
              <p className="text-slate-500">Posicione o QR Code do selo cartorário dentro da moldura que aparecerá.</p>
            </div>
            <button 
              onClick={() => { startCamera(); simulateScan(); }}
              className="w-full py-4 bg-indigo-700 hover:bg-indigo-800 text-white font-bold rounded-2xl shadow-lg transition-all"
            >
              Ativar Câmera
            </button>
          </div>
        )}

        {isScanning && (
          <div className="relative bg-black rounded-3xl overflow-hidden shadow-2xl aspect-square border-4 border-indigo-950">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 border-4 border-yellow-400 rounded-2xl animate-pulse relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-yellow-400 animate-scanLine" />
              </div>
            </div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
              <button 
                onClick={stopCamera}
                className="bg-white/20 backdrop-blur-md text-white px-6 py-2 rounded-full font-bold border border-white/30"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {scanResult && (
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-emerald-100 space-y-6 animate-scaleUp">
            <div className="flex items-center gap-4">
              <div className="bg-emerald-100 p-3 rounded-full">
                <ShieldCheck className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Selo Identificado</h3>
                <p className="text-emerald-600 font-medium">Link de validação pronto</p>
              </div>
            </div>
            
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 break-all text-sm font-mono text-slate-600">
              {scanResult}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => { setScanResult(null); startCamera(); simulateScan(); }}
                className="flex items-center justify-center gap-2 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all"
              >
                <RefreshCw className="w-4 h-4" /> Novo Scan
              </button>
              <a 
                href={scanResult} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3 bg-indigo-700 hover:bg-indigo-800 text-white font-bold rounded-xl shadow-lg transition-all"
              >
                Verificar <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        <div className="bg-indigo-950 text-indigo-100 p-6 rounded-2xl space-y-3 shadow-inner">
          <div className="flex items-center gap-2 text-yellow-400 font-bold">
            <AlertCircle className="w-5 h-5" />
            <span>Importante</span>
          </div>
          <p className="text-sm leading-relaxed opacity-90">
            A validação deve ser feita <strong>exclusivamente</strong> nos sites oficiais dos Tribunais de Justiça estaduais. Verifique sempre se o domínio do link é um endereço governamental (.jus.br ou .gov.br).
          </p>
        </div>
      </div>
    </div>
  );
};

export default ScannerView;
