"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { storage } from "@/lib/storage";
import { Clock, BookOpen, Target, AlertCircle, LogOut, Calendar } from "lucide-react";
import Link from "next/link";
import { isQuizAvailable, getQuizStartDate, getDaysUntilQuiz } from "@/lib/quiz-config";

const QUIZ_DURATION = 45 * 60; // 45 minutes in seconds

export default function DashboardPage() {
  const router = useRouter();
  const [questionCount, setQuestionCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [quizAvailable, setQuizAvailable] = useState(false);

  useEffect(() => {
    // Check authentication
    const session = storage.getSession();
    if (!session || session.role !== "student") {
      router.push("/login");
      return;
    }

    // Load question count
    const loadQuestionCount = async () => {
      let questions = storage.getQuestions();
      
      // If no questions in storage, try to load from file
      if (questions.length === 0) {
        try {
          const response = await fetch("/api/load-questions");
          if (response.ok) {
            const data = await response.json();
            if (data.questions && data.questions.length > 0) {
              storage.saveQuestions(data.questions);
              questions = data.questions;
            }
          }
        } catch (error) {
          console.error("Failed to load questions:", error);
        }
      }
      
      setQuestionCount(questions.length);
      setIsLoading(false);
    };

    loadQuestionCount();
    setQuizAvailable(isQuizAvailable());
  }, [router]);

  const handleStartQuiz = () => {
    router.push("/quiz");
  };

  const handleLogout = () => {
    storage.clearSession();
    router.push("/login");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-400"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 px-4 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient">Welcome to OBG Genius</h1>
          <p className="text-slate-400 mt-2">Ready to test your knowledge?</p>
        </div>
        <Button
          variant="outline"
          onClick={handleLogout}
          size="sm"
          className="glass-strong border-white/20"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>

      {/* Quiz Info Card */}
      <Card className="glass-strong border-white/20">
        <CardHeader>
          <CardTitle className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-indigo-400" />
            Quiz Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {questionCount === 0 ? (
            <div className="flex items-center gap-3 p-4 rounded-lg glass border border-yellow-500/20 bg-yellow-950/20 text-yellow-300">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <div>
                <p className="font-semibold">No questions available</p>
                <p className="text-sm text-yellow-200/80">Please contact admin to load questions.</p>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-4 rounded-lg glass border border-white/10">
                  <div className="p-3 rounded-lg bg-indigo-500/20">
                    <BookOpen className="h-6 w-6 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Total Questions</p>
                    <p className="text-2xl font-bold text-white">{questionCount}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-lg glass border border-white/10">
                  <div className="p-3 rounded-lg bg-emerald-500/20">
                    <Clock className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-400">Time Limit</p>
                    <p className="text-2xl font-bold text-white">{QUIZ_DURATION / 60} minutes</p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg glass border border-indigo-500/20 bg-indigo-950/20">
                <div className="flex items-start gap-3">
                  <Target className="h-5 w-5 text-indigo-400 mt-0.5 flex-shrink-0" />
                  <div className="space-y-2">
                    <p className="font-semibold text-indigo-300">Instructions:</p>
                    <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside ml-2">
                      <li>You have {QUIZ_DURATION / 60} minutes to complete the quiz</li>
                      <li>The quiz will auto-submit when time runs out</li>
                      <li>Answer all questions to the best of your ability</li>
                      <li>You can navigate between questions using Previous/Next buttons</li>
                      <li>Once you submit, you cannot change your answers</li>
                      <li>Your time taken will be recorded and displayed with your results</li>
                      <li>Your score will be displayed immediately after submission</li>
                    </ul>
                  </div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Quiz Availability Notice */}
      {!quizAvailable && (
        <Card className="glass-strong border-yellow-500/20 bg-yellow-950/20">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <Calendar className="h-6 w-6 text-yellow-400 mt-0.5 flex-shrink-0" />
              <div className="space-y-2">
                <p className="font-semibold text-yellow-300">Quiz Not Yet Available</p>
                <p className="text-sm text-yellow-200/80">
                  The quiz will be available starting on <span className="font-semibold">{getQuizStartDate()}</span>.
                </p>
                {getDaysUntilQuiz() > 0 && (
                  <p className="text-sm text-yellow-200/80">
                    {getDaysUntilQuiz()} day{getDaysUntilQuiz() !== 1 ? "s" : ""} remaining until the quiz opens.
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Start Quiz Button */}
      {questionCount > 0 && quizAvailable && (
        <div className="flex justify-center">
          <Button
            onClick={handleStartQuiz}
            size="lg"
            className="gradient-primary hover:opacity-90 text-white font-semibold shadow-lg px-8 py-6 text-lg"
          >
            Start Quiz
          </Button>
        </div>
      )}
    </div>
  );
}
