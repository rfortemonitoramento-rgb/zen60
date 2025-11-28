import { User, Mail, Briefcase, Activity, LogOut, Crown } from 'lucide-react';
import { useUserStore } from '../stores/userStore';
import { logoutUser } from '../lib/auth';
import { Button } from '../components/ui/button';
import { useToast } from '../hooks/use-toast';

export const ProfilePage = () => {
  const { profile, logout } = useUserStore();
  const { toast } = useToast();

  if (!profile) return null;

  const handleLogout = () => {
    logout();
    logoutUser();
    toast({
      title: 'Até logo! 👋',
      description: 'Volte sempre que precisar de paz',
    });
  };

  const profileItems = [
    { icon: User, label: 'Nome', value: profile.name },
    { icon: Briefcase, label: 'Profissão', value: profile.profession },
    { icon: Activity, label: 'Idade', value: `${profile.age} anos` },
    {
      icon: Activity,
      label: 'Rotina',
      value:
        profile.routine === 'light'
          ? 'Tranquila'
          : profile.routine === 'medium'
          ? 'Moderada'
          : 'Intensa',
    },
  ];

  return (
    <div className="pb-24">
      <div className="container mx-auto px-4 space-y-8">
        <div className="pt-24 pb-8 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-zen rounded-full">
            <User className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold">{profile.name}</h1>
          {profile.isPremium && (
            <div className="inline-flex items-center gap-2 zen-badge bg-gradient-zen text-white border-0">
              <Crown className="h-4 w-4" />
              Membro Premium
            </div>
          )}
        </div>

        {/* Profile Info */}
        <div className="zen-card divide-y divide-border">
          {profileItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="p-4 flex items-center gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                  <div className="font-medium">{item.value}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Main Goal */}
        <div className="zen-card p-6 space-y-2">
          <h3 className="font-semibold text-muted-foreground">Objetivo Principal</h3>
          <p className="text-lg font-display font-semibold">{profile.mainGoal}</p>
        </div>

        {/* Account Since */}
        <div className="zen-card p-6 space-y-2">
          <h3 className="font-semibold text-muted-foreground">Membro desde</h3>
          <p className="text-lg font-display font-semibold">
            {new Date(profile.createdAt).toLocaleDateString('pt-BR', {
              month: 'long',
              year: 'numeric',
            })}
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          {!profile.isPremium && (
            <Button className="w-full zen-button bg-gradient-zen" size="lg">
              <Crown className="h-5 w-5 mr-2" />
              Assinar Premium
            </Button>
          )}

          <Button
            variant="outline"
            className="w-full"
            onClick={handleLogout}
          >
            <LogOut className="h-5 w-5 mr-2" />
            Sair
          </Button>
        </div>

        {/* Settings */}
        <div className="zen-card p-6">
          <h3 className="font-semibold mb-4">Configurações</h3>
          <div className="space-y-3 text-sm text-muted-foreground">
            <button className="w-full text-left hover:text-foreground transition-colors">
              Editar perfil
            </button>
            <button className="w-full text-left hover:text-foreground transition-colors">
              Notificações
            </button>
            <button className="w-full text-left hover:text-foreground transition-colors">
              Privacidade
            </button>
            <button className="w-full text-left hover:text-foreground transition-colors">
              Ajuda e suporte
            </button>
            <button className="w-full text-left hover:text-foreground transition-colors">
              Sobre o Zen60
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
