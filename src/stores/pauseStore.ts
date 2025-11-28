import { create } from 'zustand';
import { Pause, EmotionType, FeedbackType } from '../types';

interface PauseStore {
  currentPause: Pause | null;
  isPlaying: boolean;
  timeRemaining: number;
  emotionBefore: EmotionType | null;
  feedbackAfter: FeedbackType | null;
  startPause: (pause: Pause, emotion: EmotionType) => void;
  togglePlay: () => void;
  stopPause: () => void;
  setTimeRemaining: (time: number) => void;
  setFeedback: (feedback: FeedbackType) => void;
  resetPause: () => void;
}

export const usePauseStore = create<PauseStore>((set) => ({
  currentPause: null,
  isPlaying: false,
  timeRemaining: 60,
  emotionBefore: null,
  feedbackAfter: null,
  startPause: (pause, emotion) =>
    set({
      currentPause: pause,
      emotionBefore: emotion,
      timeRemaining: pause.duration,
      isPlaying: true,
    }),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  stopPause: () => set({ isPlaying: false }),
  setTimeRemaining: (time) => set({ timeRemaining: time }),
  setFeedback: (feedback) => set({ feedbackAfter: feedback }),
  resetPause: () =>
    set({
      currentPause: null,
      isPlaying: false,
      timeRemaining: 60,
      emotionBefore: null,
      feedbackAfter: null,
    }),
}));
