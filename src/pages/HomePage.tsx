import { useState } from 'react';
import { useUserStore } from '../stores/userStore';
import { EmotionSelector } from '../components/features/EmotionSelector';
import { PauseCard } from '../components/features/PauseCard';
import { EmotionType, Pause } from '../types';
import { PAUSES, getRecommendedPauses } from '../constants/pauses';
import { Sparkles } from 'lucide-react';

interface HomePageProps {
  onStartPause: (pause: Pause, emotion: EmotionType) => void;
}

export const HomePage = ({ onStartPause }: HomePageProps) => {
  const { profile } = useUserStore();
  const [selectedEmotion, setSelectedEmotion] = useState<EmotionType | undefined>();

  const recommendedPauses = selectedEmotion
    ? getRecommendedPauses(selectedEmotion, profile?.isPremium || false)
    : PAUSES.filter((p) => !p.isPremium || profile?.isPremium);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  return (
    <div className="pb-24">
      <div className="container mx-auto px-4 space-y-8">
        {/* Greeting */}
        <div className="pt-24 pb-8 text-center space-y-2">
          <h1 className="text-3xl font-display font-bold">
            {getGreeting()}, {profile?.name}
          </h1>
          <p className="text-muted-foreground">
            Como você está se sentindo agora?
          </p>
        </div>

        {/* Emotion Selector */}
        <div className="zen-card p-6">
          <EmotionSelector
            selected={selectedEmotion}
            onSelect={setSelectedEmotion}
            label="Como você está?"
          />
        </div>

        {/* Quick Start Button */}
        {selectedEmotion && recommendedPauses.length > 0 && (
          <button
            onClick={() => onStartPause(recommendedPauses[0], selectedEmotion)}
            className="w-full zen-button py-6 text-lg animate-fadeIn"
          >
            Fazer meu Minuto Agora
          </button>
        )}

        {/* Recommended Pauses */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-display font-semibold">
              {selectedEmotion ? 'Recomendado para você' : 'Sougamtes'}
            </h2>
          </div>

          <div className="space-y-4">
            {recommendedPauses.map((pause) => (
              <PauseCard
                key={pause.id}
                pause={pause}
                onStart={() => selectedEmotion && onStartPause(pause, selectedEmotion)}
                isPremium={profile?.isPremium}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
