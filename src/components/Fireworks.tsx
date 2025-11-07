import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Firework {
  id: number;
  x: number;
  y: number;
  color: string;
}

export default function Fireworks({ active }: { active: boolean }) {
  const [fireworks, setFireworks] = useState<Firework[]>([]);

  useEffect(() => {
    if (!active) return;

    const colors = ['#ec4899', '#f43f5e', '#a855f7', '#facc15', '#3b82f6', '#10b981'];
    const interval = setInterval(() => {
      const newFirework: Firework = {
        id: Date.now() + Math.random(),
        x: 20 + Math.random() * 60,
        y: 20 + Math.random() * 40,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
      setFireworks((prev) => [...prev, newFirework]);

      setTimeout(() => {
        setFireworks((prev) => prev.filter((f) => f.id !== newFirework.id));
      }, 2000);
    }, 400);

    return () => clearInterval(interval);
  }, [active]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {fireworks.map((firework) => (
        <div
          key={firework.id}
          className="absolute"
          style={{ left: `${firework.x}%`, top: `${firework.y}%` }}
        >
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            return (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  backgroundColor: firework.color,
                }}
                initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                animate={{
                  x: Math.cos((angle * Math.PI) / 180) * 100,
                  y: Math.sin((angle * Math.PI) / 180) * 100,
                  scale: 0,
                  opacity: 0,
                }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
