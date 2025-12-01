import { Pause } from '../types';

// URLs de áudios relaxantes gratuitos - EXPANDIDO ✨
const AMBIENT_SOUNDS = {
  // Meditação profunda
  deep_meditation: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3',
  zen_garden: 'https://cdn.pixabay.com/download/audio/2022/03/24/audio_e2c6f84c7a.mp3',
  tibetan_bowls: 'https://cdn.pixabay.com/download/audio/2021/08/04/audio_12b8f6a9c3.mp3',
  
  // Sons da natureza
  forest_birds: 'https://cdn.pixabay.com/download/audio/2022/03/10/audio_c2c2b3f8e8.mp3',
  ocean_waves: 'https://cdn.pixabay.com/download/audio/2021/08/04/audio_0625c1539c.mp3',
  rain_soft: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d1718ab41b.mp3',
  thunderstorm: 'https://cdn.pixabay.com/download/audio/2022/06/07/audio_7e8c3b1f4a.mp3',
  river_flow: 'https://cdn.pixabay.com/download/audio/2022/02/14/audio_f3c7e2b1a9.mp3',
  
  // Música relaxante
  calm_piano: 'https://cdn.pixabay.com/download/audio/2022/08/02/audio_e2c0f4b3b8.mp3',
  ambient_peace: 'https://cdn.pixabay.com/download/audio/2022/06/11/audio_b3c0e4f8c8.mp3',
  soft_guitar: 'https://cdn.pixabay.com/download/audio/2022/04/20/audio_a8c3e1f9d2.mp3',
  
  // Foco e concentração
  focus_music: 'https://cdn.pixabay.com/download/audio/2022/07/15/audio_f3c0e4f8c8.mp3',
  study_lofi: 'https://cdn.pixabay.com/download/audio/2022/05/20/audio_a3c0e4f8c8.mp3',
  white_noise: 'https://cdn.pixabay.com/download/audio/2021/09/12/audio_d7c4e2f1b3.mp3',
  
  // Energia e motivação
  uplifting_beat: 'https://cdn.pixabay.com/download/audio/2022/07/25/audio_c9e2f1b8a4.mp3',
  morning_energy: 'https://cdn.pixabay.com/download/audio/2022/05/10/audio_e1c8f3b9a2.mp3',
  
  // Sono e descanso (Premium)
  sleep_waves: 'https://cdn.pixabay.com/download/audio/2022/04/15/audio_b2c9e1f8a7.mp3',
  night_sounds: 'https://cdn.pixabay.com/download/audio/2022/03/28/audio_f8c2e1b9a3.mp3',
};

export const PAUSES: Pause[] = [
  {
    id: '1',
    title: 'Minuto Anti-Estresse',
    description: 'Respire fundo e libere a tensão',
    category: 'breathing',
    duration: 60,
    audioUrl: AMBIENT_SOUNDS.deep_meditation,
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
    audioUrl: AMBIENT_SOUNDS.uplifting_beat,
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
    audioUrl: AMBIENT_SOUNDS.focus_music,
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
    title: 'Jardim Zen',
    description: 'Encontre paz interior',
    category: 'meditation',
    duration: 60,
    audioUrl: AMBIENT_SOUNDS.zen_garden,
    textContent: `Imagine um jardim zen tranquilo.

Você caminha lentamente por um caminho de pedras.
Ouve o som suave de água corrente.

Sinta a brisa suave no seu rosto.
Observe as flores em volta.

Este é seu lugar de paz.
Você pode voltar aqui sempre que quiser.`,
    isPremium: false,
    emotions: ['anxious', 'tense'],
  },
  {
    id: '5',
    title: 'Ondas do Oceano',
    description: 'Deixe-se levar pela calma',
    category: 'meditation',
    duration: 60,
    audioUrl: AMBIENT_SOUNDS.ocean_waves,
    textContent: `Você está em uma praia tranquila.

Sinta a areia macia sob seus pés.
Ouça o ritmo constante das ondas.

Inspire com a onda que chega.
Expire quando ela se afasta.

Cada onda leva embora sua tensão.
Você está em harmonia com o mar.`,
    isPremium: false,
    emotions: ['tense', 'tired'],
  },
  {
    id: '6',
    title: 'Floresta Encantada',
    description: 'Reconecte-se com a natureza',
    category: 'meditation',
    duration: 60,
    audioUrl: AMBIENT_SOUNDS.forest_birds,
    textContent: `Você está em uma floresta pacífica.

Ouça os pássaros cantando ao seu redor.
Sinta o frescor do ar.

A luz do sol filtra entre as árvores.
Você está envolto pela natureza.

Respire profundamente.
Absorva toda essa energia natural.`,
    isPremium: true,
    emotions: ['anxious', 'unfocused'],
  },
  {
    id: '7',
    title: 'Chuva Relaxante',
    description: 'Deixe a chuva acalmar sua mente',
    category: 'meditation',
    duration: 60,
    audioUrl: AMBIENT_SOUNDS.rain_soft,
    textContent: `Ouça o som suave da chuva.

Cada gota que cai é um pensamento que se vai.
Sua mente está sendo limpa.

Sinta-se protegido e confortável.
A chuva lava todas as preocupações.

Respire em sincronia com a chuva.
Paz interior está aqui.`,
    isPremium: true,
    emotions: ['anxious', 'irritated'],
  },
  {
    id: '8',
    title: 'Alongamento Express',
    description: 'Movimente o corpo e libere tensões',
    category: 'stretching',
    duration: 60,
    audioUrl: AMBIENT_SOUNDS.morning_energy,
    textContent: `Levante-se suavemente.

Estique os braços para cima.
Sinta seu corpo se alongando.

Role os ombros para trás.
Gire o pescoço gentilmente.

Incline-se para os lados.
Respire profundamente.

Seu corpo agradece por esse cuidado.`,
    isPremium: false,
    emotions: ['tired', 'tense'],
  },
  {
    id: '9',
    title: 'Meditação Tibetana VIP',
    description: 'Sons ancestrais de cura',
    category: 'meditation',
    duration: 60,
    audioUrl: AMBIENT_SOUNDS.tibetan_bowls,
    textContent: `Feche os olhos e ouça os sinos tibetanos.

Cada vibração ressoa em seu ser.
Harmonizando corpo e mente.

Sinta as ondas sonoras te envolvendo.
Curando e equilibrando.

Você está em um templo sagrado.
Paz profunda te preenche.`,
    isPremium: true,
    emotions: ['anxious', 'tense', 'tired'],
  },
  {
    id: '10',
    title: 'Sono Profundo Premium',
    description: 'Prepare-se para dormir',
    category: 'meditation',
    duration: 60,
    audioUrl: AMBIENT_SOUNDS.sleep_waves,
    textContent: `Deite-se confortavelmente.

Relaxe completamente o corpo.
Solte cada músculo.

Sua mente está quieta.
Seus pensamentos flutuam e desaparecem.

Você está afundando em paz.
Rendendo-se ao descanso.

Durma bem.`,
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
