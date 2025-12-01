import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { UserProfile, UserPreferences, UserStats } from '../types';

interface UserStore {
  profile: UserProfile | null;
  preferences: UserPreferences | null;
  stats: UserStats | null;
  isAuthenticated: boolean;
  setProfile: (profile: UserProfile) => void;
  setPreferences: (preferences: UserPreferences) => void;
  setStats: (stats: UserStats) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      profile: null,
      preferences: null,
      stats: {
        userId: '',
        totalPauses: 0,
        totalMinutes: 0,
        currentStreak: 0,
        longestStreak: 0,
        badges: [],
        level: 1,
        xp: 0,
        xpToNextLevel: 100,
        totalMinutesThisWeek: 0,
        totalMinutesThisMonth: 0,
        perfectDays: 0,
        achievementsUnlocked: 0,
      },
      isAuthenticated: false,
      setProfile: (profile) => set({ profile, isAuthenticated: true }),
      setPreferences: (preferences) => set({ preferences }),
      setStats: (stats) => set({ stats }),
      logout: () => set({ profile: null, preferences: null, stats: null, isAuthenticated: false }),
    }),
    {
      name: 'zen60-user',
    }
  )
);
