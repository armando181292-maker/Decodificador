import React from 'react';
import { Converter } from './components/Converter';
import { Terminal } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 flex flex-col relative overflow-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* Ambient Background Effects */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-cyan-900/10 to-transparent pointer-events-none" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Navbar / Header */}
      <header className="relative z-10 border-b border-slate-800/60 bg-slate-900/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-lg tracking-tight text-white">
              Hex<span className="text-cyan-400">Solver</span>
            </h1>
          </div>
          <a 
            href="#" 
            className="text-xs font-medium text-slate-500 hover:text-cyan-400 transition-colors"
          >
            Docs
          </a>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center p-4 relative z-10">
        <div className="w-full max-w-4xl mb-12 text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Decodificador de <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Claves</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            Decodifica <span className="text-cyan-300 font-mono">CLAVES</span> en <span className="text-green-400 font-mono">CONTRASEÑAS</span> 
          </p>
        </div>

        <Converter />
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center text-slate-600 text-sm">
        <p>© {new Date().getFullYear()} HexSolver System. All logic executes locally via BigInt.</p>
      </footer>
    </div>
  );
};

export default App;
