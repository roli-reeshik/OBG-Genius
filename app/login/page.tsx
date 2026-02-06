"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
// Removed framer-motion for better performance
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Lock, Mail, User, AlertCircle } from "lucide-react";
import Link from "next/link";
import { storage, initializeAdmin } from "@/lib/storage";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"admin" | "student">("student");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Initialize admin user lazily
    initializeAdmin();
    
    // Check if already logged in
    const session = storage.getSession();
    if (session) {
      if (session.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const user = storage.getUserByEmail(email);
    
    if (!user) {
      setError("User not found. Please sign up first.");
      setIsLoading(false);
      return;
    }

    if (user.password !== password) {
      setError("Invalid password");
      setIsLoading(false);
      return;
    }

    if (user.role !== role) {
      setError(`This account is registered as ${user.role}, not ${role}`);
      setIsLoading(false);
      return;
    }

    // Create session
    const session = {
      userId: user.id,
      email: user.email,
      role: user.role,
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
              Login
            </CardTitle>
            <CardDescription className="text-center text-slate-400 text-sm">
              Sign in to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Role Selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Login As</label>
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
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 glass border-white/10 bg-slate-900/50 text-slate-100 placeholder:text-slate-500"
                    required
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
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>

              <div className="text-center text-sm text-slate-400">
                Don't have an account?{" "}
                <Link href="/signup" className="text-indigo-400 hover:text-indigo-300 underline">
                  Sign up
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
