"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { storage } from "@/lib/storage";
import { QuizResult } from "@/lib/types";
import { CheckCircle2, XCircle, Clock, Trophy, TrendingUp, Home, Target } from "lucide-react";
import Link from "next/link";
import { Confetti } from "@/components/confetti";

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const [result, setResult] = useState<QuizResult | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const sessionId = params.sessionId as string;

  useEffect(() => {
    // Check authentication
    const session = storage.getSession();
    if (!session) {
      router.push("/login");
      return;
    }

    const loadedResult = storage.getResult(sessionId);
    if (!loadedResult) {
      router.push("/login");
      return;
    }
    
    // Check if result belongs to current user (unless admin)
    if (session.role !== "admin" && loadedResult.userId !== session.userId) {
      router.push("/login");
      return;
    }
    
    setResult(loadedResult);
    const percentage = (loadedResult.correct / loadedResult.totalQuestions) * 100;
    if (percentage >= 75) {
      setShowConfetti(true);
    }
  }, [sessionId, router]);

  if (!result) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-md glass-strong border-white/20">
          <CardContent className="pt-6">
            <p className="text-center text-slate-400">Loading results...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const percentage = (result.correct / result.totalQuestions) * 100;
  const accuracy = result.attempted > 0 ? (result.correct / result.attempted) * 100 : 0;

  const getPerformanceSummary = () => {
    if (percentage >= 90) return { text: "Excellent", color: "text-emerald-400", glow: "glow-emerald" };
    if (percentage >= 75) return { text: "Very Good", color: "text-emerald-400", glow: "glow-emerald" };
    if (percentage >= 60) return { text: "Good", color: "text-indigo-400", glow: "" };
    if (percentage >= 50) return { text: "Average", color: "text-yellow-400", glow: "" };
    return { text: "Needs Improvement", color: "text-red-400", glow: "" };
  };

  const performance = getPerformanceSummary();
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 px-4">
      {showConfetti && <Confetti onComplete={() => setShowConfetti(false)} />}
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient">OBG Genius - Results</h1>
        <Link href="/">
          <Button
            variant="outline"
            size="sm"
            className="glass border-white/10 text-slate-300 hover:bg-white/5"
          >
            <Home className="h-4 w-4 mr-2" />
            Home
          </Button>
        </Link>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Performance Summary - Large Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 lg:row-span-2"
        >
          <Card className={`h-full glass-strong border-white/20 ${performance.glow}`}>
            <CardHeader className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.3 }}
              >
                <Trophy className="h-16 w-16 mx-auto mb-4 text-yellow-400" />
              </motion.div>
              <CardTitle className="text-2xl font-bold tracking-tight">Performance Summary</CardTitle>
              <CardDescription className="text-xl mt-2">
                <span className={performance.color}>{performance.text}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mt-6">
                <div className="flex justify-between text-sm text-slate-400 mb-2">
                  <span>Score</span>
                  <span className="font-semibold text-slate-300">{percentage.toFixed(1)}%</span>
                </div>
                <div className="h-4 bg-slate-800/50 rounded-full overflow-hidden glass border border-white/10">
                  <motion.div
                    className={`h-full ${
                      percentage >= 75
                        ? "gradient-success"
                        : percentage >= 50
                        ? "gradient-primary"
                        : "bg-red-500"
                    } rounded-full`}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Correct Answers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="h-full glass-strong border-emerald-500/20 glow-emerald">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="h-6 w-6 text-emerald-400" />
                <CardTitle className="text-lg font-bold tracking-tight">Correct</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-emerald-400">{result.correct}</p>
              <p className="text-sm text-slate-400 mt-2">out of {result.totalQuestions}</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Wrong Answers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="h-full glass-strong border-red-500/20">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <XCircle className="h-6 w-6 text-red-400" />
                <CardTitle className="text-lg font-bold tracking-tight">Wrong</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-red-400">{result.wrong}</p>
              <p className="text-sm text-slate-400 mt-2">incorrect answers</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Time Taken */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="h-full glass-strong border-indigo-500/20">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Clock className="h-6 w-6 text-indigo-400" />
                <CardTitle className="text-lg font-bold tracking-tight">Time</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-indigo-400">{formatTime(result.timeTaken)}</p>
              <p className="text-sm text-slate-400 mt-2">time taken</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Accuracy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="h-full glass-strong border-violet-500/20">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Target className="h-6 w-6 text-violet-400" />
                <CardTitle className="text-lg font-bold tracking-tight">Accuracy</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-4xl font-bold text-violet-400">{accuracy.toFixed(1)}%</p>
              <p className="text-sm text-slate-400 mt-2">answer accuracy</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Attempted */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:col-span-2"
        >
          <Card className="h-full glass-strong border-white/20">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="h-6 w-6 text-slate-300" />
                <CardTitle className="text-lg font-bold tracking-tight">Attempted</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-4">
                <p className="text-4xl font-bold text-slate-200">{result.attempted}</p>
                <p className="text-2xl text-slate-400">/</p>
                <p className="text-4xl font-bold text-slate-400">{result.totalQuestions}</p>
              </div>
              <p className="text-sm text-slate-400 mt-2">questions answered</p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="flex flex-col sm:flex-row gap-3"
      >
        <Link href="/quiz" className="flex-1">
          <Button className="w-full gradient-primary hover:opacity-90 text-white font-semibold shadow-lg">
            Retake Quiz
          </Button>
        </Link>
        <Link href="/" className="flex-1">
          <Button
            variant="outline"
            className="w-full glass border-white/10 text-slate-300 hover:bg-white/5"
          >
            Back to Home
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
