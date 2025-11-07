import { motion } from 'framer-motion';

interface BirthdayMessageProps {
  show: boolean;
}

export default function BirthdayMessage({ show }: BirthdayMessageProps) {
  if (!show) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
      className="text-center max-w-2xl mx-auto px-4"
    >
      <motion.h1
        className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-400 via-rose-400 to-red-400 bg-clip-text text-transparent"
        style={{ fontFamily: "'Dancing Script', cursive" }}
        animate={{
          textShadow: [
            '0 0 20px rgba(244, 114, 182, 0.5)',
            '0 0 40px rgba(244, 114, 182, 0.8)',
            '0 0 20px rgba(244, 114, 182, 0.5)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Happy Birthday, My Love 💖
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="space-y-4"
      >
        <p
          className="text-2xl md:text-3xl text-white drop-shadow-lg"
          style={{ fontFamily: "'Great Vibes', cursive" }}
        >
          Today is a celebration of you
        </p>
        <p className="text-lg md:text-xl text-pink-100 leading-relaxed">
          Every moment with you is a treasure. You light up my world with your smile,
          your laughter, and your beautiful soul. Here's to another year of love,
          adventures, and countless memories together.
        </p>
        <p className="text-xl md:text-2xl text-rose-200 font-semibold mt-6">
          You make every day feel like magic ✨
        </p>
        <p className="text-lg text-pink-100 mt-4">
          I love you more than words can express 💕
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.5, duration: 0.8, type: 'spring' }}
        className="mt-8 text-6xl"
      >
        🎂🎉🎈
      </motion.div>
    </motion.div>
  );
}
