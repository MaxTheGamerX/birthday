import { motion } from 'framer-motion';

export default function GlowingLights() {
  const lights = Array.from({ length: 8 }, (_, i) => ({
    id: i,
    x: (i * 100) / 7,
    delay: i * 0.2,
  }));

  return (
    <div className="fixed top-0 left-0 right-0 z-10 pointer-events-none">
      <div className="flex justify-around items-start pt-4 px-4">
        {lights.map((light) => (
          <motion.div
            key={light.id}
            className="relative"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: light.delay, duration: 0.5 }}
          >
            <motion.div
              className="w-4 h-6 rounded-full"
              style={{
                background: `linear-gradient(to bottom, ${
                  ['#ec4899', '#f43f5e', '#facc15', '#3b82f6', '#a855f7', '#10b981'][
                    light.id % 6
                  ]
                }, transparent)`,
              }}
              animate={{
                opacity: [0.5, 1, 0.5],
                boxShadow: [
                  '0 0 10px rgba(236, 72, 153, 0.5)',
                  '0 0 20px rgba(236, 72, 153, 0.8)',
                  '0 0 10px rgba(236, 72, 153, 0.5)',
                ],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: light.delay,
              }}
            />
            <div className="w-0.5 h-8 bg-gray-800 mx-auto"></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
