import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mic } from 'lucide-react';

interface MicrophoneListenerProps {
  onBlow: () => void;
  active: boolean;
}

export default function MicrophoneListener({ onBlow, active }: MicrophoneListenerProps) {
  const [listening, setListening] = useState(false);
  const [volume, setVolume] = useState(0);

  useEffect(() => {
    if (!active) return;

    let audioContext: AudioContext;
    let analyser: AnalyserNode;
    let microphone: MediaStreamAudioSourceNode;
    let dataArray: Uint8Array;
    let animationId: number;
    let lastHighVolume = 0;

    const startListening = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        audioContext = new AudioContext();
        analyser = audioContext.createAnalyser();
        microphone = audioContext.createMediaStreamSource(stream);

        analyser.fftSize = 256;
        const bufferLength = analyser.frequencyBinCount;
        dataArray = new Uint8Array(bufferLength);

        microphone.connect(analyser);
        setListening(true);

        const checkVolume = () => {
          analyser.getByteFrequencyData(dataArray);
          const average = dataArray.reduce((a, b) => a + b) / bufferLength;
          setVolume(average);

          // More responsive blow detection with cooldown
          const THRESHOLD = 75;   // Increased threshold for more effort
          const MAX_VOLUME = 150; // Volume cap for the visual bar
          const COOLDOWN = 1000;  // Time between blows (1 second)
          
          // Update volume display with a cap
          setVolume(Math.min(average, MAX_VOLUME));
          
          // Only allow blowing after cooldown
          const now = Date.now();
          if (average > THRESHOLD && (!lastHighVolume || now - lastHighVolume > COOLDOWN)) {
            lastHighVolume = now;
            onBlow();
          }

          animationId = requestAnimationFrame(checkVolume);
        };

        checkVolume();
      } catch (error) {
        console.error('Microphone access denied:', error);
      }
    };

    startListening();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      if (microphone) microphone.disconnect();
      if (audioContext) audioContext.close();
    };
  }, [active, onBlow]);

  if (!active) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="text-center"
    >
      <motion.div
        className="inline-flex items-center gap-3 px-6 py-3 bg-white/20 backdrop-blur-md rounded-full border border-white/30"
        animate={{
          boxShadow: listening
            ? [
                '0 0 20px rgba(255, 255, 255, 0.3)',
                `0 0 ${30 + volume}px rgba(236, 72, 153, ${0.3 + volume / 200})`,
                '0 0 20px rgba(255, 255, 255, 0.3)',
              ]
            : '0 0 20px rgba(255, 255, 255, 0.3)',
        }}
        transition={{ duration: 0.5 }}
      >
        <Mic className="w-6 h-6 text-white" />
        <span className="text-white font-medium">
          {listening ? 'Blow to extinguish the candles! 💨' : 'Requesting microphone access...'}
        </span>
      </motion.div>

      {listening && (
        <motion.div
          className="mt-4 mx-auto w-32 h-2 bg-white/20 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-pink-400 to-rose-400 rounded-full"
            style={{ width: `${Math.min(volume * 2, 100)}%` }}
            transition={{ duration: 0.1 }}
          />
        </motion.div>
      )}
    </motion.div>
  );
}
