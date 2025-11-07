import { motion } from 'framer-motion';

interface CandleProps {
  lit: boolean;
  onBlow: () => void;
}

export default function Candle({ lit }: CandleProps) {
  return (
    <div className="relative flex flex-col items-center">
      {lit && (
        <>
          <motion.div
            className="absolute -top-8 w-6 h-8"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-6 h-8 bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-200 rounded-full blur-sm"></div>
          </motion.div>

          <motion.div
            className="absolute -top-6 w-4 h-6"
            animate={{
              y: [-2, -4, -2],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-4 h-6 bg-gradient-to-t from-orange-400 via-yellow-300 to-white rounded-full"></div>
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-3 bg-yellow-100 rounded-full"></div>
          </motion.div>

          <motion.div
            className="absolute -top-10 w-8 h-8 bg-yellow-300 rounded-full blur-md opacity-50"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
            }}
          ></motion.div>
        </>
      )}

      {!lit && (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 1, y: -10 }}
            animate={{ 
              opacity: [0, 1, 0],
              scale: [1, 1.5, 0.8],
              y: [-10, -30, -50]
            }}
            transition={{ duration: 1.5 }}
            className="absolute -top-12 origin-bottom"
          >
            <div className="text-gray-400 text-2xl">💨</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ 
              opacity: [1, 0],
              scale: [1, 0.8],
              y: [0, -5] 
            }}
            transition={{ duration: 0.3 }}
            className="absolute -top-6 w-4 h-6"
          >
            <div className="w-4 h-6 bg-gradient-to-t from-orange-400 via-yellow-300 to-white rounded-full opacity-50"></div>
          </motion.div>
        </>
      )}

      <div className="w-3 h-12 bg-gradient-to-b from-red-400 to-red-600 rounded-sm shadow-lg"></div>
    </div>
  );
}
