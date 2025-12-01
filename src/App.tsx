import { useState, useEffect } from 'react';
import { useUserStore } from './stores/userStore';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { HomePage } from './pages/HomePage';
import { PausePage } from './pages/PausePage';
import { StatsPage } from './pages/StatsPage';
import { PremiumPage } from './pages/PremiumPage';
import { ProfilePage } from './pages/ProfilePage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ChallengesPage } from './pages/ChallengesPage';
import { Pause, EmotionType, FeedbackType } from './types';
import { Toaster } from './components/ui/toaster';
import { useToast } from './hooks/use-toast';

function App() {
  const { profile, preferences } = useUserStore();
  const { toast } = useToast();
  
  const [currentTab, setCurrentTab] = useState('home');
  const [currentPause, setCurrentPause] = useState<{
    pause: Pause;
    emotion: EmotionType;
  } | null>(null);

  const [appState, setAppState] = useState<'landing' | 'auth' | 'onboarding' | 'app'>('landing');

  useEffect(() => {
    // Se tem perfil e completou onboarding, vai direto para o app
    if (profile && preferences?.completedOnboarding) {
      setAppState('app');
    } 
    // Se tem perfil mas não completou onboarding, vai para onboarding
    else if (profile && !preferences?.completedOnboarding) {
      setAppState('onboarding');
    } 
    // Se não tem perfil, verifica se já visitou
    else {
      const hasVisited = localStorage.getItem('zen60-has-visited');
      if (hasVisited) {
        setAppState('auth');
      } else {
        setAppState('landing');
      }
    }
  }, [profile, preferences]);

  const handleStartPause = (pause: Pause, emotion: EmotionType) => {
    setCurrentPause({ pause, emotion });
  };

  const handlePauseComplete = (feedback: FeedbackType) => {
    console.log('Pause completed with feedback:', feedback);
    
    toast({
      title: 'Pausa concluída! 🎉',
      description: 'Continue assim e alcance seus objetivos de bem-estar.',
    });

    setCurrentPause(null);
    setCurrentTab('home');
  };

  // Register Service Worker for PWA
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((registration) => console.log('SW registered:', registration))
        .catch((error) => console.log('SW registration failed:', error));
    }
  }, []);

  if (appState === 'landing') {
    return (
      <LandingPage
        onGetStarted={() => {
          localStorage.setItem('zen60-has-visited', 'true');
          setAppState('auth');
        }}
      />
    );
  }

  if (appState === 'auth') {
    return <AuthPage onSuccess={() => setAppState(profile ? 'app' : 'onboarding')} />;
  }

  if (appState === 'onboarding') {
    return <OnboardingPage onComplete={() => setAppState('app')} />;
  }

  if (currentPause) {
    return (
      <PausePage
        pause={currentPause.pause}
        emotion={currentPause.emotion}
        onComplete={handlePauseComplete}
      />
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {currentTab === 'home' && <HomePage onStartPause={handleStartPause} />}
        {currentTab === 'achievements' && <AchievementsPage />}
        {currentTab === 'challenges' && <ChallengesPage />}
        {currentTab === 'library' && <StatsPage />}
        {currentTab === 'profile' && <ProfilePage />}
        {currentTab === 'premium' && <PremiumPage />}
      </main>
      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
      <Toaster />
    </>
  );
}

export default App;
