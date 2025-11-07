import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Heart {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  color: string;
}

export default function FloatingHearts({ active }: { active: boolean }) {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    if (active) {
      const newHearts = Array.from({ length: 25 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 1.5,
        duration: 4 + Math.random() * 2,
        size: 0.8 + Math.random() * 0.4, // Random size variation
        color: `hsl(${340 + Math.random() * 40}, 100%, ${60 + Math.random() * 20}%)`, // Pink variations
      }));
      setHearts(newHearts);
    }
  }, [active]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-4xl"
          style={{ 
            left: `${heart.x}%`,
            bottom: '-50px',
            color: heart.color,
            filter: 'drop-shadow(0 0 8px rgba(255,182,193,0.5))',
            fontSize: `${heart.size * 3}rem`
          }}
          initial={{ y: 0, opacity: 0, scale: 0.5 }}
          animate={{
            y: -window.innerHeight - 100,
            opacity: [0, 1, 1, 0],
            scale: [0.5, 1.2, 1, 0.8],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            ease: [0.4, 0, 0.2, 1],
          }}
        >
          💖
        </motion.div>
      ))}
    </div>
  );
}
