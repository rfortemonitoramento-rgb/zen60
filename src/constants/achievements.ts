import { Achievement, AchievementCategory } from '../types';

export const ACHIEVEMENTS: Achievement[] = [
  // Streak achievements
  {
    id: 'FIRST_PAUSE',
    code: 'FIRST_PAUSE',
    title: 'Primeira Paz',
    description: 'Complete sua primeira pausa',
    category: 'streak' as AchievementCategory,
    icon: '🌱',
    xpReward: 50,
    requirementValue: 1,
    requirementDescription: 'Complete 1 pausa',
    isHidden: false,
  },
  {
    id: 'STREAK_3',
    code: 'STREAK_3',
    title: 'Compromisso de 3 dias',
    description: 'Mantenha um streak de 3 dias',
    category: 'streak',
    icon: '🔥',
    xpReward: 100,
    requirementValue: 3,
    requirementDescription: 'Streak de 3 dias',
    isHidden: false,
  },
  {
    id: 'STREAK_7',
    code: 'STREAK_7',
    title: 'Semana Zen',
    description: 'Mantenha um streak de 7 dias',
    category: 'streak',
    icon: '⭐',
    xpReward: 200,
    requirementValue: 7,
    requirementDescription: 'Streak de 7 dias',
    isHidden: false,
  },
  {
    id: 'STREAK_30',
    code: 'STREAK_30',
    title: 'Mestre da Consistência',
    description: 'Mantenha um streak de 30 dias',
    category: 'streak',
    icon: '👑',
    xpReward: 500,
    requirementValue: 30,
    requirementDescription: 'Streak de 30 dias',
    isHidden: false,
  },
  {
    id: 'STREAK_100',
    code: 'STREAK_100',
    title: 'Lenda Zen',
    description: 'Mantenha um streak de 100 dias',
    category: 'streak',
    icon: '💎',
    xpReward: 1000,
    requirementValue: 100,
    requirementDescription: 'Streak de 100 dias',
    isHidden: true,
  },

  // Total pauses achievements
  {
    id: 'PAUSES_10',
    code: 'PAUSES_10',
    title: 'Explorador Zen',
    description: 'Complete 10 pausas',
    category: 'total_pauses',
    icon: '🧭',
    xpReward: 100,
    requirementValue: 10,
    requirementDescription: 'Complete 10 pausas',
    isHidden: false,
  },
  {
    id: 'PAUSES_50',
    code: 'PAUSES_50',
    title: 'Praticante Dedicado',
    description: 'Complete 50 pausas',
    category: 'total_pauses',
    icon: '🎯',
    xpReward: 250,
    requirementValue: 50,
    requirementDescription: 'Complete 50 pausas',
    isHidden: false,
  },
  {
    id: 'PAUSES_100',
    code: 'PAUSES_100',
    title: 'Centenário Zen',
    description: 'Complete 100 pausas',
    category: 'total_pauses',
    icon: '💯',
    xpReward: 500,
    requirementValue: 100,
    requirementDescription: 'Complete 100 pausas',
    isHidden: false,
  },
  {
    id: 'PAUSES_500',
    code: 'PAUSES_500',
    title: 'Mestre do Bem-Estar',
    description: 'Complete 500 pausas',
    category: 'total_pauses',
    icon: '🏆',
    xpReward: 1500,
    requirementValue: 500,
    requirementDescription: 'Complete 500 pausas',
    isHidden: true,
  },

  // Minutes achievements
  {
    id: 'MINUTES_60',
    code: 'MINUTES_60',
    title: 'Primeira Hora',
    description: 'Acumule 60 minutos de paz',
    category: 'consistency',
    icon: '⏰',
    xpReward: 100,
    requirementValue: 60,
    requirementDescription: 'Acumule 60 minutos',
    isHidden: false,
  },
  {
    id: 'MINUTES_1000',
    code: 'MINUTES_1000',
    title: 'Mil Minutos Zen',
    description: 'Acumule 1000 minutos de paz',
    category: 'consistency',
    icon: '🌟',
    xpReward: 500,
    requirementValue: 1000,
    requirementDescription: 'Acumule 1000 minutos',
    isHidden: true,
  },

  // Variety achievements
  {
    id: 'VARIETY_5',
    code: 'VARIETY_5',
    title: 'Explorador de Emoções',
    description: 'Experimente 5 pausas diferentes',
    category: 'variety',
    icon: '🎨',
    xpReward: 150,
    requirementValue: 5,
    requirementDescription: 'Experimente 5 pausas diferentes',
    isHidden: false,
  },
  {
    id: 'ALL_EMOTIONS',
    code: 'ALL_EMOTIONS',
    title: 'Mestre Emocional',
    description: 'Complete pausas para todas as emoções',
    category: 'variety',
    icon: '🌈',
    xpReward: 300,
    requirementValue: 5,
    requirementDescription: 'Complete todas as emoções',
    isHidden: false,
  },

  // Special achievements
  {
    id: 'EARLY_BIRD',
    code: 'EARLY_BIRD',
    title: 'Pássaro Matinal',
    description: 'Complete 10 pausas antes das 9h',
    category: 'consistency',
    icon: '🌅',
    xpReward: 200,
    requirementValue: 10,
    requirementDescription: '10 pausas antes das 9h',
    isHidden: false,
  },
  {
    id: 'NIGHT_OWL',
    code: 'NIGHT_OWL',
    title: 'Coruja Noturna',
    description: 'Complete 10 pausas após 21h',
    category: 'consistency',
    icon: '🌙',
    xpReward: 200,
    requirementValue: 10,
    requirementDescription: '10 pausas após 21h',
    isHidden: false,
  },
  {
    id: 'PERFECT_WEEK',
    code: 'PERFECT_WEEK',
    title: 'Semana Perfeita',
    description: 'Complete pelo menos 1 pausa todos os dias da semana',
    category: 'streak',
    icon: '✨',
    xpReward: 300,
    requirementValue: 7,
    requirementDescription: '7 dias consecutivos',
    isHidden: false,
  },

  // Premium achievements
  {
    id: 'PREMIUM_MEMBER',
    code: 'PREMIUM_MEMBER',
    title: 'VIP Zen',
    description: 'Torne-se membro Premium',
    category: 'premium',
    icon: '👑',
    xpReward: 500,
    requirementValue: 1,
    requirementDescription: 'Seja Premium',
    isHidden: false,
  },

  // Social achievements
  {
    id: 'SHARE_FIRST',
    code: 'SHARE_FIRST',
    title: 'Embaixador Zen',
    description: 'Compartilhe sua primeira pausa',
    category: 'social',
    icon: '📱',
    xpReward: 100,
    requirementValue: 1,
    requirementDescription: 'Compartilhe 1 pausa',
    isHidden: false,
  },
];

export const getAchievementsByCategory = (category: AchievementCategory) => {
  return ACHIEVEMENTS.filter((a) => a.category === category);
};

export const getUnlockedAchievements = (userAchievementIds: string[]) => {
  return ACHIEVEMENTS.filter((a) => userAchievementIds.includes(a.id));
};

export const getLockedAchievements = (userAchievementIds: string[]) => {
  return ACHIEVEMENTS.filter(
    (a) => !userAchievementIds.includes(a.id) && !a.isHidden
  );
};
