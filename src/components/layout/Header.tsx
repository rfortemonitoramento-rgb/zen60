import { Leaf, User, Menu } from 'lucide-react';
import { useUserStore } from '../../stores/userStore';
import { Button } from '../ui/button';
import { useState } from 'react';

interface HeaderProps {
  onMenuClick?: () => void;
  showMenu?: boolean;
}

export const Header = ({ onMenuClick, showMenu = false }: HeaderProps) => {
  const { profile } = useUserStore();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {showMenu && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onMenuClick}
              className="lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </Button>
          )}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Leaf className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-display font-bold text-zen-navy dark:text-white">
              Zen60
            </span>
          </div>
        </div>

        {profile && (
          <div className="flex items-center gap-2">
            {profile.isPremium && (
              <span className="zen-badge text-xs">Premium</span>
            )}
            <div className="w-8 h-8 bg-gradient-zen rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
