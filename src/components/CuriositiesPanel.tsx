import { useState } from 'react';
import { ArrowRight, Sparkles, BookOpen } from 'lucide-react';
import { Animal } from '../types';
import { sfx } from '../utils/audio';

interface CuriositiesPanelProps {
  animals: Animal[];
  onContinue: () => void;
  title: string;
  subtitle: string;
}

export function CuriositiesPanel({ animals, onContinue, title, subtitle }: CuriositiesPanelProps) {
  const [activeTab, setActiveTab] = useState(0);

  const activeAnimal = animals[activeTab] || animals[0];

  const handleTabClick = (index: number) => {
    setActiveTab(index);
    sfx.playClick();
  };

  const handleClose = () => {
    sfx.playLevelUp();
    onContinue();
  };

  return (
    <div className="w-full bg-white/45 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/60 overflow-hidden max-w-3xl mx-auto" id="curiosities-card">
      
      {/* Banner / Header */}
      <div className="bg-emerald-500/15 border-b border-white/30 px-6 py-5 text-slate-800 relative backdrop-blur-md">
        <div className="absolute top-2 right-4 text-4xl animate-bounce-slow">✨</div>
        <div className="absolute bottom-2 left-4 text-3xl">🔬</div>
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-white/60 border border-white/45 rounded-xl shadow-3xs backdrop-blur-xs">
            <BookOpen className="w-6 h-6 text-emerald-600 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-black tracking-tight font-sans text-emerald-900">{title}</h2>
            <p className="text-xs text-slate-600/90 font-bold">{subtitle}</p>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="p-6 flex flex-col md:flex-row gap-6">
        
        {/* Left Side: Animal Selection Tabs */}
        <div className="w-full md:w-[35%] flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-y-auto max-h-[280px] pb-2 md:pb-0 scrollbar-thin">
          {animals.map((anim, idx) => {
            const isSelected = idx === activeTab;
            return (
              <button
                key={anim.id}
                onClick={() => handleTabClick(idx)}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all text-left flex-shrink-0 md:flex-shrink cursor-pointer md:w-full ${
                  isSelected
                    ? 'bg-white border-emerald-400 text-emerald-950 shadow-md translate-x-1'
                    : 'bg-white/15 border-white/20 hover:border-white/40 hover:bg-white/25 text-slate-600'
                }`}
                id={`curiosity-tab-${anim.id}`}
              >
                <span className="text-2xl filter drop-shadow-3xs">{anim.emoji}</span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold leading-none truncate">{anim.name}</p>
                  <span className={`text-[9px] font-black ${
                    anim.className === 'Mamífero' ? 'text-amber-60%;' : 'text-emerald-600'
                  }`}>
                    {anim.className}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Educational Details & Trivia Content */}
        <div className="flex-1 bg-white/40 border border-white/50 backdrop-blur-sm rounded-2xl p-5 flex flex-col justify-between" id="curiosity-content-panel">
          {activeAnimal && (
            <div className="space-y-4 animate-fade-in">
              {/* Header Box */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-black text-slate-800 flex items-center gap-1.5 leading-snug">
                    <span className="text-2xl filter drop-shadow-3xs">{activeAnimal.emoji}</span>
                    {activeAnimal.name}
                  </h3>
                  <p className="text-[10px] font-mono font-semibold text-slate-400 italic">
                    Nome Científico: {activeAnimal.scientificName}
                  </p>
                </div>
                <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider ${
                  activeAnimal.className === 'Mamífero'
                    ? 'bg-amber-100/80 text-amber-900 border border-amber-300'
                    : 'bg-green-100/80 text-emerald-900 border border-green-300'
                }`}>
                  🐾 {activeAnimal.className}
                </span>
              </div>

              {/* General Description */}
              <p className="text-xs text-slate-600 font-semibold leading-relaxed font-sans bg-white/75 p-3 rounded-xl border border-white/80 shadow-3xs">
                {activeAnimal.description}
              </p>

              {/* Bio Details Bento */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/70 backdrop-blur-xs p-2.5 rounded-xl border border-white/80 flex items-center gap-2 shadow-3xs">
                  <span className="text-lg">🍽️</span>
                  <div>
                    <span className="block text-[8px] uppercase tracking-wider font-extrabold text-slate-400">Alimentação (Dieta)</span>
                    <span className="text-[10px] font-black text-amber-900 line-clamp-1">{activeAnimal.diet}</span>
                  </div>
                </div>
                <div className="bg-white/70 backdrop-blur-xs p-2.5 rounded-xl border border-white/80 flex items-center gap-2 shadow-3xs">
                  <span className="text-lg">📐</span>
                  <div>
                    <span className="block text-[8px] uppercase tracking-wider font-extrabold text-slate-400">Tamanho Médio</span>
                    <span className="text-[10px] font-black text-emerald-900 line-clamp-1">{activeAnimal.averageSize}</span>
                  </div>
                </div>
              </div>

              {/* Main Curiosity Callout */}
              <div className="bg-yellow-150/15 backdrop-blur-xs border-l-4 border-yellow-450 p-3.5 rounded-r-xl rounded-l-xs space-y-1">
                <h4 className="text-xs font-black text-amber-955 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500 animate-spin-slow" />
                  VOCÊ SABIA? (Curiosidade Científica)
                </h4>
                <p className="text-xs text-slate-700 leading-normal font-semibold">
                  {activeAnimal.curiosity}
                </p>
              </div>

              {/* Little Extra Trivia */}
              <div className="bg-emerald-100/15 p-2.5 rounded-xl flex items-center gap-2 border border-emerald-300/20">
                <span className="text-sm">💡</span>
                <p className="text-[10px] font-bold text-emerald-900 italic">
                  <strong>Extra de Observador:</strong> {activeAnimal.funFactExtra}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Button Banner Footer */}
      <div className="bg-white/20 px-6 py-4 border-t border-white/30 flex items-center justify-between backdrop-blur-xs">
        <p className="text-[11px] text-slate-500 font-extrabold">
          📖 Lê todas as curiosidades para ser o melhor biologo de todos!
        </p>
        <button
          onClick={handleClose}
          className="bg-emerald-555 hover:bg-emerald-600 text-white font-extrabold py-2.5 px-4 border border-white/35 rounded-xl text-xs flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer shadow-md shadow-emerald-100 uppercase tracking-wider font-sans"
          id="btn-close-curiosities"
        >
          <span>Ir para a próxima Fase</span>
          <ArrowRight className="w-4 h-4 animate-bounce-horizontal" />
        </button>
      </div>
    </div>
  );
}
