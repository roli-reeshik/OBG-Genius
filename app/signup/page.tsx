"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
// Removed framer-motion for better performance
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Lock, Mail, User, AlertCircle, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { storage } from "@/lib/storage";
import { storage } from "@/lib/storage";

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState<"admin" | "student">("student");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    // Check if user already exists
    const existingUser = storage.getUserByEmail(email);
    if (existingUser) {
      setError("Email already registered. Please sign in instead.");
      return;
    }

    setIsLoading(true);

    // Create new user
    const newUser = {
      id: `user-${Date.now()}`,
      email: email.toLowerCase(),
      password: password, // In production, hash this
      role: role,
      createdAt: Date.now(),
    };

    storage.saveUser(newUser);

    // Auto login
    const session = {
      userId: newUser.id,
      email: newUser.email,
      role: newUser.role,
      expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    };

    storage.saveSession(session);

    // Redirect based on role
    if (role === "admin") {
      router.push("/admin");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="w-full max-w-md animate-in fade-in">
        <Card className="glass-strong border-white/20">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl font-bold text-center tracking-tight">
              Sign Up
            </CardTitle>
            <CardDescription className="text-center text-slate-400 text-sm">
              Create a new account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Register As</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole("student")}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      role === "student"
                        ? "border-indigo-500 bg-indigo-500/20 text-indigo-300"
                        : "border-white/10 glass text-slate-300 hover:border-indigo-500/50"
                    }`}
                  >
                    <User className="h-4 w-4 mx-auto mb-1" />
                    <span className="text-xs font-medium">Student</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole("admin")}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      role === "admin"
                        ? "border-indigo-500 bg-indigo-500/20 text-indigo-300"
                        : "border-white/10 glass text-slate-300 hover:border-indigo-500/50"
                    }`}
                  >
                    <User className="h-4 w-4 mx-auto mb-1" />
                    <span className="text-xs font-medium">Admin</span>
                  </button>
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-300">
                  Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 glass border-white/10 bg-slate-900/50 text-slate-100 placeholder:text-slate-500"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-slate-300">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter password (min 6 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 glass border-white/10 bg-slate-900/50 text-slate-100 placeholder:text-slate-500"
                    required
                    minLength={6}
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-300">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="pl-10 glass border-white/10 bg-slate-900/50 text-slate-100 placeholder:text-slate-500"
                    required
                    minLength={6}
                  />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-lg glass border-red-500/20 bg-red-950/20 text-red-300 animate-in fade-in">
                  <AlertCircle className="h-4 w-4" />
                  <span className="text-sm">{error}</span>
                </div>
              )}

              <Button
                type="submit"
                className="w-full gradient-primary hover:opacity-90 text-white font-semibold shadow-lg"
                disabled={isLoading}
              >
                {isLoading ? "Creating account..." : "Sign Up"}
              </Button>

              <div className="text-center text-sm text-slate-400">
                Already have an account?{" "}
                <Link href="/login" className="text-indigo-400 hover:text-indigo-300 underline">
                  Sign in
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
