import { UserStats } from '../../types';
import { Sparkles } from 'lucide-react';
import { Progress } from '../ui/progress';

interface LevelProgressProps {
  stats: UserStats;
}

export const LevelProgress = ({ stats }: LevelProgressProps) => {
  const progressPercent = (stats.xp / stats.xpToNextLevel) * 100;

  return (
    <div className="zen-card p-6 bg-gradient-zen text-white">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
            <Sparkles className="h-8 w-8" />
          </div>
          <div>
            <div className="text-sm text-white/80">Nível</div>
            <div className="text-3xl font-display font-bold">
              {stats.level}
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="text-sm text-white/80">XP Total</div>
          <div className="text-2xl font-display font-bold">
            {stats.xp.toLocaleString('pt-BR')}
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm text-white/90">
          <span>Progresso para Nível {stats.level + 1}</span>
          <span>
            {stats.xp} / {stats.xpToNextLevel} XP
          </span>
        </div>
        <Progress
          value={progressPercent}
          className="h-3 bg-white/20"
        />
      </div>

      <div className="mt-4 pt-4 border-t border-white/20 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold">{stats.achievementsUnlocked}</div>
          <div className="text-xs text-white/70">Conquistas</div>
        </div>
        <div>
          <div className="text-2xl font-bold">{stats.currentStreak}</div>
          <div className="text-xs text-white/70">Dias seguidos</div>
        </div>
        <div>
          <div className="text-2xl font-bold">{stats.totalPauses}</div>
          <div className="text-xs text-white/70">Total pausas</div>
        </div>
      </div>
    </div>
  );
};
