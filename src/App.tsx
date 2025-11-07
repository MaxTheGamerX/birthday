import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BirthdayCake from './components/BirthdayCake';
import CelebrationButton from './components/CelebrationButton';
import Confetti from './components/Confetti';
import Fireworks from './components/Fireworks';
import FloatingHearts from './components/FloatingHearts';
import BirthdayMessage from './components/BirthdayMessage';
import MusicPlayer from './components/MusicPlayer';
import FloatingBubbles from './components/FloatingBubbles';
import MicrophoneListener from './components/MicrophoneListener';
import GlowingLights from './components/GlowingLights';
import BirthdayBalloons from './components/BirthdayBalloons';

function App() {
  const [celebrationStarted, setCelebrationStarted] = useState(false);
  const [candlesLit, setCandlesLit] = useState([true, true, true, true, true, true]);
  const [showMessage, setShowMessage] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showFireworks, setShowFireworks] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  const handleCandleBlow = useCallback((index: number) => {
    setCandlesLit((prev) => {
      // Find the next lit candle from right to left
      const nextLitIndex = [...prev].reverse().findIndex((candle, i) => candle);
      if (nextLitIndex === -1) return prev; // All candles are already out
      
      const actualIndex = prev.length - 1 - nextLitIndex; // Convert back to correct index
      const newState = [...prev];
      newState[actualIndex] = false; // Blow out the rightmost lit candle
      
      // Play blow sound effect
      const blowSound = new Audio('/whoosh.mp3');
      blowSound.volume = 0.3;
      blowSound.play().catch(() => {}); // Ignore errors if sound fails
      
      // Check if all candles are out
      if (newState.every((candle) => !candle)) {
        setTimeout(() => {
          setShowMessage(true);
          setShowConfetti(true);
          setShowFireworks(true);
          setShowHearts(true);
        }, 800); // Slightly longer delay for better effect
      }

      return newState;
    });
  }, []);

  const handleBlowAll = useCallback(() => {
    setCandlesLit([false, false, false, false, false]);
    setTimeout(() => {
      setShowMessage(true);
      setShowConfetti(true);
      setShowFireworks(true);
      setShowHearts(true);
    }, 500);
  }, []);

  const startCelebration = () => {
    setCelebrationStarted(true);
  };

  const allCandlesOut = candlesLit.every((candle) => !candle);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 animate-gradient"></div>

      <FloatingBubbles />
      <GlowingLights />
      <MusicPlayer />
      <BirthdayBalloons />
      <Confetti active={showConfetti} />
      <Fireworks active={showFireworks} />
      <FloatingHearts active={showHearts} />

      <div className="relative z-20 min-h-screen flex flex-col items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {!celebrationStarted && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="text-center space-y-8"
            >
              <motion.h1
                className="text-6xl md:text-8xl font-bold text-white drop-shadow-2xl"
                style={{ fontFamily: "'Dancing Script', cursive" }}
                animate={{
                  scale: [1, 1.05, 1],
                  textShadow: [
                    '0 0 30px rgba(255, 255, 255, 0.8)',
                    '0 0 50px rgba(255, 255, 255, 1)',
                    '0 0 30px rgba(255, 255, 255, 0.8)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                It's Your Special Day! 🎂
              </motion.h1>
              <motion.p
                className="text-2xl md:text-3xl text-white/90 drop-shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Get ready for something magical ✨
              </motion.p>
              <CelebrationButton onClick={startCelebration} />
            </motion.div>
          )}

          {celebrationStarted && !allCandlesOut && (
            <motion.div
              key="cake"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center gap-12"
            >
              <motion.h2
                className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg text-center"
                style={{ fontFamily: "'Great Vibes', cursive" }}
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Make a wish and blow out the candles! 🌟
              </motion.h2>

              <BirthdayCake candlesLit={candlesLit} onCandleBlow={handleCandleBlow} />

              <MicrophoneListener onBlow={handleBlowAll} active={celebrationStarted} />
            </motion.div>
          )}

          {allCandlesOut && (
            <motion.div
              key="message"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full"
            >
              <BirthdayMessage show={showMessage} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Great+Vibes&display=swap');

        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 15s ease infinite;
        }
      `}</style>
    </div>
  );
}

export default App;
