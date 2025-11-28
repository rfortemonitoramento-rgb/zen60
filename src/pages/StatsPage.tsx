import { Calendar, TrendingUp, Award, Clock } from 'lucide-react';
import { useUserStore } from '../stores/userStore';

export const StatsPage = () => {
  const { profile, stats } = useUserStore();

  // Mock data for demonstration
  const mockStats = {
    totalSessions: 47,
    totalMinutes: 47,
    currentStreak: 7,
    longestStreak: 14,
    mostFrequentEmotion: 'ansioso',
    bestTimeOfDay: '14:00',
    completionRate: 89,
  };

  const badges = [
    { name: 'Primeira Pausa', icon: '🎯', unlocked: true },
    { name: '7 Dias Seguidos', icon: '🔥', unlocked: true },
    { name: '50 Pausas', icon: '⭐', unlocked: false },
    { name: 'Mestre Zen', icon: '🧘', unlocked: false },
  ];

  return (
    <div className="pb-24">
      <div className="container mx-auto px-4 space-y-8">
        <div className="pt-24 pb-8 text-center space-y-2">
          <h1 className="text-3xl font-display font-bold">Sua Evolução</h1>
          <p className="text-muted-foreground">
            Acompanhe seu progresso rumo ao bem-estar
          </p>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="zen-card p-6 text-center space-y-2">
            <Calendar className="h-8 w-8 mx-auto text-primary" />
            <div className="text-3xl font-display font-bold gradient-text">
              {mockStats.currentStreak}
            </div>
            <div className="text-sm text-muted-foreground">dias seguidos</div>
          </div>

          <div className="zen-card p-6 text-center space-y-2">
            <Clock className="h-8 w-8 mx-auto text-primary" />
            <div className="text-3xl font-display font-bold gradient-text">
              {mockStats.totalMinutes}
            </div>
            <div className="text-sm text-muted-foreground">minutos totais</div>
          </div>

          <div className="zen-card p-6 text-center space-y-2">
            <TrendingUp className="h-8 w-8 mx-auto text-primary" />
            <div className="text-3xl font-display font-bold gradient-text">
              {mockStats.totalSessions}
            </div>
            <div className="text-sm text-muted-foreground">pausas completas</div>
          </div>

          <div className="zen-card p-6 text-center space-y-2">
            <Award className="h-8 w-8 mx-auto text-primary" />
            <div className="text-3xl font-display font-bold gradient-text">
              {mockStats.longestStreak}
            </div>
            <div className="text-sm text-muted-foreground">maior sequência</div>
          </div>
        </div>

        {/* Insights */}
        <div className="zen-card p-6 space-y-4">
          <h2 className="text-xl font-display font-semibold">Insights</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Emoção mais frequente
              </span>
              <span className="font-medium">{mockStats.mostFrequentEmotion}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Melhor horário
              </span>
              <span className="font-medium">{mockStats.bestTimeOfDay}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Taxa de conclusão
              </span>
              <span className="font-medium">{mockStats.completionRate}%</span>
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="space-y-4">
          <h2 className="text-xl font-display font-semibold">Conquistas</h2>
          <div className="grid grid-cols-2 gap-4">
            {badges.map((badge) => (
              <div
                key={badge.name}
                className={`zen-card p-6 text-center space-y-2 transition-all duration-300 ${
                  badge.unlocked
                    ? 'opacity-100'
                    : 'opacity-50 grayscale'
                }`}
              >
                <div className="text-4xl">{badge.icon}</div>
                <div className="text-sm font-medium">{badge.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Calendar Preview */}
        <div className="zen-card p-6 space-y-4">
          <h2 className="text-xl font-display font-semibold">Últimos 7 dias</h2>
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: 7 }).map((_, i) => {
              const hasSession = i < 5;
              return (
                <div
                  key={i}
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs transition-all duration-300 ${
                    hasSession
                      ? 'bg-primary text-white'
                      : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).getDate()}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
