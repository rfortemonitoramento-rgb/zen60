import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Leaf, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useUserStore } from '../stores/userStore';
import { useToast } from '../hooks/use-toast';

interface AuthPageProps {
  onSuccess: () => void;
}

export const AuthPage = ({ onSuccess }: AuthPageProps) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const { setProfile } = useUserStore();
  const { toast } = useToast();

  // Simula autenticação usando localStorage
  // TODO: Substituir por Supabase Auth quando conectado
  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simula delay de API
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (mode === 'register') {
        // Registrar novo usuário
        const users = JSON.parse(localStorage.getItem('zen60-users') || '[]');
        
        // Verificar se email já existe
        if (users.find((u: any) => u.email === formData.email)) {
          toast({
            title: 'Erro',
            description: 'Este e-mail já está cadastrado',
            variant: 'destructive',
          });
          setLoading(false);
          return;
        }

        // Criar novo usuário
        const newUser = {
          id: crypto.randomUUID(),
          name: formData.name,
          email: formData.email,
          password: formData.password, // Em produção, usar hash
          createdAt: new Date().toISOString(),
        };

        users.push(newUser);
        localStorage.setItem('zen60-users', JSON.stringify(users));

        // Criar perfil básico
        const profile = {
          id: newUser.id,
          name: newUser.name,
          age: 0,
          profession: '',
          routine: 'medium' as const,
          mainGoal: '',
          isPremium: false,
          createdAt: newUser.createdAt,
        };

        setProfile(profile);

        toast({
          title: 'Conta criada! 🎉',
          description: 'Vamos personalizar sua experiência',
        });

        onSuccess();
      } else {
        // Login
        const users = JSON.parse(localStorage.getItem('zen60-users') || '[]');
        const user = users.find(
          (u: any) => u.email === formData.email && u.password === formData.password
        );

        if (!user) {
          toast({
            title: 'Erro',
            description: 'E-mail ou senha incorretos',
            variant: 'destructive',
          });
          setLoading(false);
          return;
        }

        // Buscar perfil completo
        const profiles = JSON.parse(localStorage.getItem('zen60-user') || '{}');
        const savedProfile = profiles.state?.profile;

        if (savedProfile && savedProfile.id === user.id) {
          // Usuário já tem perfil completo
          setProfile(savedProfile);
          toast({
            title: 'Bem-vindo de volta! 👋',
            description: `Olá, ${user.name}`,
          });
        } else {
          // Criar perfil básico
          const profile = {
            id: user.id,
            name: user.name,
            age: 0,
            profession: '',
            routine: 'medium' as const,
            mainGoal: '',
            isPremium: false,
            createdAt: user.createdAt,
          };
          setProfile(profile);
        }

        onSuccess();
      }
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Algo deu errado. Tente novamente.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = () => {
    if (mode === 'register') {
      return (
        formData.name.trim().length > 0 &&
        formData.email.trim().length > 0 &&
        formData.password.length >= 6
      );
    }
    return formData.email.trim().length > 0 && formData.password.length > 0;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-zen-mint/20 rounded-full blur-3xl animate-wave" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-zen-lavender/20 rounded-full blur-3xl animate-wave animate-delay-100" />
      </div>

      <div className="zen-card max-w-md w-full p-8 space-y-8 relative">
        {/* Logo */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary rounded-full animate-breathe">
            <Leaf className="h-10 w-10 text-white" />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-display font-bold text-zen-navy dark:text-white">
              Zen60
            </h1>
            <p className="text-muted-foreground">
              {mode === 'login'
                ? 'Bem-vindo de volta'
                : 'Comece sua jornada de bem-estar'}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-secondary rounded-xl">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 py-3 rounded-lg font-medium transition-all duration-300 ${
              mode === 'login'
                ? 'bg-card shadow-md text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode('register')}
            className={`flex-1 py-3 rounded-lg font-medium transition-all duration-300 ${
              mode === 'register'
                ? 'bg-card shadow-md text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Criar Conta
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleAuth} className="space-y-4">
          {mode === 'register' && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Nome completo</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="João Silva"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="pl-10 zen-input"
                  disabled={loading}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-medium">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="email"
                placeholder="seu@email.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="pl-10 zen-input"
                disabled={loading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Senha</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="pl-10 pr-10 zen-input"
                disabled={loading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>
            {mode === 'register' && (
              <p className="text-xs text-muted-foreground">
                Mínimo de 6 caracteres
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={!isFormValid() || loading}
            className="w-full zen-button"
          >
            {loading
              ? 'Aguarde...'
              : mode === 'login'
              ? 'Entrar'
              : 'Criar Conta'}
          </Button>
        </form>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground">
          {mode === 'login' ? (
            <p>
              Não tem conta?{' '}
              <button
                onClick={() => setMode('register')}
                className="text-primary font-medium hover:underline"
              >
                Criar uma grátis
              </button>
            </p>
          ) : (
            <p>
              Já tem conta?{' '}
              <button
                onClick={() => setMode('login')}
                className="text-primary font-medium hover:underline"
              >
                Fazer login
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
