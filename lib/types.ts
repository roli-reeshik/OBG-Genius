export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // 0-3 index
}

export interface QuizResult {
  sessionId: string;
  userId: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  wrong: number;
  timeTaken: number; // in seconds
  answers: {
    questionId: string;
    selectedAnswer: number | null;
    isCorrect: boolean;
  }[];
  timestamp: number;
}

export interface User {
  id: string;
  email: string;
  password: string; // In production, this should be hashed
  role: "admin" | "student";
  createdAt: number;
}

export interface AuthSession {
  userId: string;
  email: string;
  role: "admin" | "student";
  expiresAt: number;
}
