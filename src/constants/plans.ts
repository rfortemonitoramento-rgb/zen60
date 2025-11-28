import { SubscriptionPlan } from '../types';

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'monthly',
    name: 'Plano Mensal',
    price: 9.90,
    interval: 'month',
    features: [
      'Áudios ilimitados',
      'Pausas personalizadas VIP',
      'Relaxamentos de 3 minutos',
      'Mudanças de humor monitoradas',
      'Relatórios semanais',
      'Sons exclusivos',
      'Download offline',
      'Suporte prioritário',
    ],
  },
  {
    id: 'yearly',
    name: 'Plano Anual',
    price: 79.00,
    interval: 'year',
    popular: true,
    features: [
      'Áudios ilimitados',
      'Pausas personalizadas VIP',
      'Relaxamentos de 3 minutos',
      'Mudanças de humor monitoradas',
      'Relatórios semanais',
      'Sons exclusivos',
      'Download offline',
      'Suporte prioritário',
      '2 meses grátis',
      'Acesso antecipado a novos recursos',
    ],
  },
];

export const FREE_FEATURES = [
  '3 pausas guiadas por dia',
  'Conteúdo básico',
  'Estatísticas simples',
];
