import { Challenge, ChallengeType } from '../types';

export const CHALLENGES: Challenge[] = [
  // Daily challenges
  {
    id: 'daily-morning',
    title: 'Pausa Matinal',
    description: 'Complete uma pausa antes das 12h',
    type: 'daily' as ChallengeType,
    targetValue: 1,
    xpReward: 50,
    isPremium: false,
    isActive: true,
  },
  {
    id: 'daily-double',
    title: 'Dupla Dose de Paz',
    description: 'Complete 2 pausas hoje',
    type: 'daily',
    targetValue: 2,
    xpReward: 75,
    isPremium: false,
    isActive: true,
  },
  {
    id: 'daily-explorer',
    title: 'Explorador Diário',
    description: 'Experimente uma nova pausa hoje',
    type: 'daily',
    targetValue: 1,
    xpReward: 60,
    isPremium: false,
    isActive: true,
  },

  // Weekly challenges
  {
    id: 'weekly-consistent',
    title: 'Semana Consistente',
    description: 'Complete pelo menos 1 pausa em 5 dias diferentes',
    type: 'weekly' as ChallengeType,
    targetValue: 5,
    xpReward: 200,
    isPremium: false,
    isActive: true,
  },
  {
    id: 'weekly-marathon',
    title: 'Maratona Zen',
    description: 'Acumule 30 minutos de pausas esta semana',
    type: 'weekly',
    targetValue: 30,
    xpReward: 250,
    isPremium: false,
    isActive: true,
  },
  {
    id: 'weekly-premium',
    title: 'Variedade Premium',
    description: 'Experimente 3 pausas premium esta semana',
    type: 'weekly',
    targetValue: 3,
    xpReward: 300,
    isPremium: true,
    isActive: true,
  },

  // Monthly challenges
  {
    id: 'monthly-master',
    title: 'Mestre do Mês',
    description: 'Complete 30 pausas este mês',
    type: 'monthly' as ChallengeType,
    targetValue: 30,
    xpReward: 500,
    isPremium: false,
    isActive: true,
  },
  {
    id: 'monthly-hour',
    title: 'Hora de Paz',
    description: 'Acumule 60 minutos de pausas este mês',
    type: 'monthly',
    targetValue: 60,
    xpReward: 400,
    isPremium: false,
    isActive: true,
  },
  {
    id: 'monthly-explorer',
    title: 'Explorador Total',
    description: 'Experimente todas as categorias de pausas',
    type: 'monthly',
    targetValue: 8,
    xpReward: 600,
    isPremium: false,
    isActive: true,
  },
];

export const getDailyChallenges = () => {
  return CHALLENGES.filter((c) => c.type === 'daily' && c.isActive);
};

export const getWeeklyChallenges = () => {
  return CHALLENGES.filter((c) => c.type === 'weekly' && c.isActive);
};

export const getMonthlyChallenges = () => {
  return CHALLENGES.filter((c) => c.type === 'monthly' && c.isActive);
};

export const getAvailableChallenges = (isPremium: boolean) => {
  return CHALLENGES.filter((c) => c.isActive && (!c.isPremium || isPremium));
};
