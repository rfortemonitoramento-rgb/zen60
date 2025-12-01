import { useState } from 'react';
import { useUserStore } from '../stores/userStore';
import { ChallengeCard } from '../components/features/ChallengeCard';
import {
  CHALLENGES,
  getDailyChallenges,
  getWeeklyChallenges,
  getMonthlyChallenges,
} from '../constants/challenges';
import { ChallengeType } from '../types';
import { Target, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';

export const ChallengesPage = () => {
  const { profile } = useUserStore();
  const [selectedType, setSelectedType] = useState<ChallengeType | 'all'>(
    'all'
  );

  const isPremium = profile?.isPremium || false;

  const getFilteredChallenges = () => {
    switch (selectedType) {
      case 'daily':
        return getDailyChallenges();
      case 'weekly':
        return getWeeklyChallenges();
      case 'monthly':
        return getMonthlyChallenges();
      default:
        return CHALLENGES.filter((c) => !c.isPremium || isPremium);
    }
  };

  const filteredChallenges = getFilteredChallenges();

  // Simular progresso (em produção virá do banco)
  const mockProgress: Record<string, number> = {
    'daily-morning': 0,
    'daily-double': 1,
    'weekly-consistent': 3,
    'monthly-master': 12,
  };

  const types: { value: ChallengeType | 'all'; label: string }[] = [
    { value: 'all', label: 'Todos' },
    { value: 'daily', label: 'Diário' },
    { value: 'weekly', label: 'Semanal' },
    { value: 'monthly', label: 'Mensal' },
  ];

  return (
    <div className="pb-24">
      <div className="container mx-auto px-4 space-y-6">
        {/* Header */}
        <div className="pt-24 pb-8 text-center space-y-2">
          <Target className="h-12 w-12 mx-auto text-primary" />
          <h1 className="text-3xl font-display font-bold">Desafios</h1>
          <p className="text-muted-foreground">
            Complete desafios e ganhe XP extra
          </p>
        </div>

        {/* Type Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {types.map((type) => (
            <button
              key={type.value}
              onClick={() => setSelectedType(type.value)}
              className={cn(
                'zen-badge whitespace-nowrap transition-all duration-300',
                selectedType === type.value
                  ? 'bg-primary text-white border-primary'
                  : 'hover:border-primary/50'
              )}
            >
              <Calendar className="h-3 w-3 mr-1" />
              {type.label}
            </button>
          ))}
        </div>

        {/* Challenges List */}
        <div className="space-y-3">
          {filteredChallenges.map((challenge) => (
            <ChallengeCard
              key={challenge.id}
              challenge={challenge}
              currentProgress={mockProgress[challenge.id] || 0}
              status="active"
            />
          ))}
        </div>

        {/* Empty state */}
        {filteredChallenges.length === 0 && (
          <div className="zen-card p-12 text-center space-y-4">
            <Target className="h-16 w-16 mx-auto text-muted-foreground/50" />
            <div className="space-y-2">
              <h3 className="font-display font-semibold text-lg">
                Nenhum desafio disponível
              </h3>
              <p className="text-muted-foreground">
                Novos desafios serão adicionados em breve
              </p>
            </div>
          </div>
        )}

        {/* Premium CTA */}
        {!isPremium && (
          <div className="zen-card p-6 bg-gradient-zen text-white text-center space-y-3">
            <h3 className="font-display font-semibold text-lg">
              Desafios Premium
            </h3>
            <p className="text-white/90 text-sm">
              Assine Premium para acessar desafios exclusivos com recompensas maiores
            </p>
            <button className="zen-button bg-white text-zen-navy hover:bg-white/90">
              Ver Planos Premium
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
