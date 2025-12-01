import { useState, useEffect, useCallback } from 'react';

interface TTSOptions {
  rate?: number; // 0.1 to 10
  pitch?: number; // 0 to 2
  volume?: number; // 0 to 1
  lang?: string;
}

export const useTextToSpeech = (options: TTSOptions = {}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      setIsSupported(true);
      
      // Load voices
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);
      };

      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const speak = useCallback((text: string, customOptions?: TTSOptions) => {
    if (!isSupported) {
      console.warn('Text-to-Speech not supported');
      return;
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Settings
    utterance.rate = customOptions?.rate || options.rate || 0.85; // Slower for relaxation
    utterance.pitch = customOptions?.pitch || options.pitch || 0.9; // Lower pitch
    utterance.volume = customOptions?.volume || options.volume || 0.8;
    utterance.lang = customOptions?.lang || options.lang || 'pt-BR';

    // Find best Portuguese voice
    const portugueseVoice = voices.find(
      (v) => v.lang.startsWith('pt-BR') || v.lang.startsWith('pt')
    );
    if (portugueseVoice) {
      utterance.voice = portugueseVoice;
    }

    // Events
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [isSupported, voices, options]);

  const pause = useCallback(() => {
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
    }
  }, []);

  const resume = useCallback(() => {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  }, []);

  const cancel = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  return {
    speak,
    pause,
    resume,
    cancel,
    isSpeaking,
    isSupported,
    voices,
  };
};
