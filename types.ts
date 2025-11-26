
export type AgeGroup = '2-3' | '4-5' | '6-10';

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string; // The text of the correct answer
  type: 'quiz' | 'riddle' | 'fill-blank';
  topic?: string;
  optionVisuals?: string[]; // URLs or Emojis corresponding to options (cho đáp án)
  questionVisual?: string;  // Emoji string representing the question context (cho câu hỏi đếm)
}

export interface Attempt {
  questionId: string;
  question: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  timestamp: number;
}

export interface UserStats {
  userName: string; // Tên của bé
  totalQuestions: number;
  correctAnswers: number;
  points: number;
  currentStreak: number;
  bestStreak: number;
  badges: string[];
  topicStats: Record<string, { total: number; correct: number }>;
  recentAttempts: Attempt[];
}

export interface CustomAudioPaths {
  background?: string; // Data URL
  correct?: string;    // Data URL
  wrong?: string;      // Data URL
}

export interface AppSettings {
  apiKey: string;
  useAI: boolean; // Toggle for AI generation
  soundEnabled: boolean;
  sfxEnabled: boolean;
  customAudio: CustomAudioPaths;
}

export enum GameMode {
  STANDARD = 'STANDARD',
  CHALLENGE = 'CHALLENGE', // Rung Chuông Vàng
}

export type Screen = 'NAME_INPUT' | 'AGE_SELECT' | 'HOME' | 'GAME' | 'SETTINGS' | 'DASHBOARD';
