import { Achievement } from '../../types';
import { Check, Lock } from 'lucide-react';
import { cn } from '../../lib/utils';

interface AchievementCardProps {
  achievement: Achievement;
  isUnlocked: boolean;
  unlockedAt?: string;
}

export const AchievementCard = ({
  achievement,
  isUnlocked,
  unlockedAt,
}: AchievementCardProps) => {
  return (
    <div
      className={cn(
        'zen-card p-4 transition-all duration-300',
        isUnlocked
          ? 'bg-gradient-zen text-white shadow-lg'
          : 'opacity-60 grayscale'
      )}
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div
          className={cn(
            'w-14 h-14 rounded-full flex items-center justify-center text-2xl shrink-0',
            isUnlocked ? 'bg-white/20' : 'bg-secondary'
          )}
        >
          {isUnlocked ? achievement.icon : '🔒'}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-display font-semibold">
              {achievement.title}
            </h3>
            {isUnlocked && (
              <div className="shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                <Check className="h-4 w-4" />
              </div>
            )}
          </div>

          <p
            className={cn(
              'text-sm mb-2',
              isUnlocked ? 'text-white/90' : 'text-muted-foreground'
            )}
          >
            {achievement.description}
          </p>

          <div className="flex items-center gap-3 text-xs">
            {/* XP Reward */}
            <div
              className={cn(
                'zen-badge',
                isUnlocked
                  ? 'bg-white/20 text-white border-white/30'
                  : 'bg-primary/10 text-primary border-primary/30'
              )}
            >
              +{achievement.xpReward} XP
            </div>

            {/* Category */}
            <div
              className={cn(
                'zen-badge',
                isUnlocked
                  ? 'bg-white/10 text-white/80 border-white/20'
                  : ''
              )}
            >
              {achievement.category === 'streak' && '🔥 Streak'}
              {achievement.category === 'total_pauses' && '📊 Total'}
              {achievement.category === 'consistency' && '⏰ Consistência'}
              {achievement.category === 'variety' && '🎨 Variedade'}
              {achievement.category === 'premium' && '👑 Premium'}
              {achievement.category === 'social' && '📱 Social'}
            </div>

            {/* Unlocked date */}
            {isUnlocked && unlockedAt && (
              <div className="text-white/70 ml-auto">
                {new Date(unlockedAt).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: 'short',
                })}
              </div>
            )}
          </div>

          {/* Requirement */}
          {!isUnlocked && (
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3 w-3" />
              <span>{achievement.requirementDescription}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
