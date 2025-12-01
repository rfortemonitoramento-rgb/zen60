import { Challenge, ChallengeStatus } from '../../types';
import { Clock, Trophy, Crown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Progress } from '../ui/progress';

interface ChallengeCardProps {
  challenge: Challenge;
  currentProgress?: number;
  status?: ChallengeStatus;
}

export const ChallengeCard = ({
  challenge,
  currentProgress = 0,
  status = 'active',
}: ChallengeCardProps) => {
  const progressPercent = Math.min(
    (currentProgress / challenge.targetValue) * 100,
    100
  );

  const isCompleted = status === 'completed';
  const isExpired = status === 'expired';

  return (
    <div
      className={cn(
        'zen-card p-4 transition-all duration-300',
        isCompleted && 'bg-primary/5 border-primary',
        isExpired && 'opacity-50'
      )}
    >
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display font-semibold">
                {challenge.title}
              </h3>
              {challenge.isPremium && (
                <Crown className="h-4 w-4 text-primary" />
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {challenge.description}
            </p>
          </div>

          {/* Type badge */}
          <div className="zen-badge shrink-0">
            {challenge.type === 'daily' && (
              <>
                <Clock className="h-3 w-3" />
                Diário
              </>
            )}
            {challenge.type === 'weekly' && (
              <>
                <Clock className="h-3 w-3" />
                Semanal
              </>
            )}
            {challenge.type === 'monthly' && (
              <>
                <Clock className="h-3 w-3" />
                Mensal
              </>
            )}
          </div>
        </div>

        {/* Progress */}
        {!isCompleted && !isExpired && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progresso</span>
              <span className="font-medium">
                {currentProgress} / {challenge.targetValue}
              </span>
            </div>
            <Progress value={progressPercent} className="h-2" />
          </div>
        )}

        {/* Status */}
        {isCompleted && (
          <div className="flex items-center gap-2 text-sm text-primary">
            <Trophy className="h-4 w-4" />
            <span className="font-medium">Desafio concluído!</span>
          </div>
        )}

        {isExpired && (
          <div className="text-sm text-muted-foreground">
            Desafio expirado
          </div>
        )}

        {/* Reward */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="text-sm text-muted-foreground">
            Recompensa
          </div>
          <div className="zen-badge bg-primary/10 text-primary border-primary/30">
            +{challenge.xpReward} XP
          </div>
        </div>
      </div>
    </div>
  );
};
