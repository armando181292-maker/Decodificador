
import React, { useState, useEffect } from 'react';
import { Key, Lock, ArrowRight, Copy, Check, Trash2 } from 'lucide-react';
import { Button } from './Button';

export const Converter: React.FC = () => {
  const [hexInput, setHexInput] = useState<string>('');
  const [decimalOutput, setDecimalOutput] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  
  // Real-time conversion
  useEffect(() => {
    if (!hexInput) {
      setDecimalOutput('');
      setError(null);
      return;
    }

    // Normalize input: remove whitespace, handle 0x prefix
    const cleanInput = hexInput.trim().replace(/^0x/i, '');

    // Validate Hex characters
    const hexRegex = /^[0-9A-Fa-f]+$/;
    if (!hexRegex.test(cleanInput)) {
      setError("Carácter inválido. Use solo 0-9 y A-F.");
      setDecimalOutput('---');
      return;
    }

    try {
      // Use BigInt for arbitrary precision conversion
      const val = BigInt('0x' + cleanInput);
      
      // Range check: 0x3E7 (999) to 0x2329 (9001)
      const min = BigInt(0x3E7);
      const max = BigInt(0x2329);

      if (val < min || val > max) {
        setError(" CLAVE Fuera de Rango valido ");
        setDecimalOutput('---');
        return;
      }
      
      setDecimalOutput(val.toString());
      setError(null);
    } catch (err) {
      setError("Error en el cálculo. Verifica el formato.");
      setDecimalOutput('---');
    }
  }, [hexInput]);

  const handleCopy = () => {
    if (decimalOutput && decimalOutput !== '---') {
      navigator.clipboard.writeText(decimalOutput);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const clearAll = () => {
    setHexInput('');
    setDecimalOutput('');
    setError(null);
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl shadow-black/50">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Key className="w-6 h-6 text-cyan-400" />
              Decodificador 
            </h2>
            <p className="text-slate-400 text-sm mt-1">Sistema de conversión de Clave a Contraseña</p>
          </div>
          <Button variant="ghost" onClick={clearAll} title="Limpiar todo">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>

        {/* Conversion Area */}
        <div className="grid gap-8 relative">
          
          {/* Input Section: CLAVE */}
          <div className="group">
            <label className="block text-xs font-mono text-cyan-500 mb-2 tracking-widest uppercase">
              Entrada: CLAVE
            </label>
            <div className="relative">
              <input
                type="text"
                value={hexInput}
                onChange={(e) => setHexInput(e.target.value)}
                placeholder="Ingrese Clave"
                className={`w-full bg-slate-950 text-white font-mono text-xl md:text-2xl px-4 py-4 rounded-xl border-2 transition-all duration-200 focus:outline-none ${error ? 'border-red-500/50 focus:border-red-500' : 'border-slate-800 focus:border-cyan-500/50 focus:shadow-[0_0_20px_rgba(6,182,212,0.1)]'}`}
                spellCheck={false}
              />
            </div>
            {error && (
              <p className="text-red-400 text-xs mt-2 ml-1 animate-pulse">
                {error}
              </p>
            )}
          </div>

          {/* Direction Indicator (Decorative) */}
          <div className="hidden md:flex absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 z-10 bg-slate-900 border border-slate-700 rounded-full p-2 text-slate-500">
            <ArrowRight className="w-5 h-5" />
          </div>

          {/* Output Section: CONTRASEÑA */}
          <div>
            <label className="block text-xs font-mono text-green-500 mb-2 tracking-widest uppercase flex items-center gap-2">
              <Lock className="w-3 h-3" />
              Resultado: CONTRASEÑA
            </label>
            <div className="relative group">
              <div className="w-full min-h-[80px] flex items-center bg-slate-950/80 text-green-400 font-mono text-xl md:text-2xl px-4 py-4 rounded-xl border-2 border-slate-800 group-hover:border-green-500/30 transition-colors break-all">
                {decimalOutput || <span className="text-slate-700 select-none">Esperando clave...</span>}
              </div>
              
              {/* Copy Button */}
              <button
                onClick={handleCopy}
                disabled={!decimalOutput || decimalOutput === '---'}
                className="absolute top-1/2 -translate-y-1/2 right-3 p-2 text-slate-500 hover:text-white hover:bg-slate-800 rounded-lg transition-all disabled:opacity-0"
                title="Copiar contraseña"
              >
                {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
              </button>
            </div>
          </div>

        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col md:flex-row gap-3 border-t border-slate-800 pt-6">
          <div className="hidden md:block flex-1" />
          
          <div className="text-xs text-slate-500 flex items-center justify-center md:justify-end gap-2">
             Desarrollado por <span className="font-semibold text-slate-400">Armando Rodriguez</span> <span className="font-semibold text-slate-400">Para Instrumentacion Mina</span>
          </div>
        </div>
      </div>
    </div>
  );
};
