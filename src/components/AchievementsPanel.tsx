import { Trophy, Award, Lock, Sparkles, CheckCircle2, Bookmark } from 'lucide-react';
import { Achievement, Stamp } from '../types';

interface AchievementsPanelProps {
  achievements: Achievement[];
  stamps: Stamp[];
  currentXp: number;
}

export function AchievementsPanel({ achievements, stamps, currentXp }: AchievementsPanelProps) {
  return (
    <div className="bg-white/40 backdrop-blur-md rounded-3xl border border-white/50 shadow-xl overflow-hidden p-6 space-y-6" id="rewards-panel">
      
      {/* Title Header */}
      <div className="flex items-center gap-3 border-b border-white/30 pb-4">
        <div className="p-2.5 bg-yellow-150/85 rounded-2xl text-amber-900 border border-white/40 shadow-3xs backdrop-blur-xs">
          <Award className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h2 className="text-xl font-black text-slate-800 tracking-tight font-sans">
            Álbum de Recompensas do Cientista
          </h2>
          <p className="text-xs text-slate-500 font-semibold">Seu progresso, conquistas e medalhas ganhas nesta expedição!</p>
        </div>
      </div>

      {/* STAMPS SECTION (Selos Temáticos) */}
      <div className="space-y-3">
        <h3 className="text-sm font-black text-amber-905 flex items-center gap-1 uppercase tracking-wider font-sans">
          <Bookmark className="w-4 h-4 text-amber-500" />
          Selos Temáticos De Expedição
        </h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="stamps-grid">
          {stamps.map((stamp) => {
            const isUnlocked = currentXp >= stamp.pointsRequired;
            
            return (
              <div
                key={stamp.id}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all relative overflow-hidden ${
                  isUnlocked
                    ? `bg-white/60 border-amber-300 shadow-md transform hover:scale-103`
                    : 'bg-white/10 border-white/20 opacity-60'
                }`}
                id={`stamp-card-${stamp.id}`}
              >
                {/* Stamp Circle Pin */}
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center border-4 shadow-inner relative transition-transform ${
                    isUnlocked 
                      ? `${stamp.color} border-amber-300 rotate-6` 
                      : 'bg-white/35 border-white/20 text-slate-400'
                  }`}
                >
                  {isUnlocked ? (
                    <span className="text-2xl filter drop-shadow-sm select-none">
                      {stamp.iconName === 'TreePine' && '🌳'}
                      {stamp.iconName === 'Droplet' && '💧'}
                      {stamp.iconName === 'Heart' && '🦁'}
                      {stamp.iconName === 'Sparkles' && '🎖️'}
                    </span>
                  ) : (
                    <Lock className="w-5 h-5 text-gray-400" />
                  )}

                  {/* Serigraphed lines look for retro stamps */}
                  <div className="absolute inset-1 rounded-full border border-dashed border-white/50 pointer-events-none" />
                </div>

                {/* Stamp Details */}
                <h4 className={`text-xs font-black text-center mt-3 ${
                  isUnlocked ? 'text-slate-800' : 'text-gray-400'
                }`}>
                  {stamp.title}
                </h4>
                <p className="text-[9px] text-slate-500 font-medium text-center mt-1 leading-snug w-full truncate" title={stamp.description}>
                  {stamp.description}
                </p>

                {/* Points bar */}
                <div className="w-full mt-3 bg-white/40 border border-white/30 rounded-full h-1.5 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      isUnlocked ? 'bg-amber-400' : 'bg-slate-300'
                    }`}
                    style={{ width: `${Math.min(100, (currentXp / stamp.pointsRequired) * 100)}%` }}
                  />
                </div>
                <span className="text-[8px] font-mono font-black text-slate-400 mt-1 block">
                  {currentXp >= stamp.pointsRequired ? 'Conquistado!' : `${currentXp}/${stamp.pointsRequired} XP`}
                </span>

                {/* Shine effect for unlocked stamps */}
                {isUnlocked && (
                  <div className="absolute top-1 right-1">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-spin-slow" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ACHIEVEMENTS LIST (Painel de Conquistas) */}
      <div className="space-y-3 pt-2">
        <h3 className="text-sm font-black text-emerald-900 flex items-center gap-1 uppercase tracking-wider font-sans">
          <Trophy className="w-4 h-4 text-emerald-600" />
          Conquistas do Aluno
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3" id="achievements-grid">
          {achievements.map((ach) => {
            return (
              <div
                key={ach.id}
                className={`flex gap-3 p-3.5 rounded-2xl border transition-all ${
                  ach.unlocked
                    ? 'bg-emerald-500/15 border-emerald-300/40 shadow-3xs'
                    : 'bg-white/20 border-white/30'
                }`}
                id={`achievement-row-${ach.id}`}
              >
                {/* Icon Box */}
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                  ach.unlocked 
                    ? 'bg-emerald-555 text-white border-white/35 shadow-3xs' 
                    : 'bg-white/40 text-slate-450 border-white/45'
                }`}>
                  <span className="text-xl animate-bounce-slow">
                    {ach.iconName === 'Compass' && '🧭'}
                    {ach.iconName === 'Lion' && '🦁'}
                    {ach.iconName === 'Frog' && '🐸'}
                    {ach.iconName === 'Zap' && '⚡'}
                    {ach.iconName === 'Award' && '🏆'}
                    {ach.iconName === 'FileText' && '🔬'}
                  </span>
                </div>

                {/* Info Text */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className={`text-xs font-black truncate ${
                      ach.unlocked ? 'text-emerald-950' : 'text-slate-850'
                    }`}>
                      {ach.title}
                    </h4>
                    {ach.unlocked ? (
                      <span className="flex items-center gap-0.5 text-[10px] text-emerald-700 bg-emerald-100/80 px-1.5 py-0.2 rounded-full border border-emerald-200/20 font-black">
                        <CheckCircle2 className="w-3 h-3 text-emerald-555" /> Ganho!
                      </span>
                    ) : (
                      <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider">
                        Trancado
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-500 font-semibold mt-0.5 leading-snug">{ach.description}</p>
                  
                  {/* Progress bar */}
                  <div className="mt-2.5 flex items-center gap-2">
                    <div className="flex-1 bg-white/35 border border-white/30 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          ach.unlocked ? 'bg-emerald-500' : 'bg-slate-350'
                        }`}
                        style={{ width: `${(ach.progress / ach.maxProgress) * 105}%` }}
                      />
                    </div>
                    <span className="text-[9px] font-black font-mono text-slate-400 min-w-[28px] text-right">
                      {ach.progress}/{ach.maxProgress}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
