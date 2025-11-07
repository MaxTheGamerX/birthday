import { motion } from 'framer-motion';

export default function FloatingBubbles() {
  const bubbles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    size: 30 + Math.random() * 80,
    x: Math.random() * 100,
    delay: Math.random() * 3,
    duration: 8 + Math.random() * 7,
    color: `hsl(${Math.random() * 60 + 180}, 70%, 50%)`, // Blue-ish colors
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {bubbles.map((bubble) => (
        <motion.div
          key={bubble.id}
          className="absolute rounded-full backdrop-blur-sm"
          style={{
            width: bubble.size,
            height: bubble.size,
            left: `${bubble.x}%`,
            bottom: '-100px',
            background: `radial-gradient(circle at 30% 30%, ${bubble.color}15, ${bubble.color}05)`,
            border: `2px solid ${bubble.color}30`,
            boxShadow: `0 0 20px ${bubble.color}20`,
          }}
          animate={{
            y: [-100, -window.innerHeight - 200],
            x: [0, Math.sin(bubble.id * 0.5) * 150, 0],
            opacity: [0, 0.8, 0.8, 0],
            scale: [0.8, 1, 1, 0.9],
          }}
          transition={{
            duration: bubble.duration,
            delay: bubble.delay,
            repeat: Infinity,
            ease: [0.4, 0, 0.2, 1] // Custom easing for smoother motion
          }}
        />
      ))}
    </div>
  );
}
