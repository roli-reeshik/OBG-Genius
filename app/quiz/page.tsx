"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
// Removed framer-motion for better performance - using CSS animations instead
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { storage } from "@/lib/storage";
import { Question } from "@/lib/types";
import { CheckCircle2, BookOpen, Clock, Calendar } from "lucide-react";
import Link from "next/link";
import { CardDescription } from "@/components/ui/card";
import { CircularTimer } from "@/components/circular-timer";
import { isQuizAvailable, getQuizStartDate, getDaysUntilQuiz } from "@/lib/quiz-config";

const QUIZ_DURATION = 45 * 60; // 45 minutes in seconds

export default function QuizPage() {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [startTime, setStartTime] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(QUIZ_DURATION);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true);
  const [quizStarted, setQuizStarted] = useState(false);

  useEffect(() => {
    // Check authentication
    const session = storage.getSession();
    if (!session || session.role !== "student") {
      router.push("/login");
      return;
    }

    // Check if quiz is available
    if (!isQuizAvailable()) {
      router.push("/dashboard");
      return;
    }

    const loadQuestions = async () => {
      setIsLoadingQuestions(true);
      
      // Use requestAnimationFrame to prevent blocking
      requestAnimationFrame(async () => {
        let loadedQuestions = storage.getQuestions();
        
        // If no questions in storage, try to load from file
        if (loadedQuestions.length === 0) {
          try {
            const response = await fetch("/api/load-questions");
            if (response.ok) {
              const data = await response.json();
              if (data.questions && data.questions.length > 0) {
                // Save to storage
                storage.saveQuestions(data.questions);
                loadedQuestions = data.questions;
              }
            }
          } catch (error) {
            console.error("Failed to load questions from file:", error);
          }
        }
        
        setIsLoadingQuestions(false);
        
        if (loadedQuestions.length === 0) {
          alert("No questions available. Please contact admin to load questions.");
          router.push("/login");
          return;
        }
        
        setQuestions(loadedQuestions);
        // Don't start timer automatically - wait for user to click "Start Quiz"
      });
    };
    
    loadQuestions();
  }, [router]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setStartTime(Date.now());
    setTimeRemaining(QUIZ_DURATION); // Reset timer
  };

  const handleSubmit = useCallback(() => {
    if (isSubmitting || !startTime) return;
    setIsSubmitting(true);

    // Get current user session
    const session = storage.getSession();
    if (!session) {
      router.push("/login");
      return;
    }

    // Calculate time taken in seconds
    const timeTaken = QUIZ_DURATION - timeRemaining;
    const sessionId = `session-${Date.now()}`;
    
    const answers = questions.map((q) => {
      const selected = selectedAnswers[q.id] ?? null;
      const isCorrect = selected !== null && selected === q.correctAnswer;
      return {
        questionId: q.id,
        selectedAnswer: selected,
        isCorrect,
      };
    });

    const attempted = Object.keys(selectedAnswers).length;
    const correct = answers.filter((a) => a.isCorrect).length;
    const wrong = attempted - correct;

    const result = {
      sessionId,
      userId: session.userId,
      totalQuestions: questions.length,
      attempted,
      correct,
      wrong,
      timeTaken,
      answers,
      timestamp: Date.now(),
    };

    storage.saveResult(result);
    router.push(`/results/${sessionId}`);
  }, [questions, selectedAnswers, timeRemaining, startTime, isSubmitting, router]);

  // Countdown timer - auto-submit when time runs out
  useEffect(() => {
    if (!quizStarted || !startTime || timeRemaining <= 0 || isSubmitting) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [quizStarted, startTime, timeRemaining, isSubmitting, handleSubmit]);

  const handleAnswerSelect = (answerIndex: number) => {
    const currentQuestion = questions[currentQuestionIndex];
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion.id]: answerIndex,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  if (isLoadingQuestions) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md glass-strong border-white/20">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-400 mx-auto"></div>
              <p className="text-slate-400">Loading questions...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md glass-strong border-white/20">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <p className="text-slate-400">No questions available</p>
              <Link href="/dashboard">
                <Button className="gradient-primary hover:opacity-90 text-white">
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show start screen before quiz begins
  if (!quizStarted) {
    // Double-check quiz availability
    if (!isQuizAvailable()) {
      return (
        <div className="max-w-4xl mx-auto space-y-6 px-4 py-6">
          <Card className="glass-strong border-yellow-500/20 bg-yellow-950/20">
            <CardHeader>
              <CardTitle className="text-2xl font-bold tracking-tight text-center text-yellow-300">
                Quiz Not Yet Available
              </CardTitle>
              <CardDescription className="text-center text-yellow-200/80">
                The quiz will be available starting on {getQuizStartDate()}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-center gap-3 p-4 rounded-lg glass border border-yellow-500/30">
                <Calendar className="h-6 w-6 text-yellow-400" />
                <div className="text-center">
                  <p className="text-yellow-300 font-semibold">
                    {getDaysUntilQuiz()} day{getDaysUntilQuiz() !== 1 ? "s" : ""} remaining
                  </p>
                  <p className="text-sm text-yellow-200/80">until the quiz opens</p>
                </div>
              </div>
              <div className="flex justify-center">
                <Link href="/dashboard">
                  <Button
                    variant="outline"
                    size="lg"
                    className="glass-strong border-white/20 hover:border-indigo-500/50 text-white font-semibold shadow-lg"
                  >
                    Back to Dashboard
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto space-y-6 px-4 py-6">
        <Card className="glass-strong border-white/20">
          <CardHeader>
            <CardTitle className="text-2xl font-bold tracking-tight text-center">
              Ready to Start?
            </CardTitle>
            <CardDescription className="text-center text-slate-400">
              You're about to begin the quiz. Make sure you're ready!
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3 text-center">
              <div className="flex items-center justify-center gap-2 text-slate-300">
                <BookOpen className="h-5 w-5 text-indigo-400" />
                <span>{questions.length} Questions</span>
              </div>
              <div className="flex items-center justify-center gap-2 text-slate-300">
                <Clock className="h-5 w-5 text-emerald-400" />
                <span>{QUIZ_DURATION / 60} Minutes Time Limit</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={handleStartQuiz}
                size="lg"
                className="gradient-primary hover:opacity-90 text-white font-semibold shadow-lg px-8"
              >
                Start Quiz
              </Button>
              <Link href="/dashboard">
                <Button
                  variant="outline"
                  size="lg"
                  className="glass-strong border-white/20 hover:border-indigo-500/50 text-white font-semibold shadow-lg"
                >
                  Back to Dashboard
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const selectedAnswer = selectedAnswers[currentQuestion.id];

  return (
    <div className="max-w-4xl mx-auto space-y-6 px-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <Link href="/dashboard">
          <Button
            variant="outline"
            size="sm"
            className="glass border-white/10 text-slate-300 hover:bg-white/5"
          >
            Exit Quiz
          </Button>
        </Link>
        <CircularTimer
          totalSeconds={QUIZ_DURATION}
          remainingSeconds={timeRemaining}
          size={100}
        />
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-slate-400">
          <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
          <span className="font-semibold">{Math.round(progress)}%</span>
        </div>
        <div className="h-3 bg-slate-800/50 rounded-full overflow-hidden glass border border-white/10">
          <div
            className="h-full gradient-primary rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div key={currentQuestion.id} className="animate-in fade-in">
        <Card className="glass-strong border-white/20">
          <CardHeader>
            <CardTitle className="text-xl sm:text-2xl font-bold tracking-tight text-slate-100">
              {currentQuestion.question}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              
              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] ${
                    isSelected
                      ? "border-indigo-500 bg-indigo-500/20 shadow-lg glow"
                      : "border-white/10 glass hover:border-indigo-500/50 hover:bg-indigo-500/10"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        isSelected
                          ? "border-indigo-400 bg-indigo-500 text-white"
                          : "border-slate-500"
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="h-4 w-4" />}
                    </div>
                    <span className={`flex-1 text-base ${isSelected ? "text-slate-100 font-medium" : "text-slate-300"}`}>
                      {option}
                    </span>
                  </div>
                </button>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="glass border-white/10 text-slate-300 hover:bg-white/5 disabled:opacity-50"
        >
          Previous
        </Button>
        <div className="flex gap-2">
          {currentQuestionIndex === questions.length - 1 ? (
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="gradient-success hover:opacity-90 text-white font-semibold shadow-lg glow-emerald"
            >
              Submit Quiz
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="gradient-primary hover:opacity-90 text-white font-semibold shadow-lg"
            >
              Next
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
