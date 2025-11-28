import { useState } from 'react';
import { FeedbackType } from '../../types';
import { Button } from '../ui/button';
import { Smile, Meh, Frown, Share2 } from 'lucide-react';

interface FeedbackModalProps {
  onFeedback: (feedback: FeedbackType) => void;
  onShare?: () => void;
}

export const FeedbackModal = ({ onFeedback, onShare }: FeedbackModalProps) => {
  const [selected, setSelected] = useState<FeedbackType | null>(null);

  const feedbackOptions: {
    type: FeedbackType;
    label: string;
    icon: typeof Smile;
    color: string;
  }[] = [
    { type: 'better', label: 'Melhor', icon: Smile, color: 'text-green-500' },
    { type: 'same', label: 'Igual', icon: Meh, color: 'text-yellow-500' },
    { type: 'tense', label: 'Ainda tenso', icon: Frown, color: 'text-orange-500' },
  ];

  const handleSelect = (type: FeedbackType) => {
    setSelected(type);
    setTimeout(() => {
      onFeedback(type);
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className="zen-card max-w-md w-full mx-4 p-8 space-y-6 animate-fadeIn">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-display font-bold">
            Pausa concluída! 🎉
          </h2>
          <p className="text-muted-foreground">Como você está se sentindo agora?</p>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {feedbackOptions.map((option) => {
            const Icon = option.icon;
            return (
              <button
                key={option.type}
                onClick={() => handleSelect(option.type)}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-300 hover:scale-105 active:scale-95 ${
                  selected === option.type
                    ? 'border-primary bg-primary/10 shadow-lg'
                    : 'border-border bg-card hover:border-primary/50'
                }`}
              >
                <Icon className={`h-12 w-12 ${option.color}`} />
                <span className="text-sm font-medium">{option.label}</span>
              </button>
            );
          })}
        </div>

        {onShare && (
          <Button
            onClick={onShare}
            variant="outline"
            className="w-full"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Compartilhar conquista
          </Button>
        )}
      </div>
    </div>
  );
};
