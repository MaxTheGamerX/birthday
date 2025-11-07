import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Loader2 } from 'lucide-react';
import setupAudio from '../utils/audio';
import WelcomeOverlay from './WelcomeOverlay';

export default function MusicPlayer(): JSX.Element {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [volume, setVolume] = useState(0.7);
  const [showWelcome, setShowWelcome] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const audioController = useMemo(() => setupAudio(), []);

  // Handle volume changes
  useEffect(() => {
    audioController.setVolume(isMuted ? 0 : volume);
  }, [volume, isMuted, audioController]);

  // Cleanup on unmount
  useEffect(() => {
    return () => audioController.cleanup();
  }, [audioController]);

  const handleStart = async () => {
    try {
      setIsLoading(true);
      setError(null);
      await audioController.play();
      setIsPlaying(true);
      setShowWelcome(false);
    } catch (err) {
      console.error('Playback failed:', err);
      setError('Could not play audio. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePlay = async () => {
    if (isPlaying) {
      audioController.pause();
      setIsPlaying(false);
    } else {
      try {
        setIsLoading(true);
        setError(null);
        await audioController.play();
        setIsPlaying(true);
      } catch (err) {
        console.error('Playback failed:', err);
        setError('Could not play audio. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = parseFloat(e.target.value);
    setVolume(v);
    if (v > 0) {
      setIsMuted(false);
    }
  };

  return (
    <>
      <WelcomeOverlay show={showWelcome} onStart={handleStart} />
      
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-red-500/90 text-white px-4 py-2 rounded-full backdrop-blur-sm"
        >
          {error}
        </motion.div>
      )}
      
      <AnimatePresence>
        {!showWelcome && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ 
              type: "spring",
              stiffness: 400,
              damping: 25,
              delay: 0.5 
            }}
            className="fixed top-6 right-6 z-40 flex items-center gap-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="bg-white/10 backdrop-blur-md rounded-full px-3 py-2 flex items-center gap-3"
            >
              <button
                onClick={toggleMute}
                className="text-white hover:text-pink-300 transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>
              <input
                aria-label="volume"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-24 accent-pink-500"
              />
            </motion.div>

            <motion.button
              onClick={togglePlay}
              disabled={isLoading}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full 
                hover:bg-white/20 transition-colors border border-white/10 disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 text-white animate-spin" />
              ) : isPlaying ? (
                <Pause className="w-5 h-5 text-white" />
              ) : (
                <Play className="w-5 h-5 text-white" />
              )}
              <span className="text-white text-sm font-medium">
                {isLoading ? 'Loading...' : isPlaying ? 'Pause' : 'Play'}
              </span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}