import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { UserProfile, RoutineIntensity } from '../types';
import { useUserStore } from '../stores/userStore';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';

interface OnboardingPageProps {
  onComplete: () => void;
}

export const OnboardingPage = ({ onComplete }: OnboardingPageProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    profession: '',
    routine: '' as RoutineIntensity,
    mainGoal: '',
  });

  const { setProfile, setPreferences } = useUserStore();

  const routineOptions: { value: RoutineIntensity; label: string; description: string }[] = [
    { value: 'light', label: 'Tranquila', description: 'Rotina leve e flexível' },
    { value: 'medium', label: 'Correria leve', description: 'Alguns momentos agitados' },
    { value: 'heavy', label: 'Correria média', description: 'Dia a dia bem intenso' },
  ];

  const goals = [
    'Pausas relaxantes',
    'Reduzir ansiedade',
    'Ter foco rápido',
    'Dormir melhor',
  ];

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleComplete = () => {
    const profile: UserProfile = {
      id: crypto.randomUUID(),
      name: formData.name,
      age: parseInt(formData.age),
      profession: formData.profession,
      routine: formData.routine,
      mainGoal: formData.mainGoal,
      isPremium: false,
      createdAt: new Date().toISOString(),
    };

    setProfile(profile);
    setPreferences({
      userId: profile.id,
      favoriteEmotions: [],
      favoriteCategories: [],
      preferredTimes: [],
      completedOnboarding: true,
    });

    onComplete();
  };

  const isStepValid = () => {
    switch (step) {
      case 1:
        return formData.name.trim().length > 0;
      case 2:
        return formData.age && parseInt(formData.age) > 0;
      case 3:
        return formData.routine !== '';
      case 4:
        return formData.mainGoal !== '';
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 flex items-center justify-center p-4">
      <div className="zen-card max-w-lg w-full p-8 space-y-8">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Passo {step} de 4</span>
            <span>{Math.round((step / 4) * 100)}%</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-zen transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="space-y-6 min-h-[300px]">
          <h2 className="text-3xl font-display font-bold text-center">
            Crie seu Zen.
          </h2>

          {step === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <label className="block space-y-2">
                <span className="text-sm font-medium">Qual seu nome?</span>
                <Input
                  type="text"
                  placeholder="Robson"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="zen-input"
                  autoFocus
                />
              </label>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <label className="block space-y-2">
                <span className="text-sm font-medium">Qual sua idade?</span>
                <Input
                  type="number"
                  placeholder="34"
                  value={formData.age}
                  onChange={(e) =>
                    setFormData({ ...formData, age: e.target.value })
                  }
                  className="zen-input"
                  autoFocus
                />
              </label>
              <label className="block space-y-2">
                <span className="text-sm font-medium">Qual sua profissão?</span>
                <Input
                  type="text"
                  placeholder="Engenheiro"
                  value={formData.profession}
                  onChange={(e) =>
                    setFormData({ ...formData, profession: e.target.value })
                  }
                  className="zen-input"
                />
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <p className="text-sm font-medium">Como é sua rotina?</p>
              <div className="space-y-3">
                {routineOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() =>
                      setFormData({ ...formData, routine: option.value })
                    }
                    className={cn(
                      'w-full p-4 rounded-xl border-2 text-left transition-all duration-300',
                      formData.routine === option.value
                        ? 'border-primary bg-primary/10 shadow-lg'
                        : 'border-border bg-card hover:border-primary/50'
                    )}
                  >
                    <div className="font-medium">{option.label}</div>
                    <div className="text-sm text-muted-foreground">
                      {option.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 animate-fadeIn">
              <p className="text-sm font-medium">Menos medica</p>
              <div className="grid grid-cols-2 gap-3">
                {goals.map((goal) => (
                  <button
                    key={goal}
                    onClick={() => setFormData({ ...formData, mainGoal: goal })}
                    className={cn(
                      'p-4 rounded-xl border-2 text-sm font-medium transition-all duration-300',
                      formData.mainGoal === goal
                        ? 'border-primary bg-primary/10 shadow-lg'
                        : 'border-border bg-card hover:border-primary/50'
                    )}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          {step > 1 && (
            <Button
              onClick={handleBack}
              variant="outline"
              className="flex-1"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!isStepValid()}
            className="zen-button flex-1"
          >
            {step === 4 ? 'Começar' : 'Próximo'}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
};
