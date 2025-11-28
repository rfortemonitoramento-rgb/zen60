import { Play, Lock } from 'lucide-react';
import { Pause } from '../../types';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

interface PauseCardProps {
  pause: Pause;
  onStart: () => void;
  isPremium?: boolean;
}

export const PauseCard = ({ pause, onStart, isPremium = false }: PauseCardProps) => {
  const isLocked = pause.isPremium && !isPremium;

  return (
    <div
      className={cn(
        'zen-card p-6 space-y-4 hover:shadow-xl transition-all duration-300',
        isLocked && 'opacity-75'
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1 flex-1">
          <h3 className="font-display font-semibold text-lg flex items-center gap-2">
            {pause.title}
            {pause.isPremium && (
              <span className="zen-badge text-xs">VIP</span>
            )}
          </h3>
          <p className="text-sm text-muted-foreground">{pause.description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{pause.duration}s</span>
        <Button
          onClick={onStart}
          disabled={isLocked}
          className="zen-button px-6 py-2"
        >
          {isLocked ? (
            <>
              <Lock className="h-4 w-4 mr-2" />
              Premium
            </>
          ) : (
            <>
              <Play className="h-4 w-4 mr-2" />
              Iniciar
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
