import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';

interface WelcomeOverlayProps {
  onStart: () => void;
  show: boolean;
}

export default function WelcomeOverlay({ onStart, show }: WelcomeOverlayProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1 } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ 
              type: "spring",
              stiffness: 400,
              damping: 25,
              delay: 0.2
            }}
            className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 backdrop-blur-lg rounded-3xl p-8 max-w-md mx-4 border border-white/10"
          >
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl font-bold text-white text-center mb-4"
            >
              🎉 Welcome! 🎂
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-white/90 text-center mb-8"
            >
              Click the button below to start the celebration with music!
            </motion.p>
            <motion.button
              onClick={onStart}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-white/10 hover:bg-white/20 
                rounded-2xl backdrop-blur-sm border border-white/20 text-white font-medium transition-colors"
            >
              <Play className="w-6 h-6" />
              Start Celebration
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}