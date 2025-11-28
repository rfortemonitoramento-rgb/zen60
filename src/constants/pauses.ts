import { Pause } from '../types';

export const PAUSES: Pause[] = [
  {
    id: '1',
    title: 'Minuto Anti-Estresse',
    description: 'Respire fundo e libere a tensão',
    category: 'breathing',
    duration: 60,
    audioUrl: '/audio/anti-stress.mp3',
    textContent: `Feche os olhos suavemente. 
    
Inspire profundamente pelo nariz contando até 4.
Segure o ar por 4 segundos.
Expire lentamente pela boca contando até 6.

Sinta seu corpo relaxando a cada respiração.
Solte os ombros, relaxe o rosto.

Continue respirando suavemente.
Você está no controle.`,
    isPremium: false,
    emotions: ['anxious', 'tense'],
  },
  {
    id: '2',
    title: 'Minuto Motivação',
    description: 'Recarregue suas energias',
    category: 'motivation',
    duration: 60,
    audioUrl: '/audio/motivation.mp3',
    textContent: `Você é capaz.
Você é forte.

Inspire confiança.
Expire dúvidas.

Cada desafio é uma oportunidade.
Você está evoluindo a cada dia.

Visualize seu sucesso.
Sinta a energia fluindo.

Você tem tudo que precisa dentro de você.`,
    isPremium: false,
    emotions: ['tired', 'unfocused'],
  },
  {
    id: '3',
    title: 'Minuto Foco para Trabalhar',
    description: 'Concentre-se no que importa',
    category: 'focus',
    duration: 60,
    audioUrl: '/audio/focus.mp3',
    textContent: `Respire fundo e centre sua atenção.

Sua mente está clara.
Seu foco está afiado.

Afaste as distrações.
Priorize o essencial.

Inspire clareza.
Expire confusão.

Você está presente.
Você está focado.
Você está pronto.`,
    isPremium: false,
    emotions: ['unfocused', 'irritated'],
  },
  {
    id: '4',
    title: 'Relaxamento Profundo VIP',
    description: 'Técnica avançada de relaxamento',
    category: 'meditation',
    duration: 60,
    audioUrl: '/audio/deep-relaxation.mp3',
    textContent: `Feche os olhos e mergulhe em paz.

Imagine uma luz suave envolvendo você.
Sinta cada músculo relaxando.

Da cabeça aos pés, solte toda tensão.
Sua mente está tranquila como um lago.

Permaneça neste estado de calma.
Você está completamente relaxado.`,
    isPremium: true,
    emotions: ['anxious', 'tired', 'irritated'],
  },
  {
    id: '5',
    title: 'Alongamento Express',
    description: 'Movimente o corpo e libere tensões',
    category: 'stretching',
    duration: 60,
    audioUrl: '/audio/stretching.mp3',
    textContent: `Levante-se suavemente.

Estique os braços para cima.
Sinta seu corpo se alongando.

Role os ombros para trás.
Gire o pescoço gentilmente.

Incline-se para os lados.
Respire profundamente.

Seu corpo agradece por esse cuidado.`,
    isPremium: true,
    emotions: ['tired', 'tense'],
  },
];

export const getRecommendedPauses = (
  emotion: string,
  isPremium: boolean
): Pause[] => {
  return PAUSES.filter(
    (pause) =>
      pause.emotions.includes(emotion as any) &&
      (!pause.isPremium || isPremium)
  );
};
