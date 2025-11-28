import { Check, Crown, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';
import { SUBSCRIPTION_PLANS } from '../constants/plans';
import { cn } from '../lib/utils';
import { useState } from 'react';

interface PremiumPageProps {
  onSubscribe?: (planId: string) => void;
}

export const PremiumPage = ({ onSubscribe }: PremiumPageProps) => {
  const [selectedPlan, setSelectedPlan] = useState('yearly');

  const handleSubscribe = () => {
    // TODO: Integrate with Keoto payment gateway
    console.log('Subscribing to plan:', selectedPlan);
    alert('Integração com Keoto será implementada quando o Supabase for conectado');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zen-navy to-zen-turquoise/20 pb-24">
      <div className="container mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="pt-24 pb-8 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-zen rounded-full animate-breathe">
            <Crown className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-4xl font-display font-bold text-white">
            Cuide de você por menos que um café por mês
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto">
            Desbloqueie todo o potencial do Zen60 e transforme sua rotina
          </p>
        </div>

        {/* Plans */}
        <div className="max-w-2xl mx-auto grid md:grid-cols-2 gap-6">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={cn(
                'zen-card p-8 text-left space-y-6 transition-all duration-300 hover:shadow-2xl relative',
                selectedPlan === plan.id
                  ? 'ring-4 ring-primary scale-105'
                  : 'hover:scale-102'
              )}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <div className="zen-badge bg-gradient-zen text-white border-0 px-4 py-1">
                    <Sparkles className="h-3 w-3 inline mr-1" />
                    Mais Popular
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <h3 className="text-2xl font-display font-bold">{plan.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-display font-bold gradient-text">
                    R$ {plan.price.toFixed(2)}
                  </span>
                  <span className="text-muted-foreground">
                    /{plan.interval === 'month' ? 'mês' : 'ano'}
                  </span>
                </div>
                {plan.interval === 'year' && (
                  <p className="text-sm text-primary font-medium">
                    Economize R$ 39,80
                  </p>
                )}
              </div>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>

        {/* CTA */}
        <div className="max-w-md mx-auto space-y-4">
          <Button
            onClick={handleSubscribe}
            size="lg"
            className="w-full zen-button text-lg py-6 bg-white text-zen-navy hover:bg-white/90"
          >
            Desbloquear Bem-Estar
          </Button>
          <p className="text-center text-sm text-white/60">
            Cancele quando quiser. Sem perguntas.
          </p>
        </div>

        {/* Testimonial */}
        <div className="max-w-2xl mx-auto zen-card p-8 bg-white/95 text-center space-y-4">
          <div className="flex justify-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} className="text-2xl">⭐</span>
            ))}
          </div>
          <p className="text-lg italic">
            "O Zen60 mudou minha rotina. Consigo me acalmar em apenas 1 minuto,
            sem precisar de remédios. Simplesmente incrível!"
          </p>
          <p className="text-sm text-muted-foreground">
            — Maria Silva, Designer
          </p>
        </div>
      </div>
    </div>
  );
};
