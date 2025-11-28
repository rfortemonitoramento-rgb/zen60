import { EmotionType } from '../../types';
import { EMOTIONS } from '../../constants/emotions';
import { cn } from '../../lib/utils';

interface EmotionSelectorProps {
  selected?: EmotionType;
  onSelect: (emotion: EmotionType) => void;
  label?: string;
}

export const EmotionSelector = ({
  selected,
  onSelect,
  label = 'Como você está se sentindo?',
}: EmotionSelectorProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-center">{label}</h3>
      <div className="flex flex-wrap justify-center gap-3">
        {EMOTIONS.map((emotion) => (
          <button
            key={emotion.id}
            onClick={() => onSelect(emotion.id)}
            className={cn(
              'flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-300',
              'border-2 hover:scale-105 active:scale-95',
              selected === emotion.id
                ? 'border-primary bg-primary/10 shadow-lg'
                : 'border-border bg-card hover:border-primary/50'
            )}
            style={{
              borderColor: selected === emotion.id ? emotion.color : undefined,
            }}
          >
            <span className="text-3xl">{emotion.emoji}</span>
            <span className="text-xs font-medium">{emotion.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
