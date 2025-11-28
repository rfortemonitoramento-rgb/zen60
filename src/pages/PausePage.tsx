import { useEffect, useState } from 'react';
import { CircularTimer } from '../components/features/CircularTimer';
import { FeedbackModal } from '../components/features/FeedbackModal';
import { Button } from '../components/ui/button';
import { Pause as PauseIcon, Play, VolumeX, Volume2 } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';
import { useAudio } from '../hooks/useAudio';
import { Pause, EmotionType, FeedbackType } from '../types';

interface PausePageProps {
  pause: Pause;
  emotion: EmotionType;
  onComplete: (feedback: FeedbackType) => void;
}

export const PausePage = ({ pause, emotion, onComplete }: PausePageProps) => {
  const [showFeedback, setShowFeedback] = useState(false);
  const [showText, setShowText] = useState(false);

  const { timeRemaining, isRunning, start, pause: pauseTimer, progress } = useTimer(
    pause.duration,
    () => setShowFeedback(true)
  );

  const { isPlaying, isMuted, play, pause: pauseAudio, toggleMute } = useAudio(
    pause.audioUrl
  );

  useEffect(() => {
    if (isRunning && !isMuted && pause.audioUrl) {
      play();
    } else {
      pauseAudio();
    }
  }, [isRunning, isMuted]);

  const handleTogglePlay = () => {
    if (isRunning) {
      pauseTimer();
    } else {
      start();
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

            <div className="flex justify-center gap-4">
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
                      Sem áudio
                    </>
                  ) : (
                    <>
                      <Volume2 className="h-4 w-4" />
                      Com áudio
                    </>
                  )}
                </Button>
              )}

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
          <div className="zen-card p-4 bg-primary/5 border-primary/20">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Dica:</strong> Respire fundo.
              Sinta o peso sair dos ombros.
            </p>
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
