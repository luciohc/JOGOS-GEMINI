import { useState, useEffect } from 'react';
import { ArrowRight, HelpCircle, Sparkles, CheckCircle, AlertCircle, RefreshCw, Pointer } from 'lucide-react';
import { Animal } from '../types';
import { animalsData, phase2Characteristics, phase3Matches, Phase2Item, Phase3Match } from '../data/animals';
import { sfx } from '../utils/audio';

interface GameStageProps {
  currentPhase: number;
  onPhaseComplete: (pointsEarned: number, errorsMade: number, completedAnimals: Animal[]) => void;
  onAddXp: (xp: number) => void;
  onIncrementCorrect: () => void;
  onIncrementWrong: () => void;
}

export function GameStage({
  currentPhase,
  onPhaseComplete,
  onAddXp,
  onIncrementCorrect,
  onIncrementWrong
}: GameStageProps) {
  
  // --- FASE 1 STATE ---
  // We shuffle and select 8 animals from our database for sorting (4 mammals and 4 amphibians)
  const [f1Animals, setF1Animals] = useState<Animal[]>([]);
  const [f1Sorted, setF1Sorted] = useState<Record<string, 'Mamífero' | 'Anfíbio' | null>>({});
  const [selectedAnimalId, setSelectedAnimalId] = useState<string | null>(null);
  const [f1Errors, setF1Errors] = useState(0);

  // --- FASE 2 STATE ---
  const [f2Items, setF2Items] = useState<Phase2Item[]>([]);
  const [f2CurrentIndex, setF2CurrentIndex] = useState(0);
  const [f2Sorted, setF2Sorted] = useState<Record<string, 'Mamífero' | 'Anfíbio' | null>>({});
  const [f2Errors, setF2Errors] = useState(0);

  // --- FASE 3 STATE ---
  const [f3Matches, setF3Matches] = useState<Phase3Match[]>([]);
  const [f3CurrentIndex, setF3CurrentIndex] = useState(0);
  const [f3Selections, setF3Selections] = useState<Record<string, string | null>>({});
  const [selectedMatchAnswer, setSelectedMatchAnswer] = useState<string | null>(null);
  const [f3Errors, setF3Errors] = useState(0);

  // --- GENERAL STATE ---
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; text: string; show: boolean } | null>(null);
  const [streak, setStreak] = useState(0);

  // Prepare each phase's data
  useEffect(() => {
    resetPhaseData();
  }, [currentPhase]);

  const resetPhaseData = () => {
    setFeedback(null);
    setStreak(0);

    if (currentPhase === 1) {
      // Pick 4 mammals and 4 amphibians
      const mammals = animalsData.filter(a => a.className === 'Mamífero').slice(0, 4);
      const amphibians = animalsData.filter(a => a.className === 'Anfíbio').slice(0, 4);
      const combined = [...mammals, ...amphibians].sort(() => Math.random() - 0.5);
      
      setF1Animals(combined);
      const initialMap: Record<string, 'Mamífero' | 'Anfíbio' | null> = {};
      combined.forEach(a => { initialMap[a.id] = null; });
      setF1Sorted(initialMap);
      setF1Errors(0);
      setSelectedAnimalId(null);
    } 
    else if (currentPhase === 2) {
      // Shuffle characteristics
      const shuffled = [...phase2Characteristics].sort(() => Math.random() - 0.5);
      setF2Items(shuffled);
      setF2CurrentIndex(0);
      setF2Errors(0);
      const initialMap: Record<string, 'Mamífero' | 'Anfíbio' | null> = {};
      shuffled.forEach(item => { initialMap[item.id] = null; });
      setF2Sorted(initialMap);
    } 
    else if (currentPhase === 3) {
      // Prepare atypical matches
      const shuffledMatches = [...phase3Matches].sort(() => Math.random() - 0.5);
      setF3Matches(shuffledMatches);
      setF3CurrentIndex(0);
      setF3Errors(0);
      setSelectedMatchAnswer(null);
    }
  };

  // --- FASE 1 LOGIC (Classification) ---
  const handleF1SelectAnimal = (id: string) => {
    if (f1Sorted[id]) return; // already sorted
    setSelectedAnimalId(id === selectedAnimalId ? null : id);
    sfx.playClick();
  };

  const handleF1AssignClass = (targetClass: 'Mamífero' | 'Anfíbio') => {
    if (!selectedAnimalId) return;
    
    const animal = f1Animals.find(a => a.id === selectedAnimalId);
    if (!animal) return;

    // Verify answer
    const isCorrect = animal.className === targetClass;

    if (isCorrect) {
      sfx.playSuccess();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      
      // Calculate XP with streak bonus
      const multiplier = nextStreak >= 3 ? 1.25 : 1.0;
      const basePoints = 100;
      const finalXp = Math.round(basePoints * multiplier);

      onAddXp(finalXp);
      onIncrementCorrect();

      setF1Sorted(prev => ({ ...prev, [selectedAnimalId]: targetClass }));
      setFeedback({
        isCorrect: true,
        text: `Excelente! A ${animal.name} é de fato um ${animal.className}! ${
          nextStreak >= 3 ? `Combo x${multiplier} Combo 🔥 (+${finalXp} XP!)` : `(+${finalXp} XP)`
        }`,
        show: true
      });
      setSelectedAnimalId(null);

      // Check for completion of Fase 1
      setTimeout(() => {
        setFeedback(null);
        checkF1Completion({ ...f1Sorted, [selectedAnimalId]: targetClass });
      }, 2500);
    } else {
      sfx.playFailure();
      setStreak(0);
      onIncrementWrong();
      setF1Errors(prev => prev + 1);

      // Pedagogical guidance
      let pedagogicalHint = '';
      if (animal.className === 'Mamífero') {
        pedagogicalHint = `Dica: ${animal.name} tem pelos e seus filhotes se alimentam de leite ao nascer. Logo, é um Mamífero!`;
      } else {
        pedagogicalHint = `Dica: ${animal.name} tem pele úmida, nasce em ovos moles na água e respira pela pele. Logo, é um Anfíbio!`;
      }

      setFeedback({
        isCorrect: false,
        text: `Ops! Resposta errada sobre a ${animal.name}. ${pedagogicalHint}`,
        show: true
      });
    }
  };

  const checkF1Completion = (currentSortedMap: Record<string, 'Mamífero' | 'Anfíbio' | null>) => {
    const allSorted = Object.values(currentSortedMap).every(val => val !== null);
    if (allSorted) {
      // Calculate completion bonus (1000 baseline, -50 for error)
      const baseBonus = 1000;
      const deduction = f1Errors * 55;
      const finalBonus = Math.max(300, baseBonus - deduction);
      
      onPhaseComplete(finalBonus, f1Errors, f1Animals);
    }
  };


  // --- FASE 2 LOGIC (Characteristics) ---
  const handleF2Assign = (category: 'Mamífero' | 'Anfíbio') => {
    const item = f2Items[f2CurrentIndex];
    if (!item) return;

    const isCorrect = item.category === category;

    if (isCorrect) {
      sfx.playSuccess();
      const nextStreak = streak + 1;
      setStreak(nextStreak);

      const multiplier = nextStreak >= 3 ? 1.25 : 1.0;
      const xpGained = Math.round(120 * multiplier);

      onAddXp(xpGained);
      onIncrementCorrect();

      setF2Sorted(prev => ({ ...prev, [item.id]: category }));
      setFeedback({
        isCorrect: true,
        text: `Parabéns, você acertou! "${item.text}" é uma característica exclusiva dos ${category}s! (+${xpGained} XP)`,
        show: true
      });

      setTimeout(() => {
        setFeedback(null);
        if (f2CurrentIndex + 1 < f2Items.length) {
          setF2CurrentIndex(prev => prev + 1);
        } else {
          // Fase 2 completed
          const baseBonus = 1000;
          const finalBonus = Math.max(300, baseBonus - (f2Errors * 55));
          onPhaseComplete(finalBonus, f2Errors, []);
        }
      }, 2500);

    } else {
      sfx.playFailure();
      setStreak(0);
      onIncrementWrong();
      setF2Errors(prev => prev + 1);

      setFeedback({
        isCorrect: false,
        text: `Hum, não é bem assim! ${item.tip} Pensa um pouquinho sobre essa pista e tenta novamente!`,
        show: true
      });
    }
  };


  // --- FASE 3 LOGIC (Atypical Riddles) ---
  const handleF3Answer = (answer: 'Boto-Cor-de-Rosa' | 'Morcego-Frutígero' | 'Axolote' | 'Cobra-Cega (Cecília)') => {
    const activeRiddle = f3Matches[f3CurrentIndex];
    if (!activeRiddle) return;

    const isCorrect = activeRiddle.correctAnswer === answer;

    if (isCorrect) {
      sfx.playSuccess();
      const nextStreak = streak + 1;
      setStreak(nextStreak);

      const multiplier = nextStreak >= 3 ? 1.3 : 1.0;
      const xpGained = Math.round(150 * multiplier);

      onAddXp(xpGained);
      onIncrementCorrect();

      setF3Selections(prev => ({ ...prev, [activeRiddle.id]: answer }));
      setFeedback({
        isCorrect: true,
        text: `Espetacular! Você desvendou o mistério! O animal da adivinha é realmente o ${answer}! (+${xpGained} XP)`,
        show: true
      });

      setTimeout(() => {
        setFeedback(null);
        if (f3CurrentIndex + 1 < f3Matches.length) {
          setF3CurrentIndex(prev => prev + 1);
        } else {
          // Completed entire Stage 3!
          const baseBonus = 1200;
          const finalBonus = Math.max(400, baseBonus - (f3Errors * 60));
          
          // Gather species list to show in curiosity diary
          const matchedSpecies = animalsData.filter(an => 
            ['boto-cor-de-rosa', 'morcego-frutifero', 'axolote', 'cobra-cega-cecilia'].includes(an.id)
          );
          onPhaseComplete(finalBonus, f3Errors, matchedSpecies);
        }
      }, 3000);

    } else {
      sfx.playFailure();
      setStreak(0);
      onIncrementWrong();
      setF3Errors(prev => prev + 1);

      setFeedback({
        isCorrect: false,
        text: `Incorreto! Adivinhação difícil. ${activeRiddle.extraTip}. Tenta outra opção!`,
        show: true
      });
    }
  };

  return (
    <div className="w-full space-y-4" id="gameplay-area">
      
      {/* PHASE BANNER HEAD */}
      <div className="bg-white/40 backdrop-blur-md p-4 rounded-3xl border border-white/50 flex items-center justify-between shadow-md">
        <div>
          <span className="text-[10px] font-black text-emerald-700 bg-white/60 px-2.5 py-1 rounded-full uppercase tracking-wider font-mono border border-white/40 shadow-3xs">
            Fase {currentPhase} de 3
          </span>
          <h2 className="text-lg font-black text-slate-800 mt-1.5 font-sans">
            {currentPhase === 1 && '🌿 Classificação de Habitats e Classes'}
            {currentPhase === 2 && '🔬 Quiz de Características Biológicas'}
            {currentPhase === 3 && '🦊 Mistério das Espécies Adaptáveis'}
          </h2>
        </div>

        {/* Combo flame */}
        {streak >= 2 && (
          <div className="bg-amber-100/85 border border-amber-300/40 px-3 py-1 rounded-2xl flex items-center gap-1 text-xs font-black text-amber-900 animate-pulse backdrop-blur-xs">
            <span>🔥</span> Combo x{streak}
          </div>
        )}
      </div>

      {/* FEEDBACK CALLOUT (PEDAGOGICAL CORRECTION) */}
      {feedback?.show && (
        <div
          className={`p-4 rounded-2xl border flex items-start gap-3 shadow-lg animate-fade-in backdrop-blur-md ${
            feedback.isCorrect
              ? 'bg-emerald-500/20 border-emerald-300/60 text-emerald-950'
              : 'bg-red-500/20 border-red-350/60 text-red-950'
          }`}
          id="pedagogical-feedback"
        >
          {feedback.isCorrect ? (
            <CheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0 animate-bounce" />
          ) : (
            <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 animate-shake" />
          )}
          <div>
            <span className="font-black text-xs block">
              {feedback.isCorrect ? 'Cientista Acertou!' : 'Quase lá! Atenção Científica:'}
            </span>
            <p className="text-xs font-semibold mt-0.5 leading-relaxed">{feedback.text}</p>
          </div>
        </div>
      )}

      {/* PHASE 1 CONTAINER */}
      {currentPhase === 1 && (
        <div className="space-y-6" id="fase1-interactive">
          <p className="text-xs text-slate-600 bg-white/35 backdrop-blur-xs p-2.5 rounded-xl border border-white/55 leading-normal flex items-center gap-2 font-semibold shadow-3xs">
            <Pointer className="w-4 h-4 text-emerald-555 shrink-0" />
            <span><strong>Como jogar:</strong> Clique em um animal da bandeja e, em seguida, escolha se ele pertence ao grupo dos <strong>Mamíferos 🍼</strong> ou dos <strong>Anfíbios 🐸</strong>.</span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* MAMÍFEROS DESTINATION */}
            <button
              onClick={() => handleF1AssignClass('Mamífero')}
              disabled={!selectedAnimalId}
              className={`p-5 rounded-3xl border text-center transition-all flex flex-col justify-between items-center h-48 cursor-pointer relative overflow-hidden backdrop-blur-xs ${
                selectedAnimalId 
                  ? 'border-amber-400 bg-white/65 hover:bg-white/80 shadow-md scale-102 font-black' 
                  : 'border-white/20 bg-white/20 opacity-70 cursor-not-allowed'
              }`}
              id="fase1-mammal-bin"
            >
              <div className="absolute top-2 right-2 text-2xl opacity-10 font-black">🍼 MAMÍFERO</div>
              <span className="text-4xl filter drop-shadow-3xs animate-bounce-slow">🍼</span>
              <div>
                <h3 className="font-extrabold text-base text-amber-900">Mamíferos</h3>
                <p className="text-[10px] text-slate-500 font-semibold mt-1 max-w-[200px] leading-snug">
                  Filhotes nascem vivos do útero, respiram pelos pulmões, têm pelos e mamam leite materno!
                </p>
              </div>
              <span className={`text-[9px] font-bold py-1 px-3 border rounded-full ${
                selectedAnimalId
                  ? 'bg-amber-100 border-amber-300 text-amber-900 animate-pulse'
                  : 'bg-white/40 border-white/40 text-slate-400'
              }`}>
                {selectedAnimalId ? 'Clique para categorizar aqui' : 'Habitat e Classe de Pelos'}
              </span>
            </button>

            {/* ANFÍBIOS DESTINATION */}
            <button
              onClick={() => handleF1AssignClass('Anfíbio')}
              disabled={!selectedAnimalId}
              className={`p-5 rounded-3xl border text-center transition-all flex flex-col justify-between items-center h-48 cursor-pointer relative overflow-hidden backdrop-blur-xs ${
                selectedAnimalId 
                  ? 'border-emerald-400 bg-white/65 hover:bg-white/80 shadow-md scale-102 font-black' 
                  : 'border-white/20 bg-white/20 opacity-70 cursor-not-allowed'
              }`}
              id="fase1-amphibian-bin"
            >
              <div className="absolute top-2 right-2 text-2xl opacity-10 font-black">🐸 ANFÍBIO</div>
              <span className="text-4xl filter drop-shadow-3xs animate-bounce-slow">🐸</span>
              <div>
                <h3 className="font-extrabold text-base text-emerald-900 font-sans">Anfíbios</h3>
                <p className="text-[10px] text-slate-500 font-semibold mt-1 max-w-[200px] leading-snug">
                  "Vida dupla"! Nascem na água de ovos moles, sofrem metamorfose e adultos têm pele úmida especial!
                </p>
              </div>
              <span className={`text-[9px] font-bold py-1 px-3 border rounded-full ${
                selectedAnimalId
                  ? 'bg-emerald-100 border-emerald-300 text-emerald-900 animate-pulse'
                  : 'bg-white/40 border-white/40 text-slate-400'
              }`}>
                {selectedAnimalId ? 'Clique para categorizar aqui' : 'Habitat e Classe de Pele Úmida'}
              </span>
            </button>

          </div>

          {/* ANIMAL POOL DOCK */}
          <div className="space-y-3">
            <h3 className="text-sm font-black text-slate-700 font-sans uppercase tracking-wider text-center">
              🗃️ Bandeja dos Animais Científicos
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" id="fase1-animal-dock">
              {f1Animals.map((anim) => {
                const isClasified = f1Sorted[anim.id] !== null;
                const isSelected = anim.id === selectedAnimalId;

                return (
                  <button
                    key={anim.id}
                    onClick={() => handleF1SelectAnimal(anim.id)}
                    disabled={isClasified}
                    className={`p-3 rounded-2xl border flex flex-col items-center justify-center transition-all active:scale-95 ${
                      isClasified
                        ? 'opacity-30 bg-white/10 border-white/15 cursor-not-allowed scale-95'
                        : isSelected
                        ? 'border-emerald-450 bg-white/75 text-emerald-950 ring-4 ring-emerald-205 scale-102 shadow-md'
                        : 'border-white/30 bg-white/20 hover:border-emerald-350 hover:bg-white/25 cursor-pointer shadow-3xs'
                    }`}
                    id={`f1-animal-card-${anim.id}`}
                  >
                    <span className="text-4xl mb-1 filter drop-shadow-3xs">{anim.emoji}</span>
                    <span className="text-xs font-black text-slate-800 text-center truncate w-full">{anim.name}</span>
                    
                    {isClasified ? (
                      <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/20 px-2 py-0.5 rounded-full mt-2">
                        ✓ {f1Sorted[anim.id]}
                      </span>
                    ) : isSelected ? (
                      <span className="text-[8px] font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-full mt-2 animate-pulse uppercase">
                        Selecionado
                      </span>
                    ) : (
                      <span className="text-[8px] font-extrabold text-slate-400 mt-2 hover:text-emerald-500 uppercase font-mono">
                        Escolher
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* PHASE 2 CONTAINER */}
      {currentPhase === 2 && (
        <div className="space-y-5" id="fase2-interactive">
          <p className="text-xs text-slate-600 bg-white/35 backdrop-blur-xs p-2.5 rounded-xl border border-white/55 leading-normal font-semibold shadow-3xs">
            🎯 <strong>Missão:</strong> Leia a característica científica abaixo e determine se ela serve para descrever a estrutura de um <strong>Mamífero</strong> ou de um <strong>Anfíbio</strong>.
          </p>

          {/* Current card slider */}
          {f2Items[f2CurrentIndex] && (
            <div className="bg-white/45 backdrop-blur-lg rounded-3xl border border-white/60 p-6 shadow-xl max-w-lg mx-auto space-y-5" id="fase2-active-card">
              
              <div className="flex justify-between items-center text-xs font-black text-slate-400">
                <span>CONTEÚDO {f2CurrentIndex + 1} DE {f2Items.length}</span>
                <span className="text-emerald-700 bg-white/60 border border-white/40 rounded-full px-2.5 py-0.5 font-black font-mono shadow-3xs">
                  {Math.round((f2CurrentIndex / f2Items.length) * 100)}% Concluído
                </span>
              </div>

              {/* Large statement */}
              <div className="text-center py-6 min-h-[100px] flex items-center justify-center bg-white/65 rounded-2xl border border-dashed border-white/70 px-4 shadow-3xs">
                <p className="text-base font-black text-slate-800 font-sans leading-relaxed">
                  "{f2Items[f2CurrentIndex].text}"
                </p>
              </div>

              {/* Tips Help */}
              <div className="bg-amber-100/15 backdrop-blur-xs rounded-xl p-3 flex gap-2 border border-amber-300/20 items-start">
                <HelpCircle className="w-5 h-5 text-amber-500 shrink-0" />
                <p className="text-[10px] text-slate-500 leading-normal font-semibold">
                  <strong>Pista da Professora:</strong> {f2Items[f2CurrentIndex].tip}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                
                <button
                  onClick={() => handleF2Assign('Mamífero')}
                  className="bg-amber-550 hover:bg-amber-600 text-white font-extrabold py-3.5 px-4 rounded-xl text-xs transition-transform active:scale-95 shadow-md shadow-amber-100/45 uppercase tracking-wider flex flex-col items-center gap-1 cursor-pointer"
                  id="fase2-mammal-btn"
                >
                  <span className="text-xl">🍼</span>
                  <span>MAMÍFERO</span>
                </button>

                <button
                  onClick={() => handleF2Assign('Anfíbio')}
                  className="bg-green-550 hover:bg-green-600 text-white font-extrabold py-3.5 px-4 rounded-xl text-xs transition-transform active:scale-95 shadow-md shadow-green-100/45 uppercase tracking-wider flex flex-col items-center gap-1 cursor-pointer"
                  id="fase2-amphibian-btn"
                >
                  <span className="text-xl">🐸</span>
                  <span>ANFÍBIO</span>
                </button>

              </div>

            </div>
          )}
        </div>
      )}

      {/* PHASE 3 CONTAINER */}
      {currentPhase === 3 && (
        <div className="space-y-5" id="fase3-interactive">
          <p className="text-xs text-slate-600 bg-white/35 backdrop-blur-xs p-2.5 rounded-xl border border-white/55 leading-normal font-semibold shadow-3xs">
            🧩 <strong>Desafio das Adivinhas:</strong> Leia a pista do animal com cuidado! Essas são espécies bem raras ou que fogem do comum (ex: mamífero que nada, anfíbio sem patas). Escolha o nome correto.
          </p>

          {f3Matches[f3CurrentIndex] && (
            <div className="bg-white/45 backdrop-blur-lg rounded-3xl border border-white/60 p-6 shadow-xl max-w-xl mx-auto space-y-6" id="fase3-active-card">
              
              <div className="flex justify-between items-center text-xs text-slate-400 font-black">
                <span>ADIVINHA {f3CurrentIndex + 1} DE {f3Matches.length}</span>
                <span className="text-purple-750 bg-white/60 border border-white/45 rounded-full px-2.5 py-0.5 font-black font-mono shadow-3xs">
                  Super Desafio
                </span>
              </div>

              {/* Riddle description with visual icon */}
              <div className="bg-white/60 border-l-4 border-emerald-500 p-4 rounded-r-2xl rounded-l-xs space-y-2 shadow-3xs">
                <span className="text-3xl animate-bounce-slow inline-block">🔮</span>
                <p className="text-sm font-bold text-slate-700 leading-relaxed italic">
                  "{f3Matches[f3CurrentIndex].question}"
                </p>
              </div>

              {/* Multiple choices */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Quem sou eu? Escolha abaixo:
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="riddle-answers-grid">
                  {(['Boto-Cor-de-Rosa', 'Morcego-Frutígero', 'Axolote', 'Cobra-Cega (Cecília)'] as const).map((choice) => {
                    let animalIcon = '🍀';
                    if (choice === 'Boto-Cor-de-Rosa') animalIcon = '🐬';
                    if (choice === 'Morcego-Frutígero') animalIcon = '🦇';
                    if (choice === 'Axolote') animalIcon = '👾';
                    if (choice === 'Cobra-Cega (Cecília)') animalIcon = '🪱';

                    return (
                      <button
                        key={choice}
                        onClick={() => handleF3Answer(choice)}
                        className="bg-white/60 border border-white/55 hover:border-emerald-350 hover:bg-white/85 p-4 rounded-2xl flex items-center gap-3 transition-colors text-left cursor-pointer active:scale-95 shadow-3xs"
                        id={`f3-choice-${choice.split(' ')[0]}`}
                      >
                        <span className="text-3xl filter drop-shadow-3xs">{animalIcon}</span>
                        <div>
                          <p className="text-xs font-black text-slate-800 leading-tight">
                            {choice}
                          </p>
                          <span className="text-[9px] text-slate-400 font-extrabold uppercase">
                            {['Boto-Cor-de-Rosa', 'Morcego-Frutígero'].includes(choice) ? 'Mamífero' : 'Anfíbio'}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Extra micro helper */}
              <div className="bg-white/30 p-2.5 rounded-xl text-[10px] text-slate-500 font-bold italic text-center border border-white/20">
                Dica da Expedição: "{f3Matches[f3CurrentIndex].extraTip}"
              </div>

            </div>
          )}
        </div>
      )}

      {/* PEDAGOGICAL SCORE REPORT IN MARGIN */}
      <div className="bg-white/20 px-4 py-3 border border-white/30 rounded-2xl text-center backdrop-blur-xs shadow-3xs">
        <p className="text-[10px] font-black text-slate-500 font-mono">
          ⚖️ Sistema de Pontuação: Cada acerto concede XP + bônus de Combo! Cada tentativa incorreta exibe dicas e desconta -XP.
        </p>
      </div>

    </div>
  );
}
