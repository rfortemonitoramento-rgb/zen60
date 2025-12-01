// Google Cloud Text-to-Speech Integration
// Documentação: https://cloud.google.com/text-to-speech/docs

interface GoogleTTSConfig {
  apiKey?: string;
  voice: {
    languageCode: string;
    name: string;
    ssmlGender?: 'FEMALE' | 'MALE' | 'NEUTRAL';
  };
  audioConfig: {
    audioEncoding: 'MP3' | 'LINEAR16' | 'OGG_OPUS';
    pitch?: number; // -20.0 to 20.0
    speakingRate?: number; // 0.25 to 4.0
    volumeGainDb?: number; // -96.0 to 16.0
  };
}

// Configurações por tipo de pausa
export const VOICE_CONFIGS: Record<string, GoogleTTSConfig['voice']> = {
  meditation: {
    languageCode: 'pt-BR',
    name: 'pt-BR-Wavenet-A', // Voz feminina neural suave
    ssmlGender: 'FEMALE',
  },
  motivation: {
    languageCode: 'pt-BR',
    name: 'pt-BR-Wavenet-C', // Voz feminina energética
    ssmlGender: 'FEMALE',
  },
  focus: {
    languageCode: 'pt-BR',
    name: 'pt-BR-Wavenet-B', // Voz masculina confiante
    ssmlGender: 'MALE',
  },
  default: {
    languageCode: 'pt-BR',
    name: 'pt-BR-Wavenet-A',
    ssmlGender: 'FEMALE',
  },
};

export const AUDIO_CONFIGS: Record<string, GoogleTTSConfig['audioConfig']> = {
  meditation: {
    audioEncoding: 'MP3',
    pitch: -3.0, // Tom mais baixo (relaxante)
    speakingRate: 0.75, // Mais devagar
    volumeGainDb: 0.0,
  },
  motivation: {
    audioEncoding: 'MP3',
    pitch: 0.0, // Tom normal
    speakingRate: 1.0, // Velocidade normal
    volumeGainDb: 2.0, // Volume maior
  },
  focus: {
    audioEncoding: 'MP3',
    pitch: -1.0, // Tom levemente baixo
    speakingRate: 0.9, // Levemente devagar
    volumeGainDb: 0.0,
  },
  default: {
    audioEncoding: 'MP3',
    pitch: -2.0,
    speakingRate: 0.85,
    volumeGainDb: 0.0,
  },
};

/**
 * Gera áudio usando Google Cloud Text-to-Speech
 * @param text - Texto para sintetizar
 * @param voiceType - Tipo de voz (meditation, motivation, focus)
 * @returns Base64 encoded MP3 audio
 */
export async function generateSpeech(
  text: string,
  voiceType: keyof typeof VOICE_CONFIGS = 'default'
): Promise<string> {
  // Verifica se a API Key está configurada
  const apiKey = import.meta.env.VITE_GOOGLE_TTS_API_KEY;

  if (!apiKey) {
    throw new Error(
      'Google TTS API Key não configurada. Configure VITE_GOOGLE_TTS_API_KEY no .env'
    );
  }

  const voice = VOICE_CONFIGS[voiceType] || VOICE_CONFIGS.default;
  const audioConfig = AUDIO_CONFIGS[voiceType] || AUDIO_CONFIGS.default;

  try {
    const response = await fetch(
      `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          input: { text },
          voice,
          audioConfig,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      console.error('Google TTS Error:', error);
      throw new Error(error.error?.message || 'Erro ao gerar áudio');
    }

    const data = await response.json();
    return data.audioContent; // Base64 audio
  } catch (error) {
    console.error('Error generating speech:', error);
    throw error;
  }
}

/**
 * Converte base64 audio para Blob URL
 * @param base64Audio - Base64 encoded audio
 * @returns Blob URL
 */
export function base64ToAudioUrl(base64Audio: string): string {
  const binaryString = atob(base64Audio);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: 'audio/mp3' });
  return URL.createObjectURL(blob);
}

/**
 * Gera e retorna URL de áudio pronto para usar
 * @param text - Texto para sintetizar
 * @param voiceType - Tipo de voz
 * @returns Audio URL
 */
export async function generateSpeechUrl(
  text: string,
  voiceType: keyof typeof VOICE_CONFIGS = 'default'
): Promise<string> {
  const base64Audio = await generateSpeech(text, voiceType);
  return base64ToAudioUrl(base64Audio);
}

/**
 * Verifica se Google TTS está configurado
 */
export function isGoogleTTSEnabled(): boolean {
  return !!import.meta.env.VITE_GOOGLE_TTS_API_KEY;
}

/**
 * Gera áudio com SSML (controle avançado)
 * @param ssml - SSML markup
 * @param voiceType - Tipo de voz
 */
export async function generateSpeechSSML(
  ssml: string,
  voiceType: keyof typeof VOICE_CONFIGS = 'default'
): Promise<string> {
  const apiKey = import.meta.env.VITE_GOOGLE_TTS_API_KEY;

  if (!apiKey) {
    throw new Error('Google TTS API Key não configurada');
  }

  const voice = VOICE_CONFIGS[voiceType] || VOICE_CONFIGS.default;
  const audioConfig = AUDIO_CONFIGS[voiceType] || AUDIO_CONFIGS.default;

  const response = await fetch(
    `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        input: { ssml }, // SSML instead of text
        voice,
        audioConfig,
      }),
    }
  );

  const data = await response.json();
  return data.audioContent;
}

// Exemplo de SSML para pausas mais naturais
export function createSSML(text: string): string {
  // Adiciona pausas naturais após pontos finais e quebras de linha
  const enhanced = text
    .replace(/\.\s+/g, '.<break time="800ms"/>')
    .replace(/\n\n/g, '<break time="1.5s"/>')
    .replace(/\n/g, '<break time="600ms"/>');

  return `<speak>${enhanced}</speak>`;
}
