import { useState } from 'react';
import { Leaf, Sparkles, Brain, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage = ({ onGetStarted }: LandingPageProps) => {
  const [email, setEmail] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-zen opacity-10 animate-wave" />
        
        <div className="container mx-auto px-4 pt-20 pb-32">
          <div className="text-center space-y-8 max-w-3xl mx-auto">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-primary rounded-full animate-breathe">
              <Leaf className="h-12 w-12 text-white" />
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-display font-bold text-zen-navy dark:text-white">
                Zen60
              </h1>
              <p className="text-2xl md:text-3xl font-display text-muted-foreground">
                Paz em apenas 60 segundos.
              </p>
            </div>

            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Micro-pausas guiadas para reduzir estresse, ansiedade e melhorar seu foco. 
              Personalizadas para sua rotina.
            </p>

            <Button
              onClick={onGetStarted}
              size="lg"
              className="zen-button text-lg px-12 py-6 h-auto"
            >
              Começar Agora
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="zen-card p-8 text-center space-y-4 hover:shadow-xl transition-all duration-300 animate-fadeIn">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-zen-mint/20 rounded-full">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-display font-semibold">
              Personalizado para você
            </h3>
            <p className="text-muted-foreground">
              O app aprende seus hábitos e recomenda pausas ideais para cada momento
            </p>
          </div>

          <div className="zen-card p-8 text-center space-y-4 hover:shadow-xl transition-all duration-300 animate-fadeIn animate-delay-100">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-zen-lavender/20 rounded-full">
              <Brain className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-display font-semibold">
              Baseado em ciência
            </h3>
            <p className="text-muted-foreground">
              Técnicas de respiração e mindfulness validadas por especialistas
            </p>
          </div>

          <div className="zen-card p-8 text-center space-y-4 hover:shadow-xl transition-all duration-300 animate-fadeIn animate-delay-200">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-zen-peach/20 rounded-full">
              <Heart className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-display font-semibold">
              Apenas 60 segundos
            </h3>
            <p className="text-muted-foreground">
              Pausas curtas que cabem na sua rotina, sem interromper seu dia
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="zen-card max-w-2xl mx-auto p-12 text-center space-y-6 bg-gradient-zen">
          <h2 className="text-3xl font-display font-bold text-white">
            Comece sua jornada de bem-estar hoje
          </h2>
          <p className="text-white/90">
            Junte-se a milhares de pessoas que já transformaram sua rotina
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Seu melhor e-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white/90"
            />
            <Button
              onClick={onGetStarted}
              className="bg-zen-navy text-white hover:bg-zen-navy/90 whitespace-nowrap"
            >
              Começar Grátis
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
