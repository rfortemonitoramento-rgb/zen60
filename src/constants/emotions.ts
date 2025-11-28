import { EmotionType } from '../types';

export const EMOTIONS: {
  id: EmotionType;
  label: string;
  emoji: string;
  color: string;
}[] = [
  {
    id: 'anxious',
    label: 'Ansioso',
    emoji: '😰',
    color: 'hsl(174, 65%, 41%)',
  },
  {
    id: 'tired',
    label: 'Cansado',
    emoji: '😴',
    color: 'hsl(45, 70%, 65%)',
  },
  {
    id: 'irritated',
    label: 'Irritado',
    emoji: '😤',
    color: 'hsl(25, 95%, 75%)',
  },
  {
    id: 'unfocused',
    label: 'Sem Foco',
    emoji: '😵',
    color: 'hsl(250, 55%, 75%)',
  },
  {
    id: 'calm',
    label: 'Calmo',
    emoji: '😌',
    color: 'hsl(162, 73%, 74%)',
  },
];
