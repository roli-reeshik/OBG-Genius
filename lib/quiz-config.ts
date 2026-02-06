/**
 * Quiz Configuration
 * Centralized configuration for quiz availability and limits
 */

export const QUIZ_START_DATE = new Date("2026-02-09T00:00:00");
export const MAX_CONCURRENT_USERS = 60;

/**
 * Check if the quiz is currently available
 * @returns true if current date is on or after the quiz start date
 */
export function isQuizAvailable(): boolean {
  const now = new Date();
  return now >= QUIZ_START_DATE;
}

/**
 * Get the formatted quiz start date
 * @returns Formatted date string
 */
export function getQuizStartDate(): string {
  return QUIZ_START_DATE.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Get days until quiz starts
 * @returns Number of days until quiz start (0 if already started)
 */
export function getDaysUntilQuiz(): number {
  const now = new Date();
  const diff = QUIZ_START_DATE.getTime() - now.getTime();
  if (diff <= 0) return 0;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
