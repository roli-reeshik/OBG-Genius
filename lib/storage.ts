import { Question, QuizResult, User, AuthSession } from "./types";

const QUESTIONS_KEY = "quiz_questions";
const RESULTS_KEY = "quiz_results";
const USERS_KEY = "quiz_users";
const SESSION_KEY = "quiz_session";

export const storage = {
  // Questions
  saveQuestions: (questions: Question[]) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(QUESTIONS_KEY, JSON.stringify(questions));
    }
  },

  getQuestions: (): Question[] => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(QUESTIONS_KEY);
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return [];
        }
      }
    }
    return [];
  },

  // Results
  saveResult: (result: QuizResult) => {
    if (typeof window !== "undefined") {
      const results = storage.getResults();
      results.push(result);
      localStorage.setItem(RESULTS_KEY, JSON.stringify(results));
    }
  },

  getResults: (): QuizResult[] => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(RESULTS_KEY);
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return [];
        }
      }
    }
    return [];
  },

  getResult: (sessionId: string): QuizResult | null => {
    const results = storage.getResults();
    return results.find((r) => r.sessionId === sessionId) || null;
  },

  getResultsByUser: (userId: string): QuizResult[] => {
    const results = storage.getResults();
    return results.filter((r) => r.userId === userId);
  },

  // Users
  saveUser: (user: User) => {
    if (typeof window !== "undefined") {
      const users = storage.getUsers();
      const existingIndex = users.findIndex((u) => u.id === user.id || u.email === user.email);
      if (existingIndex >= 0) {
        users[existingIndex] = user;
      } else {
        users.push(user);
      }
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  },

  getUsers: (): User[] => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(USERS_KEY);
      if (stored) {
        try {
          return JSON.parse(stored);
        } catch {
          return [];
        }
      }
    }
    return [];
  },

  getUserByEmail: (email: string): User | null => {
    const users = storage.getUsers();
    return users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
  },

  getUserById: (id: string): User | null => {
    const users = storage.getUsers();
    return users.find((u) => u.id === id) || null;
  },

  // Session
  saveSession: (session: AuthSession) => {
    if (typeof window !== "undefined") {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  },

  getSession: (): AuthSession | null => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(SESSION_KEY);
      if (stored) {
        try {
          const session = JSON.parse(stored);
          if (session.expiresAt > Date.now()) {
            return session;
          } else {
            localStorage.removeItem(SESSION_KEY);
          }
        } catch {
          return null;
        }
      }
    }
    return null;
  },

  clearSession: () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(SESSION_KEY);
    }
  },
};

// Initialize default admin user if no users exist (lazy initialization)
let adminInitialized = false;
export const initializeAdmin = () => {
  if (typeof window === "undefined" || adminInitialized) return;
  
  adminInitialized = true;
  const users = storage.getUsers();
  if (users.length === 0) {
    storage.saveUser({
      id: "admin-1",
      email: "admin@quzz.local",
      password: "QuzCon0602#", // In production, hash this
      role: "admin",
      createdAt: Date.now(),
    });
  } else {
    // Update existing admin user if it's the old default one
    const oldAdmin = users.find(u => u.email === "admin@quiz.com");
    if (oldAdmin) {
      oldAdmin.email = "admin@quzz.local";
      oldAdmin.password = "QuzCon0602#";
      storage.saveUser(oldAdmin);
    }
    
    // Ensure the new admin user exists
    const newAdmin = users.find(u => u.email === "admin@quzz.local");
    if (!newAdmin) {
      storage.saveUser({
        id: "admin-1",
        email: "admin@quzz.local",
        password: "QuzCon0602#",
        role: "admin",
        createdAt: Date.now(),
      });
    }
  }
};
