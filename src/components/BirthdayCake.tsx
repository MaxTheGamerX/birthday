import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Candle from './Candle';

interface BirthdayCakeProps {
  candlesLit: boolean[];
  onCandleBlow: (index: number) => void;
}

export default function BirthdayCake({ candlesLit, onCandleBlow }: BirthdayCakeProps) {
  const [showCake, setShowCake] = useState(false);

  useEffect(() => {
    setShowCake(true);
  }, []);

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={showCake ? { scale: 1, opacity: 1 } : {}}
      transition={{ duration: 1, type: "spring", bounce: 0.5 }}
      className="relative flex flex-col items-center"
    >
      <div className="flex gap-4 mb-4">
        {candlesLit.map((lit, index) => (
          <Candle key={index} lit={lit} onBlow={() => onCandleBlow(0)} />
        ))}
      </div>

      <div className="relative">
        {/* Top layer of the cake */}
        <motion.div
          className="w-64 h-48 bg-gradient-to-b from-pink-300 via-pink-200 to-pink-100 rounded-t-full border-4 border-pink-400 shadow-2xl relative overflow-hidden"
          animate={{
            boxShadow: candlesLit.some(c => c)
              ? ["0 0 40px rgba(244, 114, 182, 0.6)", "0 0 60px rgba(244, 114, 182, 0.8)", "0 0 40px rgba(244, 114, 182, 0.6)"]
              : "0 0 20px rgba(244, 114, 182, 0.3)"
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          {/* Texture overlay */}
          <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IndoaXRlIi8+PC9zdmc+')]" />
          
          {/* Frosting swirls with animation */}
          <motion.div
            className="absolute top-4 left-8 w-12 h-12 bg-rose-400 rounded-full opacity-40 shadow-inner"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-12 right-12 w-8 h-8 bg-red-300 rounded-full opacity-50 shadow-inner"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
          />
          <motion.div
            className="absolute bottom-16 left-10 w-10 h-10 bg-pink-200 rounded-full opacity-60 shadow-inner"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
          />
          <motion.div
            className="absolute top-8 right-24 w-9 h-9 bg-pink-300 rounded-full opacity-45 shadow-inner"
            animate={{ scale: [1, 1.07, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.9 }}
          />
          
          {/* Cream highlights */}
          <div className="absolute -top-2 inset-x-0 h-8 bg-gradient-to-b from-white/40 to-transparent" />
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-white opacity-30 rounded-full blur-sm" />
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-48 h-2 bg-gradient-to-r from-transparent via-white to-transparent opacity-40" />

          {/* Frosting patterns */}
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="blur">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1" />
              </filter>
            </defs>
            <path
              d="M 20,60 Q 40,50 60,60 T 100,60 T 140,60 T 180,60 T 220,60 T 260,60"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="4"
              filter="url(#blur)"
              fill="none"
            />
            <path
              d="M 20,90 Q 40,80 60,90 T 100,90 T 140,90 T 180,90 T 220,90 T 260,90"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="4"
              filter="url(#blur)"
              fill="none"
            />
          </svg>
        </motion.div>

        {/* Middle layer with animated sprinkles */}
        <motion.div 
          className="w-72 h-12 bg-gradient-to-b from-pink-100 to-pink-200 border-4 border-pink-400 shadow-xl relative overflow-hidden"
          animate={{ rotate: [0, 0.5, 0, -0.5, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          {/* Sprinkles with animations */}
          <div className="absolute inset-0">
            <motion.div
              className="absolute top-2 left-1/4 w-4 h-1 bg-red-400 rounded-full transform rotate-45"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.div
              className="absolute top-4 left-1/3 w-4 h-1 bg-yellow-400 rounded-full transform -rotate-45"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
            />
            <motion.div
              className="absolute top-6 left-1/2 w-4 h-1 bg-blue-400 rounded-full transform rotate-45"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
            />
            <motion.div
              className="absolute top-3 right-1/4 w-4 h-1 bg-green-400 rounded-full transform -rotate-45"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.9 }}
            />
            <motion.div
              className="absolute top-5 right-1/3 w-4 h-1 bg-purple-400 rounded-full transform rotate-45"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 1.2 }}
            />
          </div>
          {/* Cream dots */}
          <motion.div 
            className="absolute top-2 left-6 w-3 h-3 bg-white/60 rounded-full shadow-inner"
            animate={{ opacity: [0.6, 0.8, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div 
            className="absolute top-4 left-1/2 w-3 h-3 bg-white/60 rounded-full shadow-inner"
            animate={{ opacity: [0.6, 0.8, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.div 
            className="absolute top-2 right-6 w-3 h-3 bg-white/60 rounded-full shadow-inner"
            animate={{ opacity: [0.6, 0.8, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
        </motion.div>

        {/* Bottom layer with subtle animations */}
        <motion.div 
          className="w-80 h-16 bg-gradient-to-b from-pink-200 to-pink-300 rounded-b-3xl border-4 border-t-0 border-pink-400 shadow-2xl relative overflow-hidden"
          animate={{ rotate: [0, 0.3, 0, -0.3, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
        >
          <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-white/20 to-transparent" />
          <motion.div 
            className="absolute inset-x-8 bottom-2 h-2 bg-gradient-to-r from-transparent via-pink-400/30 to-transparent"
            animate={{ opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div 
            className="absolute left-4 top-2 w-2 h-2 bg-pink-100/50 rounded-full"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div 
            className="absolute right-4 top-2 w-2 h-2 bg-pink-100/50 rounded-full"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.div 
            className="absolute left-1/3 bottom-2 w-2 h-2 bg-pink-100/50 rounded-full"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
          <motion.div 
            className="absolute right-1/3 bottom-2 w-2 h-2 bg-pink-100/50 rounded-full"
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
