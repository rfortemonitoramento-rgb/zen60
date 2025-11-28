export type EmotionType = 'anxious' | 'tired' | 'irritated' | 'unfocused' | 'calm' | 'energized';

export type RoutineIntensity = 'light' | 'medium' | 'heavy';

export type PauseCategory = 'breathing' | 'meditation' | 'stretching' | 'motivation' | 'focus';

export type FeedbackType = 'better' | 'same' | 'tense';

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  profession: string;
  routine: RoutineIntensity;
  mainGoal: string;
  isPremium: boolean;
  createdAt: string;
}

export interface UserPreferences {
  userId: string;
  favoriteEmotions: EmotionType[];
  favoriteCategories: PauseCategory[];
  preferredTimes: string[];
  completedOnboarding: boolean;
}

export interface PauseSession {
  id: string;
  userId: string;
  pauseId: string;
  emotion: EmotionType;
  startedAt: string;
  completedAt?: string;
  feedbackBefore?: EmotionType;
  feedbackAfter?: FeedbackType;
  audioPlayed: boolean;
}

export interface Pause {
  id: string;
  title: string;
  description: string;
  category: PauseCategory;
  duration: number;
  audioUrl?: string;
  textContent: string;
  isPremium: boolean;
  emotions: EmotionType[];
  thumbnail?: string;
}

export interface UserStats {
  userId: string;
  totalSessions: number;
  totalMinutes: number;
  currentStreak: number;
  longestStreak: number;
  mostFrequentEmotion: EmotionType;
  bestTimeOfDay: string;
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
  popular?: boolean;
}
