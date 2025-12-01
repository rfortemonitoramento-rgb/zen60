import { useState } from 'react';
import { useUserStore } from '../stores/userStore';
import { AchievementCard } from '../components/features/AchievementCard';
import { LevelProgress } from '../components/features/LevelProgress';
import { ACHIEVEMENTS } from '../constants/achievements';
import { AchievementCategory } from '../types';
import { Trophy, Lock } from 'lucide-react';
import { cn } from '../lib/utils';

export const AchievementsPage = () => {
  const { stats } = useUserStore();
  const [selectedCategory, setSelectedCategory] = useState<
    AchievementCategory | 'all'
  >('all');

  // Simular conquistas desbloqueadas baseado nas stats
  // Em produção, isso virá do banco de dados
  const unlockedAchievementIds = [
    stats && stats.totalPauses >= 1 ? 'FIRST_PAUSE' : null,
    stats && stats.currentStreak >= 3 ? 'STREAK_3' : null,
    stats && stats.currentStreak >= 7 ? 'STREAK_7' : null,
    stats && stats.totalPauses >= 10 ? 'PAUSES_10' : null,
  ].filter(Boolean) as string[];

  const filteredAchievements =
    selectedCategory === 'all'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === selectedCategory);

  const unlockedCount = ACHIEVEMENTS.filter((a) =>
    unlockedAchievementIds.includes(a.id)
  ).length;

  const categories: { value: AchievementCategory | 'all'; label: string; icon: string }[] = [
    { value: 'all', label: 'Todas', icon: '🏆' },
    { value: 'streak', label: 'Sequência', icon: '🔥' },
    { value: 'total_pauses', label: 'Total', icon: '📊' },
    { value: 'consistency', label: 'Consistência', icon: '⏰' },
    { value: 'variety', label: 'Variedade', icon: '🎨' },
    { value: 'premium', label: 'Premium', icon: '👑' },
    { value: 'social', label: 'Social', icon: '📱' },
  ];

  if (!stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Carregando...</p>
      </div>
    );
  }

  return (
    <div className="pb-24">
      <div className="container mx-auto px-4 space-y-6">
        {/* Header */}
        <div className="pt-24 pb-8 text-center space-y-2">
          <Trophy className="h-12 w-12 mx-auto text-primary" />
          <h1 className="text-3xl font-display font-bold">Conquistas</h1>
          <p className="text-muted-foreground">
            {unlockedCount} de {ACHIEVEMENTS.length} desbloqueadas
          </p>
        </div>

        {/* Level Progress */}
        <LevelProgress stats={stats} />

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={cn(
                'zen-badge whitespace-nowrap transition-all duration-300',
                selectedCategory === cat.value
                  ? 'bg-primary text-white border-primary'
                  : 'hover:border-primary/50'
              )}
            >
              <span className="mr-1">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="space-y-3">
          {/* Unlocked */}
          {filteredAchievements
            .filter((a) => unlockedAchievementIds.includes(a.id))
            .map((achievement) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                isUnlocked={true}
                unlockedAt={new Date().toISOString()}
              />
            ))}

          {/* Locked */}
          {filteredAchievements
            .filter(
              (a) =>
                !unlockedAchievementIds.includes(a.id) && !a.isHidden
            )
            .map((achievement) => (
              <AchievementCard
                key={achievement.id}
                achievement={achievement}
                isUnlocked={false}
              />
            ))}
        </div>

        {/* Hidden achievements notice */}
        <div className="zen-card p-4 flex items-center gap-3 text-sm text-muted-foreground">
          <Lock className="h-5 w-5 shrink-0" />
          <p>
            Algumas conquistas estão ocultas. Continue jogando para descobri-las!
          </p>
        </div>
      </div>
    </div>
  );
};
