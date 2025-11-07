import { motion } from 'framer-motion';

interface Balloon {
  id: number;
  x: number;
  size: number;
  delay: number;
  color: string;
  rotation: number;
}

export default function BirthdayBalloons() {
  const generateBalloons = (count: number): Balloon[] => 
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: 60 + Math.random() * 40,
      delay: Math.random() * 2,
      color: getRandomColor(),
      rotation: -15 + Math.random() * 30,
    }));

  const getRandomColor = () => {
    const colors = [
      'linear-gradient(135deg, #FF6B6B, #FF8787)',  // Red
      'linear-gradient(135deg, #4ECDC4, #45B7AF)',  // Teal
      'linear-gradient(135deg, #FFD93D, #FFB302)',  // Yellow
      'linear-gradient(135deg, #95D5B2, #74C69D)',  // Green
      'linear-gradient(135deg, #FF9F1C, #FF8400)',  // Orange
      'linear-gradient(135deg, #B5179E, #9B0989)',  // Purple
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const balloons = generateBalloons(12);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {balloons.map((balloon) => (
        <motion.div
          key={balloon.id}
          className="absolute"
          style={{
            left: `${balloon.x}%`,
            bottom: '-100px',
          }}
          initial={{ y: 0, scale: 0 }}
          animate={{
            y: [-50, -70, -50],
            scale: 1,
            rotate: [balloon.rotation - 5, balloon.rotation + 5, balloon.rotation - 5],
          }}
          transition={{
            y: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            },
            rotate: {
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            },
            scale: {
              duration: 0.5,
              delay: balloon.delay
            }
          }}
        >
          {/* Balloon */}
          <div
            style={{
              width: balloon.size,
              height: balloon.size * 1.2,
              background: balloon.color,
              borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
              boxShadow: '0 8px 24px rgba(0,0,0,0.15), inset 0 4px 12px rgba(255,255,255,0.4)',
            }}
            className="relative"
          >
            {/* Balloon shine */}
            <div
              className="absolute w-[40%] h-[40%] rounded-full"
              style={{
                background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4), transparent)',
                top: '10%',
                left: '10%',
              }}
            />
          </div>
          {/* String */}
          <motion.div
            className="w-[2px] h-[100px] mx-auto bg-gradient-to-b from-gray-400 to-gray-300"
            style={{
              transformOrigin: 'top',
            }}
            animate={{
              scaleY: [1, 1.02, 1],
              rotate: [0, 2, -2, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}