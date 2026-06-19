import { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Award,
  Timer,
  Volume2,
  VolumeX,
  RefreshCw,
  Trophy,
  BookOpen,
  Play,
  Heart,
  Lock,
  Compass,
  AlertTriangle,
  School,
  CheckCircle,
  HelpCircle,
  BookMarked
} from 'lucide-react';
import { sfx } from './utils/audio';
import { Animal, Stamp, Achievement, LeaderboardEntry, StudentProfile } from './types';
import { animalsData, achievementsInit, stampsData, initialLeaderboard } from './data/animals';
import { StudentRegistration } from './components/StudentRegistration';
import { Leaderboard } from './components/Leaderboard';
import { AchievementsPanel } from './components/AchievementsPanel';
import { GameStage } from './components/GameStage';
import { CuriositiesPanel } from './components/CuriositiesPanel';

// Max time in ms (30 minutes)
const MAX_TIME_MS = 30 * 60 * 1000; 

export default function App() {
  // --- PLAYER & STATE REGISTRATION ---
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'curiosities' | 'congratulations' | 'timeout'>('intro');

  // --- TIMER STATE ---
  const [timeRemaining, setTimeRemaining] = useState(MAX_TIME_MS);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const startTimeRef = useRef<number | null>(null);
  const [timeSpentMs, setTimeSpentMs] = useState(0);

  // --- SOUND AND SETTINGS ---
  const [audioEnabled, setAudioEnabled] = useState(true);

  // --- GAMEPLAY STATES ---
  const [currentPhase, setCurrentPhase] = useState(1);
  const [phaseAnimals, setPhaseAnimals] = useState<Animal[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>(achievementsInit);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(initialLeaderboard);

  // --- SIDEBAR NAVIGATION TABS ---
  const [sidebarTab, setSidebarTab] = useState<'leaderboard' | 'achievements'>('leaderboard');

  // --- CONFETTI STATE ---
  const [confetti, setConfetti] = useState<{ id: number; color: string; left: number; top: number; delay: number }[]>([]);

  // Sound Sync Effect
  useEffect(() => {
    sfx.enabled = audioEnabled;
  }, [audioEnabled]);

  // Timer Countdown Effect
  useEffect(() => {
    let timerId: any = null;
    if (isTimerRunning && timeRemaining > 0) {
      const start = Date.now() - timeSpentMs;
      timerId = setInterval(() => {
        const elapsed = Date.now() - start;
        const remaining = Math.max(0, MAX_TIME_MS - elapsed);
        
        setTimeRemaining(remaining);
        setTimeSpentMs(elapsed);

        // Sound tick in last minute or final seconds
        if (remaining <= 60 * 1000 && remaining > 0) {
          sfx.playTick();
        }

        if (remaining === 0) {
          setIsTimerRunning(false);
          setGameState('timeout');
          sfx.playFailure();
        }
      }, 1000);
    }

    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isTimerRunning, timeSpentMs, timeRemaining]);

  // Handle registration
  const handleRegister = (name: string, avatar: string, school: string) => {
    setProfile({
      name,
      avatar,
      xp: 0,
      correctAnswers: 0,
      wrongAnswers: 0,
      currentPhase: 1,
      completedAt: null
    });
    setIsRegistered(true);
    setGameState('playing');
    setCurrentPhase(1);
    setTimeRemaining(MAX_TIME_MS);
    setTimeSpentMs(0);
    setIsTimerRunning(true);
  };

  // Add XP and trigger dynamic stamp locking state
  const handleAddXp = (xp: number) => {
    if (!profile) return;
    setProfile(prev => {
      if (!prev) return null;
      const newXp = prev.xp + xp;
      return { ...prev, xp: newXp };
    });
  };

  const handleIncrementCorrect = () => {
    if (!profile) return;
    setProfile(prev => {
      if (!prev) return null;
      const val = prev.correctAnswers + 1;
      
      // Update first steps / accuracy achievements
      updateAchievementsState('primeiro-passo', val);
      return { ...prev, correctAnswers: val };
    });
  };

  const handleIncrementWrong = () => {
    if (!profile) return;
    setProfile(prev => {
      if (!prev) return null;
      return { ...prev, wrongAnswers: prev.wrongAnswers + 1 };
    });
  };

  // Check achievements requirements and unlock with Sound FX
  const updateAchievementsState = (id: string, customProgress?: number) => {
    setAchievements(prev => {
      return prev.map(ach => {
        if (ach.id === id) {
          if (ach.unlocked) return ach;
          
          let nextProgress = customProgress !== undefined ? customProgress : ach.progress + 1;
          const isNowUnlocked = nextProgress >= ach.maxProgress;

          if (isNowUnlocked && !ach.unlocked) {
            // Trigger beautiful level up sound in timeout to not clash
            setTimeout(() => sfx.playLevelUp(), 100);
          }

          return {
            ...ach,
            progress: Math.min(ach.maxProgress, nextProgress),
            unlocked: isNowUnlocked
          };
        }
        return ach;
      });
    });
  };

  // Handle Level completion
  const handlePhaseComplete = (bonusPoints: number, errorsMade: number, completedAnimals: Animal[]) => {
    if (!profile) return;
    setIsTimerRunning(false);

    // Give completion bonuses
    handleAddXp(bonusPoints);
    sfx.playLevelUp();

    // Specific Phase Achievements Rules
    if (currentPhase === 1) {
      if (errorsMade === 0) {
        updateAchievementsState('mestre-perfeito', 1);
      }
      updateAchievementsState('conhecedor-mamiferos', 4); // ordered initial batch
      updateAchievementsState('mestre-anfibios', 4);
      
      // Trigger curiosities review display
      setPhaseAnimals(completedAnimals);
      setGameState('curiosities');
    } 
    else if (currentPhase === 2) {
      updateAchievementsState('fase-dois-completa', 1);
      
      // Phase 2 display summary facts
      setPhaseAnimals(animalsData.filter(a => ['mico-leao-dourado', 'perereca-verde', 'ra-pimenta', 'morcego-frutifero'].includes(a.id)));
      setGameState('curiosities');
    } 
    else if (currentPhase === 3) {
      // Completed last Phase! Check timer achievements
      const timeSpentMinutes = timeSpentMs / (1000 * 60);
      if (timeSpentMinutes < 15) {
        updateAchievementsState('desafio-tempo', 1);
      }

      // Perfect student overall profile
      setPhaseAnimals(completedAnimals);
      setGameState('curiosities');
    }
  };

  // Proceed to next level OR victory screen from Curiosity Logbook modal
  const handleContinueFromCuriosities = () => {
    if (currentPhase === 1) {
      setCurrentPhase(2);
      setGameState('playing');
      setIsTimerRunning(true);
    } 
    else if (currentPhase === 2) {
      setCurrentPhase(3);
      setGameState('playing');
      setIsTimerRunning(true);
    } 
    else if (currentPhase === 3) {
      // Set completed game
      setGameState('congratulations');
      setIsTimerRunning(false);
      triggerConfetti();
    }
  };

  // Spawns a nice waterfall of CSS/HTML elements representing victory confetti
  const triggerConfetti = () => {
    const arr = [];
    const colors = ['#10b981', '#f59e0b', '#3b82f6', '#ec4899', '#8b5cf6', '#ef4444'];
    for (let i = 0; i < 60; i++) {
      arr.push({
        id: i,
        color: colors[Math.floor(Math.random() * colors.length)],
        left: Math.random() * 95, // %
        top: Math.random() * -50, // start above screen
        delay: Math.random() * 3 // seconds delay
      });
    }
    setConfetti(arr);
  };

  // Toggle Sounds
  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
  };

  // Resets game state to replay
  const handleResetGame = () => {
    setProfile(null);
    setIsRegistered(false);
    setGameState('intro');
    setCurrentPhase(1);
    setAchievements(achievementsInit);
    setConfetti([]);
    setTimeRemaining(MAX_TIME_MS);
    setTimeSpentMs(0);
    setIsTimerRunning(false);
    sfx.playLevelUp();
  };

  // Helper formatting for remaining countdown
  const formatCountdown = (ms: number) => {
    const totalSec = Math.floor(ms / 1000);
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-100 via-emerald-50/40 to-amber-100/70 flex flex-col items-center justify-between font-sans relative overflow-hidden" id="main-wrapper">
      
      {/* GLOWING AMBIENT DRIFTING ORBS FOR GLASSMORPHISM */}
      <div className="absolute top-[-15%] left-[-15%] w-[45vw] h-[45vw] rounded-full bg-emerald-400/25 blur-3xl pointer-events-none animate-float-blob" />
      <div className="absolute bottom-[5%] right-[-15%] w-[50vw] h-[50vw] rounded-full bg-sky-300/25 blur-3xl pointer-events-none animate-float-blob-reverse" />
      <div className="absolute top-[35%] left-[15%] w-[35vw] h-[35vw] rounded-full bg-amber-200/20 blur-3xl pointer-events-none animate-float-blob" />

      {/* CONFETTI RENDER */}
      {gameState === 'congratulations' && confetti.map((c) => (
        <div
          key={c.id}
          className="absolute w-3.5 h-3.5 rounded-sm pointer-events-none animate-confetti-fall"
          style={{
            backgroundColor: c.color,
            left: `${c.left}%`,
            top: `${c.top}px`,
            animationDelay: `${c.delay}s`,
            zIndex: 99
          }}
        />
      ))}

      {/* HEADER BANNER */}
      <header className="w-full bg-white/50 backdrop-blur-md border-b border-white/45 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shrink-0 shadow-[0_4px_30px_rgba(0,0,0,0.02)] z-10" id="global-header">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-550 rounded-2xl text-white shadow-md rotate-[-2deg] border border-white/30 backdrop-blur-xs">
            <Compass className="w-6 h-6 animate-spin-slow" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-1.5 font-sans">
              ZOOExpedição 5º Ano
              <span className="text-xs font-semibold bg-emerald-100/75 text-emerald-800 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono border border-emerald-250/20">
                Mamíferos e Anfíbios
              </span>
            </h1>
            <p className="text-[11px] font-bold text-slate-500">Escola Inteligente & Associação de Habitats Biológicos</p>
          </div>
        </div>

        {/* PROFILE STATS BAR */}
        {isRegistered && profile && (
          <div className="flex flex-wrap items-center gap-4 bg-white/40 p-2 rounded-2xl border border-white/60 shadow-3xs backdrop-blur-xs" id="header-student-profile">
            <div className="flex items-center gap-2 px-1">
              <span className="text-3xl animate-bounce-slow">{profile.avatar}</span>
              <div>
                <span className="block text-xs font-extrabold text-slate-800 leading-tight truncate max-w-[120px]" title={profile.name}>
                  {profile.name}
                </span>
                <span className="text-[9px] font-semibold text-slate-500 truncate max-w-[120px] block" title={profile.school}>
                  🏫 {profile.school.split(' ').slice(0, 3).join(' ')}
                </span>
              </div>
            </div>

            {/* SCORE DISPLAY */}
            <div className="bg-white/70 px-3 py-1.5 rounded-xl border border-white/80 flex items-center gap-1 shadow-3xs">
              <span className="text-amber-500 text-base font-sans leading-none">🪙</span>
              <div>
                <span className="block text-[8px] font-black text-slate-500 uppercase leading-none">Pontos</span>
                <span className="text-xs font-black text-emerald-600 font-mono leading-none">{profile.xp} XP</span>
              </div>
            </div>

            {/* EXPEDITION TIMER */}
            <div className={`px-3 py-1.5 rounded-xl border flex items-center gap-1.5 shadow-3xs transition-colors duration-500 ${
              timeRemaining <= 60 * 1000 
                ? 'bg-red-100/80 border-red-300 text-red-600 animate-pulse' 
                : 'bg-white/70 border-white/80 text-emerald-700'
            }`}>
              <Timer className={`w-4 h-4 ${timeRemaining <= 60 * 1000 ? 'animate-spin' : ''}`} />
              <div>
                <span className="block text-[8px] font-black text-slate-500 uppercase leading-none">Tempo</span>
                <span className="text-xs font-black font-mono leading-none">{formatCountdown(timeRemaining)}</span>
              </div>
            </div>
          </div>
        )}

        {/* CONSTANT ACTIONS */}
        <div className="flex items-center gap-2">
          {isRegistered && (
            <button
              onClick={handleResetGame}
              className="p-2.5 bg-white/40 hover:bg-white/75 rounded-xl border border-white/50 text-slate-600 transition-all hover:scale-102 active:scale-95 cursor-pointer flex items-center gap-1 shadow-3xs"
              title="Reiniciar Jogo"
              id="header-btn-restart"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="text-[10px] font-extrabold uppercase hidden md:inline">Reiniciar</span>
            </button>
          )}

          <button
            onClick={toggleAudio}
            className="p-2.5 bg-white/40 hover:bg-white/75 rounded-xl border border-white/50 text-slate-600 transition-all hover:scale-102 active:scale-95 cursor-pointer flex items-center gap-1 shadow-3xs"
            title={audioEnabled ? "Silenciar Áudio" : "Ativar Áudio"}
            id="header-btn-audio"
          >
            {audioEnabled ? <Volume2 className="w-4 h-4 text-emerald-600" /> : <VolumeX className="w-4 h-4 text-red-500" />}
            <span className="text-[10px] font-extrabold uppercase hidden md:inline">Audios</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="w-full max-w-7xl mx-auto p-4 md:p-6 flex-1 flex flex-col justify-center items-center z-5 overflow-y-auto" id="main-view-container">
        
        {/* VIEW 1: INTRO REGISTRATION */}
        {gameState === 'intro' && (
          <div className="w-full flex justify-center items-center py-6 animate-fade-in" id="intro-screen">
            <StudentRegistration onRegister={handleRegister} />
          </div>
        )}

        {/* VIEW 2: GAMEPLAY INTERACTION (BENTO LAYOUT) */}
        {(gameState === 'playing' || gameState === 'curiosities') && isRegistered && profile && (
          <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 items-start" id="active-bento-grid">
            
            {/* ACTION STAGE PANEL - Column spans 2 */}
            <div className="lg:col-span-2 space-y-6">
              {gameState === 'playing' ? (
                <GameStage
                  currentPhase={currentPhase}
                  onPhaseComplete={handlePhaseComplete}
                  onAddXp={handleAddXp}
                  onIncrementCorrect={handleIncrementCorrect}
                  onIncrementWrong={handleIncrementWrong}
                />
              ) : (
                <div className="animate-fade-in">
                  <CuriositiesPanel
                    animals={phaseAnimals}
                    onContinue={handleContinueFromCuriosities}
                    title="🏆 Meta Cumprida! O Diário Biológico Abriu!"
                    subtitle={`Todos os animais da Fase ${currentPhase} foram associados com sucesso. Leia as curiosidades criadas pelo Professor para o 5º Ano.`}
                  />
                </div>
              )}
            </div>

            {/* REWARDS & RANKINGS SIDEBAR PANEL */}
            <div className="space-y-4" id="sidebar-panels">
              
              {/* Tabs selectors with glowing tags */}
              <div className="flex bg-white/40 backdrop-blur-md p-1.5 rounded-2xl border border-white/60 shadow-3xs">
                <button
                  onClick={() => { sfx.playClick(); setSidebarTab('leaderboard'); }}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                    sidebarTab === 'leaderboard'
                      ? 'bg-emerald-550 text-white shadow-md'
                      : 'text-slate-600 hover:text-emerald-600'
                  }`}
                  id="tab-btn-leaderboard"
                >
                  <Trophy className="w-4 h-4" />
                  <span>Ranking Alunos</span>
                </button>
                <button
                  onClick={() => { sfx.playClick(); setSidebarTab('achievements'); }}
                  className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                    sidebarTab === 'achievements'
                      ? 'bg-emerald-555 text-white shadow-md'
                      : 'text-slate-600 hover:text-emerald-550'
                  }`}
                  id="tab-btn-achievements"
                >
                  <Award className="w-4 h-4" />
                  <span>Selo & Conquistas</span>
                </button>
              </div>

              {/* Sidebar content renderer */}
              <div className="animate-fade-in">
                {sidebarTab === 'leaderboard' ? (
                  <Leaderboard
                    entries={leaderboard}
                    currentScore={profile.xp}
                    studentName={profile.name}
                    studentAvatar={profile.avatar}
                    studentSchool={profile.school}
                    totalTimeMs={timeSpentMs}
                  />
                ) : (
                  <AchievementsPanel
                    achievements={achievements}
                    stamps={stampsData}
                    currentXp={profile.xp}
                  />
                )}
              </div>

            </div>

          </div>
        )}

        {/* VIEW 3: GAME OVER CONGRATULATIONS DE Darwin */}
        {gameState === 'congratulations' && profile && (
          <div className="w-full max-w-2xl bg-white/45 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/60 p-8 space-y-6 text-center animate-bounce-in relative" id="victory-screen">
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 text-7xl select-none animate-bounce">🏆</div>
            
            <div className="space-y-2 pt-4">
              <span className="text-xs font-bold py-1 px-3 bg-emerald-100/80 text-emerald-800 rounded-full uppercase tracking-widest font-mono text-center inline-block border border-emerald-300/30">
                Expedição Concluída com Sucesso!
              </span>
              <h2 className="text-3xl font-black text-slate-800 leading-tight">
                Parabéns, Dr(a). {profile.name}!
              </h2>
              <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
                Você explorou os habitats, dominou as células biológicas e desvendou todas as pistas sobre mamíferos e anfíbios no tempo recorde!
              </p>
            </div>

            {/* SCORE REPORT CARD */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-white/35 backdrop-blur-xs p-4 rounded-2xl border border-white/50 shadow-3xs">
              <div className="bg-white/60 p-3 rounded-xl border border-white/70 shadow-3xs">
                <span className="text-2xl block">🪙</span>
                <span className="text-[9px] uppercase font-black text-slate-400">Total XP</span>
                <span className="block text-base font-extrabold text-emerald-600 font-mono mt-0.5">{profile.xp} XP</span>
              </div>
              <div className="bg-white/60 p-3 rounded-xl border border-white/70 shadow-3xs">
                <span className="text-2xl block">⏱️</span>
                <span className="text-[9px] uppercase font-black text-slate-400">Tempo de Prova</span>
                <span className="block text-base font-extrabold text-slate-800 font-mono mt-0.5">{formatCountdown(MAX_TIME_MS - timeRemaining)}</span>
              </div>
              <div className="bg-white/60 p-3 rounded-xl border border-white/70 shadow-3xs">
                <span className="text-2xl block">✅</span>
                <span className="text-[9px] uppercase font-black text-slate-400">Acertos</span>
                <span className="block text-base font-extrabold text-green-600 font-mono mt-0.5">{profile.correctAnswers}</span>
              </div>
              <div className="bg-white/60 p-3 rounded-xl border border-white/70 shadow-3xs">
                <span className="text-2xl block">❌</span>
                <span className="text-[9px] uppercase font-black text-slate-400">Erros</span>
                <span className="block text-base font-extrabold text-red-650 font-mono mt-0.5">{profile.wrongAnswers}</span>
              </div>
            </div>

            {/* UNLOCKED BADGES SUMMARY */}
            <div className="space-y-2 text-left">
              <h3 className="text-xs font-black text-amber-900 uppercase tracking-widest flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
                Selos desbloqueados por você:
              </h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {stampsData.map(st => {
                  const unlocked = profile.xp >= st.pointsRequired;
                  return (
                    <span
                      key={st.id}
                      className={`text-xs font-bold px-3 py-1.5 rounded-full border flex items-center gap-1 shadow-3xs backdrop-blur-xs ${
                        unlocked
                          ? 'bg-amber-100/90 text-amber-950 border-amber-300'
                          : 'bg-white/20 text-slate-400 border-white/30 line-through opacity-50'
                      }`}
                    >
                      {unlocked ? '🏆' : '🔒'} {st.title}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* SUBMISSION LEADERBOARD DRAWER */}
            <div className="border-t border-white/45 pt-6">
              <p className="text-xs text-slate-500 font-semibold mb-3">
                Você entrou para o Ranking Global do 5º Ano do Ensino Fundamental defendendo o colégio <strong className="text-emerald-900">{profile.school}</strong>!
              </p>
              
              <div className="max-w-md mx-auto border border-white/60 rounded-3xl overflow-hidden shadow-xs">
                <Leaderboard
                  entries={leaderboard}
                  currentScore={profile.xp}
                  studentName={profile.name}
                  studentAvatar={profile.avatar}
                  studentSchool={profile.school}
                  totalTimeMs={MAX_TIME_MS - timeRemaining}
                />
              </div>
            </div>

            {/* REPLAY BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <button
                onClick={handleResetGame}
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-550 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-black py-3.5 px-6 rounded-2xl flex items-center justify-center gap-1.5 shadow-md shadow-emerald-150/40 cursor-pointer transform hover:scale-101 active:scale-99 transition-all text-sm uppercase tracking-wider"
                id="victory-btn-replay"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Jogar Novamente</span>
              </button>
            </div>

          </div>
        )}

        {/* VIEW 4: TIMEOUT GAME OVER SCREEN */}
        {gameState === 'timeout' && profile && (
          <div className="w-full max-w-md bg-white/45 backdrop-blur-lg rounded-3xl shadow-2xl border border-white/60 p-8 text-center space-y-6 animate-shake" id="timeout-screen">
            <span className="text-6xl block">⏱️💥</span>
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-red-600">Tempo Excedido!</h2>
              <p className="text-slate-500 text-xs">
                O relógio de expedição de 30 minutos zerou antes de sua conclusão. Mas não desanime, o campo da biologia é feito de tentativas e descobertas!
              </p>
            </div>

            {/* Reset Option */}
            <button
              onClick={handleResetGame}
              className="w-full bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-650 hover:to-rose-700 text-white font-bold py-4 px-6 rounded-2xl shadow-md transition-transform transform active:scale-98 shadow-red-150/30 cursor-pointer flex items-center justify-center gap-2 text-xs uppercase tracking-wider"
              id="timeout-btn-retry"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Jogar Novamente (Recomeçar Desafio)</span>
            </button>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="w-full py-4 bg-white/20 backdrop-blur-md border-t border-white/35 text-center text-[10px] text-slate-500 font-mono shrink-0 uppercase tracking-widest z-1">
        Educação Científica • Ciências Naturais Ensino Fundamental I
      </footer>

    </div>
  );
}
