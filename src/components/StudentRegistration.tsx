import React, { useState } from 'react';
import { Gamepad2, School, User, ArrowRight } from 'lucide-react';
import { sfx } from '../utils/audio';

interface StudentRegistrationProps {
  onRegister: (name: string, avatar: string, school: string) => void;
}

const AVATARS = [
  { emoji: '🐸', label: 'Perereca Atleta' },
  { emoji: '🐆', label: 'Onça Veloz' },
  { emoji: '🐻', label: 'Urso Curioso' },
  { emoji: '🦦', label: 'Capivara Popstar' },
  { emoji: '🦇', label: 'Morcego Esperto' },
  { emoji: '🐋', label: 'Baleia Sabida' },
];

const PRESET_SCHOOLS = [
  'Colégio Estadual do 5º Ano',
  'Instituto Educação Integrada',
  'Escola Primavera',
  'Colégio Anglo-Americano',
  'Escola Adventista dos Pinheiros',
  'Escola Municipal Rui Barbosa'
];

export function StudentRegistration({ onRegister }: StudentRegistrationProps) {
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('🐸');
  const [school, setSchool] = useState('');
  const [customSchool, setCustomSchool] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Por favor, digite o seu nome d@ cientista!');
      sfx.playFailure();
      return;
    }
    setError('');
    sfx.playLevelUp();
    
    const finalSchool = school === 'Outra' ? customSchool.trim() || 'Minha Escola' : school || PRESET_SCHOOLS[0];
    onRegister(name.trim(), selectedAvatar, finalSchool);
  };

  const selectAvatar = (emoji: string) => {
    setSelectedAvatar(emoji);
    sfx.playClick();
  };

  const handleSchoolChange = (val: string) => {
    setSchool(val);
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-white/40 backdrop-blur-md rounded-3xl shadow-2xl border border-white/50 overflow-hidden" id="student-reg-card">
      {/* Header Banner */}
      <div className="bg-emerald-550/15 border-b border-white/35 p-6 text-center relative backdrop-blur-xs">
        <div className="absolute top-3 left-4 text-3xl">🌿</div>
        <div className="absolute top-3 right-4 text-3xl">🐸</div>
        <div className="inline-flex p-3 bg-white/60 rounded-full mb-3 border border-white/45 shadow-3xs">
          <Gamepad2 className="w-8 h-8 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-black font-sans tracking-tight text-slate-800">Expedição Mamíferos & Anfíbios</h2>
        <p className="text-emerald-800 font-bold text-xs mt-1">Inscreva seu cientista mirim para começar a aventura biológica!</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Name input */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-700 flex items-center gap-1.5">
            <User className="w-4 h-4 text-emerald-550 animate-pulse" />
            Qual o seu nome de explorador(a)?
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={20}
            placeholder="Ex: Pedro Silva, Ana Julia..."
            className="w-full px-4 py-3 rounded-2xl bg-white/50 border border-white/60 focus:border-emerald-550 focus:outline-hidden transition-colors text-base font-bold text-slate-800 shadow-3xs placeholder:text-slate-400"
            id="input-student-name"
          />
          {error && <p className="text-red-550 text-xs font-bold">{error}</p>}
        </div>

        {/* Avatar Chooser */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-slate-700">
            Escolha seu Mascote Companheiro:
          </label>
          <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
            {AVATARS.map((av) => (
              <button
                key={av.emoji}
                type="button"
                onClick={() => selectAvatar(av.emoji)}
                className={`flex flex-col items-center justify-center p-2 rounded-2xl border transition-all active:scale-95 ${
                  selectedAvatar === av.emoji
                    ? 'border-emerald-450 bg-white/80 text-emerald-900 scale-103 shadow-md'
                    : 'border-white/30 bg-white/20 hover:bg-white/40 hover:border-white/60 text-slate-600'
                }`}
                title={av.label}
                id={`avatar-btn-${av.emoji}`}
              >
                <span className="text-3xl mb-1 filter drop-shadow-xs">{av.emoji}</span>
                <span className="text-[10px] font-black text-slate-600 truncate w-full text-center">{av.label.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* School selection */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-slate-700 flex items-center gap-1.5">
            <School className="w-4 h-4 text-emerald-550" />
            Qual a sua escola? (Para o Ranking Global)
          </label>
          <select
            value={school}
            onChange={(e) => handleSchoolChange(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl bg-white/50 border border-white/60 focus:border-emerald-550 focus:outline-hidden text-sm text-slate-800 font-bold shadow-3xs"
            id="school-dropdown"
          >
            <option value="">-- Selecione uma escola --</option>
            {PRESET_SCHOOLS.map((col) => (
              <option key={col} value={col}>
                {col}
              </option>
            ))}
            <option value="Outra">Outra Escola...</option>
          </select>

          {school === 'Outra' && (
            <input
              type="text"
              value={customSchool}
              onChange={(e) => setCustomSchool(e.target.value)}
              placeholder="Digite o nome da sua escola"
              maxLength={35}
              className="w-full mt-2 px-4 py-3 rounded-2xl bg-white/50 border border-emerald-300/60 focus:border-emerald-550 focus:outline-hidden text-sm text-slate-800 font-bold animate-fade-in shadow-3xs placeholder:text-slate-400"
              id="input-custom-school"
            />
          )}
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="w-full bg-emerald-555/80 hover:bg-emerald-600 text-white font-extrabold py-4 px-6 rounded-2xl shadow-lg shadow-emerald-700/10 hover:shadow-emerald-700/15 flex items-center justify-center gap-2 border border-white/40 backdrop-blur-xs transition-transform transform active:scale-98 cursor-pointer"
          id="btn-start-expedicao"
        >
          <span>Iniciar Expedição Científica</span>
          <ArrowRight className="w-5 h-5 animate-bounce-horizontal" />
        </button>
      </form>

      <div className="bg-white/30 px-6 py-4 border-t border-white/40 text-center backdrop-blur-xs">
        <p className="text-[11px] text-slate-500 flex items-center justify-center gap-1 font-mono uppercase tracking-wider font-extrabold">
          ⏱️ Temporizador Ativo: 30 Minutos de desafio!
        </p>
      </div>
    </div>
  );
}
