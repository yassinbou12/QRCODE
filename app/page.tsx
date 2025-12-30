"use client";

import { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download, QrCode, Sparkles } from "lucide-react";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [qrValue, setQrValue] = useState("");
  const [error, setError] = useState("");
  const qrRef = useRef<HTMLDivElement>(null);

  const handleGenerate = () => {
    const trimmedValue = inputValue.trim();
    
    if (!trimmedValue) {
      setError("Veuillez saisir du texte ou une URL");
      return;
    }

    setError("");
    setQrValue(trimmedValue);
  };

  const handleDownload = () => {
    if (!qrRef.current) return;

    const canvas = qrRef.current.querySelector("canvas");
    if (!canvas) return;

    canvas.toBlob((blob) => {
      if (!blob) return;
      
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `qr-code-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleGenerate();
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4 shadow-lg">
              <QrCode className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-3">
              Générateur de QR Code
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Créez des codes QR instantanément pour vos textes et URLs
            </p>
          </div>

          {/* Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-200 dark:border-slate-700">
            {/* Input Section */}
            <div className="mb-6">
              <label htmlFor="qr-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Texte ou URL
              </label>
              <div className="relative">
                <input
                  id="qr-input"
                  type="text"
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    setError("");
                  }}
                  onKeyPress={handleKeyPress}
                  placeholder="Entrez votre texte ou URL ici..."
                  className="w-full px-4 py-3 pr-12 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                />
                <Sparkles className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
              {error && (
                <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
              )}
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              Générer le QR Code
            </button>

            {/* QR Code Display */}
            {qrValue && (
              <div className="mt-8 pt-8 border-t border-gray-200 dark:border-slate-700">
                <div className="flex flex-col items-center">
                  <div 
                    ref={qrRef}
                    className="p-8 rounded-xl shadow-2xl border-4 border-gray-800 flex items-center justify-center"
                    style={{ 
                      backgroundColor: '#ffffff',
                      minWidth: '350px',
                      minHeight: '350px'
                    }}
                  >
                    <QRCodeCanvas
                      value={qrValue}
                      size={300}
                      level="H"
                      includeMargin={true}
                      fgColor="#000000"
                      bgColor="#ffffff"
                      imageSettings={{
                        src: '',
                        height: 0,
                        width: 0,
                        excavate: false,
                      }}
                    />
                  </div>
                  
                  <button
                    onClick={handleDownload}
                    className="mt-6 inline-flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 font-medium py-2.5 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
                  >
                    <Download className="w-5 h-5" />
                    Télécharger (PNG)
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <p className="text-center mt-8 text-sm text-gray-500 dark:text-gray-400">
            Créé avec Next.js 14 et TypeScript
          </p>
        </div>
      </div>
    </main>
  );
}

