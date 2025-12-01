import { useState, useEffect, useCallback } from 'react';
import {
  generateSpeechUrl,
  isGoogleTTSEnabled,
  VOICE_CONFIGS,
  createSSML,
  generateSpeechSSML,
  base64ToAudioUrl,
} from '../lib/googleTTS';
import { useToast } from './use-toast';

interface UseGoogleTTSOptions {
  voiceType?: keyof typeof VOICE_CONFIGS;
  autoCache?: boolean; // Cachear áudios gerados
  useSSML?: boolean; // Usar SSML para naturalidade
}

interface CachedAudio {
  url: string;
  timestamp: number;
}

// Cache de áudios em memória
const audioCache = new Map<string, CachedAudio>();
const CACHE_DURATION = 1000 * 60 * 60; // 1 hora

export const useGoogleTTS = (options: UseGoogleTTSOptions = {}) => {
  const { voiceType = 'default', autoCache = true, useSSML = true } = options;
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const enabled = isGoogleTTSEnabled();

  // Limpar URL quando componente desmonta
  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  /**
   * Gera áudio a partir de texto
   */
  const speak = useCallback(
    async (text: string) => {
      if (!enabled) {
        toast({
          title: 'Google TTS não configurado',
          description: 'Configure a API Key no arquivo .env',
          variant: 'destructive',
        });
        return null;
      }

      // Verificar cache
      const cacheKey = `${voiceType}:${text}`;
      if (autoCache && audioCache.has(cacheKey)) {
        const cached = audioCache.get(cacheKey)!;
        const age = Date.now() - cached.timestamp;
        
        if (age < CACHE_DURATION) {
          console.log('Using cached audio');
          setAudioUrl(cached.url);
          return cached.url;
        } else {
          // Cache expirado
          audioCache.delete(cacheKey);
        }
      }

      setIsLoading(true);
      setError(null);

      try {
        let url: string;

        if (useSSML) {
          // Usar SSML para melhor naturalidade
          const ssml = createSSML(text);
          const base64Audio = await generateSpeechSSML(ssml, voiceType);
          url = base64ToAudioUrl(base64Audio);
        } else {
          // Texto simples
          url = await generateSpeechUrl(text, voiceType);
        }

        setAudioUrl(url);

        // Cachear
        if (autoCache) {
          audioCache.set(cacheKey, {
            url,
            timestamp: Date.now(),
          });
        }

        return url;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erro ao gerar áudio';
        setError(errorMessage);
        console.error('Google TTS Error:', err);
        
        toast({
          title: 'Erro ao gerar voz',
          description: errorMessage,
          variant: 'destructive',
        });
        
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [enabled, voiceType, autoCache, useSSML, toast]
  );

  /**
   * Cancela e limpa áudio atual
   */
  const cancel = useCallback(() => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }
  }, [audioUrl]);

  /**
   * Limpa cache de áudios
   */
  const clearCache = useCallback(() => {
    audioCache.clear();
    toast({
      title: 'Cache limpo',
      description: 'Áudios em cache foram removidos',
    });
  }, [toast]);

  return {
    speak,
    cancel,
    clearCache,
    isLoading,
    audioUrl,
    error,
    isEnabled: enabled,
    cacheSize: audioCache.size,
  };
};
