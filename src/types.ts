export interface Animal {
  id: string;
  name: string;
  scientificName: string;
  className: 'Mamífero' | 'Anfíbio';
  habitat: 'terrestre' | 'aquatico' | 'semi-aquatico';
  habitatLabel: string;
  description: string;
  curiosity: string;
  diet: string;
  averageSize: string;
  funFactExtra: string;
  emoji: string;
  color: string;
}

export interface Stamp {
  id: string;
  title: string;
  description: string;
  iconName: string; // references lucide icons
  color: string;
  textColor: string;
  borderColor: string;
  pointsRequired: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badgeColor: string;
  unlocked: boolean;
  progress: number;
  maxProgress: number;
  condition: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  avatar: string;
  school: string;
  score: number;
  timeSpent: string;
  isCurrentUser?: boolean;
}

export interface StudentProfile {
  name: string;
  avatar: string; // Emoji representing avatar
  xp: number;
  correctAnswers: number;
  wrongAnswers: number;
  currentPhase: number;
  completedAt: string | null;
}
