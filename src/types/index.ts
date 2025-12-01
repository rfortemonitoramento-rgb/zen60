// User types
export type RoutineIntensity = 'light' | 'medium' | 'heavy';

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
  preferredTimes: number[];
  completedOnboarding: boolean;
}

export interface UserStats {
  userId: string;
  totalPauses: number;
  totalMinutes: number;
  currentStreak: number;
  longestStreak: number;
  lastPauseDate?: string;
  badges: Badge[];
  // Gamification V2
  level: number;
  xp: number;
  xpToNextLevel: number;
  favoriteTimeOfDay?: string;
  mostUsedEmotion?: EmotionType;
  mostUsedCategory?: PauseCategory;
  totalMinutesThisWeek: number;
  totalMinutesThisMonth: number;
  perfectDays: number;
  achievementsUnlocked: number;
}

// Pause types
export type PauseCategory =
  | 'breathing'
  | 'meditation'
  | 'stretching'
  | 'visualization'
  | 'gratitude'
  | 'energy'
  | 'focus'
  | 'sleep';

export interface Pause {
  id: string;
  title: string;
  description: string;
  category: PauseCategory;
  duration: number;
  audioUrl?: string;
  backgroundMusicUrl?: string;
  voiceGuideUrl?: string;
  scriptText: string;
  isPremium: boolean;
}

// Emotion types
export type EmotionType = 'anxious' | 'tired' | 'irritated' | 'unfocused' | 'calm';

export interface Emotion {
  id: EmotionType;
  label: string;
  icon: string;
  color: string;
}

// Feedback types
export type FeedbackType = 'better' | 'same' | 'worse';

export interface FeedbackOption {
  value: FeedbackType;
  label: string;
  icon: string;
}

// Session types
export interface PauseSession {
  id: string;
  userId: string;
  pauseId: string;
  emotionBefore: EmotionType;
  feedbackAfter?: FeedbackType;
  completed: boolean;
  startedAt: string;
  completedAt?: string;
}

// Subscription types
export interface SubscriptionPlan {
  id: string;
  name: string;
  priceBrl: number;
  interval: 'month' | 'year';
  features: string[];
  isActive: boolean;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: string;
}

// Gamification V2 types
export type AchievementCategory =
  | 'streak'
  | 'total_pauses'
  | 'consistency'
  | 'variety'
  | 'premium'
  | 'social';

export interface Achievement {
  id: string;
  code: string;
  title: string;
  description: string;
  category: AchievementCategory;
  icon: string;
  xpReward: number;
  requirementValue?: number;
  requirementDescription: string;
  isHidden: boolean;
}

export interface UserAchievement {
  id: string;
  userId: string;
  achievementId: string;
  unlockedAt: string;
}

export type ChallengeType = 'daily' | 'weekly' | 'monthly' | 'special';
export type ChallengeStatus = 'active' | 'completed' | 'expired' | 'failed';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: ChallengeType;
  targetValue: number;
  xpReward: number;
  isPremium: boolean;
  startsAt?: string;
  endsAt?: string;
  isActive: boolean;
}

export interface UserChallenge {
  id: string;
  userId: string;
  challengeId: string;
  currentProgress: number;
  targetValue: number;
  status: ChallengeStatus;
  startedAt: string;
  completedAt?: string;
}

export interface MoodHistory {
  id: string;
  userId: string;
  emotionBefore: EmotionType;
  emotionAfter?: EmotionType;
  feedback?: FeedbackType;
  notes?: string;
  recordedAt: string;
}

// Audio types
export interface AudioFile {
  id: string;
  pauseId?: string;
  fileType: 'voice_guide' | 'background_music' | 'ambient_sound';
  fileName: string;
  storagePath: string;
  fileSizeKb?: number;
  durationSeconds?: number;
  mimeType: string;
  isPremium: boolean;
  uploadedAt: string;
}

export interface UserAudioCache {
  id: string;
  userId: string;
  audioFileId: string;
  cachedAt: string;
  lastAccessedAt: string;
}
