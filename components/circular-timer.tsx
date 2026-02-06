"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface CircularTimerProps {
  totalSeconds: number;
  remainingSeconds: number;
  size?: number;
  strokeWidth?: number;
}

export function CircularTimer({
  totalSeconds,
  remainingSeconds,
  size = 80,
  strokeWidth = 6,
}: CircularTimerProps) {
  const [isLow, setIsLow] = useState(false);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = remainingSeconds / totalSeconds;
  const offset = circumference - progress * circumference;

  useEffect(() => {
    setIsLow(remainingSeconds < 60);
  }, [remainingSeconds]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const color = isLow ? "#ef4444" : "#6366f1";
  const glowClass = isLow ? "glow-red" : "";

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
        style={{ filter: isLow ? "drop-shadow(0 0 8px rgba(239, 68, 68, 0.6))" : undefined }}
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "linear" }}
          style={{
            filter: isLow ? "drop-shadow(0 0 6px rgba(239, 68, 68, 0.8))" : undefined,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          className={`text-sm font-bold ${isLow ? "text-red-400" : "text-indigo-400"}`}
          animate={isLow ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
        >
          {formatTime(remainingSeconds)}
        </motion.span>
      </div>
    </div>
  );
}
