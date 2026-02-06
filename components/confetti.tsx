"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Confetti({ onComplete }: { onComplete?: () => void }) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; delay: number }>>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 0.5,
    }));
    setParticles(newParticles);

    if (onComplete) {
      setTimeout(onComplete, 3000);
    }
  }, [onComplete]);

  const colors = ["#6366f1", "#8b5cf6", "#10b981", "#f59e0b", "#ef4444", "#ec4899"];

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => {
        const color = colors[Math.floor(Math.random() * colors.length)];
        return (
          <motion.div
            key={particle.id}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${particle.x}%`,
              backgroundColor: color,
              boxShadow: `0 0 10px ${color}`,
            }}
            initial={{ y: -20, opacity: 1, scale: 0 }}
            animate={{
              y: window.innerHeight + 100,
              opacity: [1, 1, 0],
              scale: [0, 1, 0.5],
              rotate: [0, 360],
            }}
            transition={{
              duration: 2 + Math.random(),
              delay: particle.delay,
              ease: "easeOut",
            }}
          />
        );
      })}
    </div>
  );
}
