import { Trophy, School, Timer } from 'lucide-react';
import { LeaderboardEntry } from '../types';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  currentScore: number;
  studentName: string;
  studentAvatar: string;
  studentSchool: string;
  totalTimeMs: number;
}

function formatTime(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSec / 60);
  const seconds = totalSec % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

export function Leaderboard({
  entries,
  currentScore,
  studentName,
  studentAvatar,
  studentSchool,
  totalTimeMs
}: LeaderboardProps) {
  const rawLeaderboard: LeaderboardEntry[] = entries.map(e => ({ ...e, isCurrentUser: false }));
  
  const userEntry: LeaderboardEntry = {
    rank: 99,
    name: studentName || 'Você',
    avatar: studentAvatar || '🐸',
    school: studentSchool || 'Minha Escola',
    score: currentScore,
    timeSpent: formatTime(totalTimeMs),
    isCurrentUser: true
  };

  const combined = [...rawLeaderboard, userEntry];
  combined.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.timeSpent.localeCompare(b.timeSpent);
  });

  const rankedLeaderboard = combined.map((entry, index) => ({
    ...entry,
    rank: index + 1
  }));

  const displayRows = rankedLeaderboard.slice(0, 10);

  return (
    <div className="bg-white/40 backdrop-blur-md rounded-3xl border border-white/50 shadow-xl overflow-hidden flex flex-col h-full" id="leaderboard-card">
      {/* Title */}
      <div className="bg-white/30 p-4 border-b border-white/30 flex items-center justify-between backdrop-blur-xs">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-yellow-100/90 rounded-lg text-yellow-650 border border-white/40 shadow-3xs">
            <Trophy className="w-5 h-5 animate-bounce" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 text-sm font-sans tracking-tight">Ranking Global Intercolegial</h3>
            <p className="text-[10px] text-slate-500 font-semibold">Biólogos mirins ativos no 5º ano</p>
          </div>
        </div>
        <div className="px-2.5 py-1 bg-emerald-550 border border-white/35 text-white rounded-full text-xs font-black font-mono">
          {rankedLeaderboard.find(e => e.isCurrentUser)?.rank || 10}º lugar
        </div>
      </div>

      {/* List Container */}
      <div className="flex-1 overflow-y-auto divide-y divide-white/20 max-h-[360px]" id="leaderboard-rows">
        {displayRows.map((entry) => {
          const bgClass = entry.isCurrentUser 
            ? 'bg-amber-100/50 border-l-4 border-amber-400 backdrop-blur-xs' 
            : 'hover:bg-white/20';
          
          return (
            <div
              key={entry.rank + '-' + entry.name}
              className={`flex items-center justify-between p-3 transition-colors ${bgClass}`}
              id={`leaderboard-row-${entry.rank}`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {/* Position Badge */}
                <div className="w-6 flex justify-center items-center font-mono font-bold text-xs">
                  {entry.rank === 1 && <span className="text-xl">👑</span>}
                  {entry.rank === 2 && <span className="text-lg">🥈</span>}
                  {entry.rank === 3 && <span className="text-lg">🥉</span>}
                  {entry.rank > 3 && (
                    <span className={entry.isCurrentUser ? 'text-amber-800 font-black' : 'text-slate-400 font-semibold'}>
                      {entry.rank}
                    </span>
                  )}
                </div>

                {/* Avatar */}
                <span className="text-2xl mt-0.5 filter drop-shadow-3xs">{entry.avatar}</span>

                {/* Names and School */}
                <div className="min-w-0">
                  <p className={`text-xs font-black truncate flex items-center gap-1 ${
                    entry.isCurrentUser ? 'text-amber-900' : 'text-slate-800'
                  }`}>
                    {entry.name}
                    {entry.isCurrentUser && (
                      <span className="text-[9px] bg-yellow-400 text-yellow-950 font-black px-1.5 py-0.2 rounded-full uppercase tracking-wider scale-90">
                        Você
                      </span>
                    )}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate flex items-center gap-0.5 font-semibold">
                    <School className="w-3 h-3 flex-shrink-0 text-slate-400" />
                    {entry.school}
                  </p>
                </div>
              </div>

              {/* Score and Time */}
              <div className="text-right flex-shrink-0 ml-2">
                <span className="block text-xs font-black font-mono text-emerald-750 bg-emerald-50/60 border border-emerald-100/40 px-2 py-0.5 rounded-lg shadow-3xs">
                  {entry.score} XP
                </span>
                <span className="block text-[9px] font-bold text-slate-400 font-mono mt-0.5 flex items-center justify-end gap-0.5">
                  <Timer className="w-2.5 h-2.5" />
                  {entry.timeSpent}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-3 bg-white/20 border-t border-white/30 text-center backdrop-blur-xs">
        <p className="text-[10px] text-slate-550 font-bold italic">
          💡 Dica: Complete as fases rapidamente e com zero erros para subir no ranking!
        </p>
      </div>
    </div>
  );
}
