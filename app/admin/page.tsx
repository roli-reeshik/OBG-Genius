"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
// Removed framer-motion for better performance
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { storage } from "@/lib/storage";
import { Question, User, QuizResult } from "@/lib/types";
import { Upload, CheckCircle2, AlertCircle, LogOut, FileDown, Users, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function AdminPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [jsonInput, setJsonInput] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [questionCount, setQuestionCount] = useState(0);
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [allResults, setAllResults] = useState<QuizResult[]>([]);
  const [activeTab, setActiveTab] = useState<"questions" | "users">("users");

  useEffect(() => {
    // Check authentication
    const session = storage.getSession();
    if (!session || session.role !== "admin") {
      router.push("/login");
      return;
    }

    setIsAuthenticated(true);
    const user = storage.getUserById(session.userId);
    setCurrentUser(user);

    // Load data asynchronously to prevent blocking
    setTimeout(() => {
      const questions = storage.getQuestions();
      setQuestionCount(questions.length);
      setAllQuestions(questions);
      
      const users = storage.getUsers();
      setAllUsers(users);
      
      const results = storage.getResults();
      setAllResults(results);
    }, 0);
  }, [router]);

  const handleLogout = () => {
    storage.clearSession();
    router.push("/login");
  };

  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-400"></div>
      </div>
    );
  }

  const validateAndSave = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      const questionsArray = Array.isArray(parsed) ? parsed : [parsed];
      
      const validatedQuestions: Question[] = questionsArray.map((q: any, index: number) => {
        if (!q.question || !q.options || !Array.isArray(q.options) || q.options.length !== 4) {
          throw new Error(`Question ${index + 1}: Must have 'question' and 'options' array with 4 items`);
        }
        if (typeof q.correctAnswer !== "number" || q.correctAnswer < 0 || q.correctAnswer > 3) {
          throw new Error(`Question ${index + 1}: 'correctAnswer' must be a number between 0-3`);
        }
        
        return {
          id: q.id || `q-${Date.now()}-${index}`,
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
        };
      });

      storage.saveQuestions(validatedQuestions);
      setStatus({ type: "success", message: `Successfully saved ${validatedQuestions.length} question(s)!` });
      setQuestionCount(validatedQuestions.length);
      setAllQuestions(validatedQuestions);
      setJsonInput("");
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Invalid JSON format",
      });
    }
  };

  const loadFromFile = async () => {
    setStatus(null);
    try {
      const response = await fetch("/api/load-questions");
      if (!response.ok) {
        throw new Error("Failed to load questions from file");
      }
      const data = await response.json();
      
      if (data.questions && data.questions.length > 0) {
        storage.saveQuestions(data.questions);
        setStatus({ 
          type: "success", 
          message: `Successfully loaded ${data.count} questions from questions.json!` 
        });
        setQuestionCount(data.count);
        setAllQuestions(data.questions);
        setJsonInput(JSON.stringify(data.questions, null, 2));
      } else {
        throw new Error("No questions found in file");
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Failed to load questions from file",
      });
    }
  };

  const exampleJSON = `[
  {
    "question": "What is the capital of France?",
    "options": ["London", "Berlin", "Paris", "Madrid"],
    "correctAnswer": 2
  }
]`;

  // Calculate user statistics
  const getUserStats = (userId: string) => {
    const userResults = allResults.filter(r => r.userId === userId);
    const totalAttempted = userResults.reduce((sum, r) => sum + r.attempted, 0);
    const totalCorrect = userResults.reduce((sum, r) => sum + r.correct, 0);
    const totalWrong = userResults.reduce((sum, r) => sum + r.wrong, 0);
    const totalTime = userResults.reduce((sum, r) => sum + r.timeTaken, 0);
    const quizCount = userResults.length;
    
    return {
      quizCount,
      totalAttempted,
      totalCorrect,
      totalWrong,
      totalTime,
      averageScore: quizCount > 0 ? ((totalCorrect / (totalCorrect + totalWrong)) * 100).toFixed(1) : "0",
    };
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 px-4 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gradient">Admin Panel</h1>
          <p className="text-slate-400 mt-2 text-base">
            Welcome, {currentUser?.email}
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handleLogout}
            size="sm"
            className="glass border-white/10 text-slate-300 hover:bg-white/5"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/10">
        <button
          onClick={() => setActiveTab("users")}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === "users"
              ? "text-indigo-400 border-b-2 border-indigo-400"
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          <Users className="h-4 w-4 inline mr-2" />
          Users & Scores
        </button>
        <button
          onClick={() => setActiveTab("questions")}
          className={`px-4 py-2 font-medium transition-colors ${
            activeTab === "questions"
              ? "text-indigo-400 border-b-2 border-indigo-400"
              : "text-slate-400 hover:text-slate-300"
          }`}
        >
          <TrendingUp className="h-4 w-4 inline mr-2" />
          Questions Management
        </button>
      </div>

      {/* Users & Scores Tab */}
      {activeTab === "users" && (
        <div className="space-y-6">
          {/* Registered Users Table */}
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle className="text-xl font-bold tracking-tight flex items-center gap-2">
                <Users className="h-5 w-5" />
                Registered Users ({allUsers.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-3 text-slate-300 font-semibold">Email</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Role</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Registered</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Quizzes Taken</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map((user) => {
                      const stats = getUserStats(user.id);
                      return (
                        <tr key={user.id} className="border-b border-white/5 hover:bg-white/5">
                          <td className="p-3 text-slate-200">{user.email}</td>
                          <td className="p-3">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              user.role === "admin" 
                                ? "bg-indigo-500/20 text-indigo-300" 
                                : "bg-emerald-500/20 text-emerald-300"
                            }`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="p-3 text-slate-400">
                            {new Date(user.createdAt).toLocaleDateString()}
                          </td>
                          <td className="p-3 text-slate-200">{stats.quizCount}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* User Scores Table */}
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle className="text-xl font-bold tracking-tight flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                User Scores & Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-3 text-slate-300 font-semibold">User Email</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Quizzes</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Attempted</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Correct</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Wrong</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Total Time</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Avg Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map((user) => {
                      const stats = getUserStats(user.id);
                      if (stats.quizCount === 0) return null;
                      return (
                        <tr key={user.id} className="border-b border-white/5 hover:bg-white/5">
                          <td className="p-3 text-slate-200">{user.email}</td>
                          <td className="p-3 text-slate-200">{stats.quizCount}</td>
                          <td className="p-3 text-slate-200">{stats.totalAttempted}</td>
                          <td className="p-3 text-emerald-400 font-medium">{stats.totalCorrect}</td>
                          <td className="p-3 text-red-400 font-medium">{stats.totalWrong}</td>
                          <td className="p-3 text-slate-200">{formatTime(stats.totalTime)}</td>
                          <td className="p-3">
                            <span className={`font-semibold ${
                              parseFloat(stats.averageScore) >= 75 
                                ? "text-emerald-400" 
                                : parseFloat(stats.averageScore) >= 50
                                ? "text-yellow-400"
                                : "text-red-400"
                            }`}>
                              {stats.averageScore}%
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                    {allUsers.every(user => getUserStats(user.id).quizCount === 0) && (
                      <tr>
                        <td colSpan={7} className="p-6 text-center text-slate-400">
                          No quiz results yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Quiz Results */}
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle className="text-xl font-bold tracking-tight">Detailed Quiz Results</CardTitle>
              <CardDescription className="text-slate-400">
                All quiz attempts by all users
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-3 text-slate-300 font-semibold">User</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Date</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Attempted</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Correct</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Wrong</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Time</th>
                      <th className="text-left p-3 text-slate-300 font-semibold">Score</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allResults
                      .sort((a, b) => b.timestamp - a.timestamp)
                      .map((result) => {
                        const user = allUsers.find(u => u.id === result.userId);
                        const score = result.totalQuestions > 0 
                          ? ((result.correct / result.totalQuestions) * 100).toFixed(1)
                          : "0";
                        return (
                          <tr key={result.sessionId} className="border-b border-white/5 hover:bg-white/5">
                            <td className="p-3 text-slate-200">{user?.email || "Unknown"}</td>
                            <td className="p-3 text-slate-400">
                              {new Date(result.timestamp).toLocaleString()}
                            </td>
                            <td className="p-3 text-slate-200">{result.attempted}/{result.totalQuestions}</td>
                            <td className="p-3 text-emerald-400 font-medium">{result.correct}</td>
                            <td className="p-3 text-red-400 font-medium">{result.wrong}</td>
                            <td className="p-3 text-slate-200">{formatTime(result.timeTaken)}</td>
                            <td className="p-3">
                              <span className={`font-semibold ${
                                parseFloat(score) >= 75 
                                  ? "text-emerald-400" 
                                  : parseFloat(score) >= 50
                                  ? "text-yellow-400"
                                  : "text-red-400"
                              }`}>
                                {score}%
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    {allResults.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-6 text-center text-slate-400">
                          No quiz results yet
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Questions Management Tab */}
      {activeTab === "questions" && (
        <div className="space-y-6">
          {/* Questions List View */}
          <Card className="glass-strong border-white/20">
            <CardHeader>
              <CardTitle className="text-xl font-bold tracking-tight flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                All Questions ({questionCount})
              </CardTitle>
              <CardDescription className="text-slate-400">
                View and manage all quiz questions
              </CardDescription>
            </CardHeader>
            <CardContent>
              {allQuestions.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <p>No questions loaded yet. Use "Load from File" or upload JSON below.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[600px] overflow-y-auto">
                  {allQuestions.map((question, index) => (
                    <div
                      key={question.id}
                      className="p-4 rounded-lg glass border border-white/10 hover:border-indigo-500/50 transition-all"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/20 px-2 py-1 rounded">
                              Q{index + 1}
                            </span>
                            <span className="text-xs text-slate-400">ID: {question.id.substring(0, 8)}...</span>
                          </div>
                          <h3 className="text-base font-semibold text-slate-100 mb-3">{question.question}</h3>
                          <div className="space-y-2">
                            {question.options.map((option, optIndex) => (
                              <div
                                key={optIndex}
                                className={`flex items-center gap-2 p-2 rounded ${
                                  optIndex === question.correctAnswer
                                    ? "bg-emerald-500/20 border border-emerald-500/30"
                                    : "bg-slate-800/30 border border-white/5"
                                }`}
                              >
                                <span className={`text-xs font-medium w-6 h-6 flex items-center justify-center rounded ${
                                  optIndex === question.correctAnswer
                                    ? "bg-emerald-500 text-white"
                                    : "bg-slate-700 text-slate-300"
                                }`}>
                                  {String.fromCharCode(65 + optIndex)}
                                </span>
                                <span className={`text-sm ${
                                  optIndex === question.correctAnswer
                                    ? "text-emerald-300 font-medium"
                                    : "text-slate-300"
                                }`}>
                                  {option}
                                </span>
                                {optIndex === question.correctAnswer && (
                                  <CheckCircle2 className="h-4 w-4 text-emerald-400 ml-auto" />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Question Upload Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <Card className="h-full glass-strong border-white/20">
                <CardHeader>
                  <CardTitle className="text-xl font-bold tracking-tight">Question Upload</CardTitle>
                  <CardDescription className="text-slate-400">
                    Upload new questions via JSON format
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-300">JSON/Array of Questions</label>
                    <Textarea
                      value={jsonInput}
                      onChange={(e) => setJsonInput(e.target.value)}
                      placeholder="Paste JSON array of questions here..."
                      className="min-h-[300px] font-mono text-sm resize-none glass border-white/10 bg-slate-900/50 text-slate-100 placeholder:text-slate-500"
                    />
                  </div>

                  {status && (
                    <div
                      className={`flex items-start gap-2 p-4 rounded-lg glass border animate-in fade-in ${
                        status.type === "success"
                          ? "border-emerald-500/20 bg-emerald-950/20 text-emerald-300"
                          : "border-red-500/20 bg-red-950/20 text-red-300"
                      }`}
                    >
                      {status.type === "success" ? (
                        <CheckCircle2 className="h-5 w-5 mt-0.5 flex-shrink-0" />
                      ) : (
                        <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                      )}
                      <span className="text-sm">{status.message}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                      onClick={validateAndSave}
                      className="flex-1 gradient-primary hover:opacity-90 text-white font-semibold shadow-lg"
                      size="lg"
                      disabled={!jsonInput.trim()}
                    >
                      <Upload className="h-4 w-4 mr-2" />
                      Save Questions
                    </Button>
                    <Button
                      onClick={loadFromFile}
                      className="gradient-success hover:opacity-90 text-white font-semibold shadow-lg"
                      size="lg"
                    >
                      <FileDown className="h-4 w-4 mr-2" />
                      Load from File
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setJsonInput(exampleJSON);
                        setStatus(null);
                      }}
                      size="lg"
                      className="glass border-white/10 text-slate-300 hover:bg-white/5"
                    >
                      Load Example
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-6 glass-strong border-white/20">
                <CardHeader>
                  <CardTitle className="text-lg font-bold tracking-tight">Format Guide</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-sm">
                    <div>
                      <p className="font-semibold mb-2 text-slate-300">Each question should have:</p>
                      <ul className="list-disc list-inside space-y-2 ml-2 text-slate-400">
                        <li>
                          <code className="bg-slate-800/50 px-2 py-1 rounded text-xs text-indigo-300">question</code>
                          <span className="ml-2">The question text (string)</span>
                        </li>
                        <li>
                          <code className="bg-slate-800/50 px-2 py-1 rounded text-xs text-indigo-300">options</code>
                          <span className="ml-2">Array of 4 option strings</span>
                        </li>
                        <li>
                          <code className="bg-slate-800/50 px-2 py-1 rounded text-xs text-indigo-300">correctAnswer</code>
                          <span className="ml-2">Index of correct answer (0-3)</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
