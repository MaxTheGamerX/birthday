import { motion } from 'framer-motion';

interface CelebrationButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

export default function CelebrationButton({ onClick, disabled }: CelebrationButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className="px-12 py-4 bg-gradient-to-r from-pink-400 via-rose-400 to-red-400 text-white text-xl font-semibold rounded-full shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
      whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(244, 114, 182, 0.8)" }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      🎉 Start Celebration 🎉
    </motion.button>
  );
}
