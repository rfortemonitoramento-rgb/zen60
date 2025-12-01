import { useEffect, useState } from 'react';
import { CircularTimer } from '../components/features/CircularTimer';
import { FeedbackModal } from '../components/features/FeedbackModal';
import { Button } from '../components/ui/button';
import { Pause as PauseIcon, Play, VolumeX, Volume2, Mic } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';
import { useAudio } from '../hooks/useAudio';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { useGoogleTTS } from '../hooks/useGoogleTTS';
import { isGoogleTTSEnabled } from '../lib/googleTTS';
import { Pause, EmotionType, FeedbackType } from '../types';
import { useToast } from '../hooks/use-toast';

interface PausePageProps {
  pause: Pause;
  emotion: EmotionType;
  onComplete: (feedback: FeedbackType) => void;
}

export const PausePage = ({ pause, emotion, onComplete }: PausePageProps) => {
  const [showFeedback, setShowFeedback] = useState(false);
  const [showText, setShowText] = useState(false);
  const [useVoiceGuide, setUseVoiceGuide] = useState(false);
  const { toast } = useToast();

  const { timeRemaining, isRunning, start, pause: pauseTimer, progress } = useTimer(
    pause.duration,
    () => setShowFeedback(true)
  );

  const { isPlaying, isMuted, play, pause: pauseAudio, toggleMute } = useAudio(
    pause.audioUrl
  );

  // Text-to-Speech nativo do navegador (fallback)
  const { speak, cancel, isSpeaking, isSupported } = useTextToSpeech({
    rate: 0.75,
    pitch: 0.85,
    volume: 0.9,
  });

  // Google Cloud TTS (se configurado)
  const googleTTS = useGoogleTTS({
    voiceType: pause.category === 'motivation' ? 'motivation' : 
               pause.category === 'focus' ? 'focus' : 'meditation',
    autoCache: true,
    useSSML: true,
  });

  const hasGoogleTTS = isGoogleTTSEnabled();

  useEffect(() => {
    if (isRunning) {
      // Play background music
      if (!isMuted && pause.audioUrl) {
        play();
      }
      
      // Start voice guide if enabled
      if (useVoiceGuide) {
        if (hasGoogleTTS) {
          // Usar Google TTS (voz mais realista)
          googleTTS.speak(pause.textContent).then((url) => {
            if (url) {
              const audio = new Audio(url);
              audio.play();
            }
          });
        } else if (isSupported) {
          // Fallback para TTS do navegador
          speak(pause.textContent);
        }
      }
    } else {
      pauseAudio();
      cancel();
      if (hasGoogleTTS) {
        googleTTS.cancel();
      }
    }
  }, [isRunning, isMuted, useVoiceGuide]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      pauseAudio();
      cancel();
      if (hasGoogleTTS) {
        googleTTS.cancel();
      }
    };
  }, []);

  const handleTogglePlay = () => {
    if (isRunning) {
      pauseTimer();
    } else {
      start();
      
      // Show TTS info on first use
      if (useVoiceGuide && isSupported) {
        toast({
          title: '🎙️ Guia de voz ativado',
          description: 'Ouça as instruções relaxantes',
        });
      }
    }
  };

  const handleToggleVoiceGuide = () => {
    if (!hasGoogleTTS && !isSupported) {
      toast({
        title: 'Voz não disponível',
        description: 'Configure Google TTS ou use navegador compatível',
        variant: 'destructive',
      });
      return;
    }
    
    setUseVoiceGuide(!useVoiceGuide);
    
    if (!useVoiceGuide) {
      const voiceType = hasGoogleTTS ? 'Google Cloud (Premium)' : 'Navegador (Gratuita)';
      toast({
        title: `🎙️ Guia de voz ativado`,
        description: `Voz: ${voiceType}`,
      });
    }
  };

  const handleShare = () => {
    const text = `Acabei de completar uma pausa de bem-estar no Zen60! 🧘‍♀️ #Zen60 #BemEstar`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zen-turquoise/10 to-zen-mint/10 flex items-center justify-center p-4">
      <div className="max-w-lg w-full space-y-8">
        {/* Background Animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-zen-mint/20 rounded-full blur-3xl animate-wave" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-zen-lavender/20 rounded-full blur-3xl animate-wave animate-delay-100" />
        </div>

        {/* Content */}
        <div className="relative space-y-8 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-display font-bold">{pause.title}</h1>
            <p className="text-muted-foreground">{pause.description}</p>
          </div>

          {/* Timer */}
          <div className="flex justify-center">
            <CircularTimer
              timeRemaining={timeRemaining}
              totalTime={pause.duration}
              size={240}
            />
          </div>

          {/* Text Content */}
          {showText && (
            <div className="zen-card p-6 max-h-64 overflow-y-auto animate-fadeIn">
              <pre className="text-sm font-sans whitespace-pre-wrap text-left">
                {pause.textContent}
              </pre>
            </div>
          )}

          {/* Controls */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-center gap-4">
              <Button
                onClick={handleTogglePlay}
                size="lg"
                className="zen-button w-32"
              >
                {isRunning ? (
                  <>
                    <PauseIcon className="h-5 w-5 mr-2" />
                    Pausar
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 mr-2" />
                    {timeRemaining === pause.duration ? 'Iniciar' : 'Continuar'}
                  </>
                )}
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {/* Background music toggle */}
              {pause.audioUrl && (
                <Button
                  onClick={toggleMute}
                  variant="outline"
                  size="sm"
                  className="gap-2"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="h-4 w-4" />
                      Música: OFF
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" />
                      Música: ON
                    </>
                  )}
                </Button>
              )}

              {/* Voice guide toggle */}
              <Button
                onClick={handleToggleVoiceGuide}
                variant={useVoiceGuide ? 'default' : 'outline'}
                size="sm"
                className="gap-2"
                disabled={googleTTS.isLoading}
              >
                <Mic className="h-4 w-4" />
                {googleTTS.isLoading ? 'Carregando...' : `Voz: ${useVoiceGuide ? 'ON' : 'OFF'}`}
                {hasGoogleTTS && <span className="text-xs opacity-70">✨</span>}
              </Button>

              {/* Show text toggle */}
              <Button
                onClick={() => setShowText(!showText)}
                variant="outline"
                size="sm"
              >
                {showText ? 'Ocultar texto' : 'Mostrar texto'}
              </Button>
            </div>
          </div>

          {/* Instructions */}
          <div className="zen-card p-4 bg-primary/5 border-primary/20 space-y-2">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Dica:</strong> Respire fundo.
              Sinta o peso sair dos ombros.
            </p>
            {hasGoogleTTS ? (
              <p className="text-xs text-muted-foreground">
                ✨ <strong>Voz Premium:</strong> Google Cloud TTS ativado (ultra realista)
              </p>
            ) : isSupported ? (
              <p className="text-xs text-muted-foreground">
                💡 Ative o "Guia de Voz" para ouvir as instruções narradas
              </p>
            ) : (
              <p className="text-xs text-muted-foreground">
                ℹ️ Configure Google TTS para voz profissional (ver documentação)
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Feedback Modal */}
      {showFeedback && (
        <FeedbackModal onFeedback={onComplete} onShare={handleShare} />
      )}
    </div>
  );
};
