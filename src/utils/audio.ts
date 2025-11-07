// Create a single audio instance that we'll reuse
const audio = new Audio('/birthday-song.wav');

// Configure audio settings
audio.preload = 'auto';  // Preload the audio
audio.loop = true;       // Loop the audio
audio.volume = 0.7;      // Initial volume

// Add error handling for loading
audio.onerror = (e) => {
  console.error('Audio loading error:', e);
};

// Pre-load the audio file
audio.load();

export default function setupAudio() {
  return {
    play: () => {
      // Reset the audio position if it ended
      if (audio.ended) {
        audio.currentTime = 0;
      }
      
      // Return the play promise
      return audio.play().catch(error => {
        console.error('Play failed:', {
          error,
          readyState: audio.readyState,
          networkState: audio.networkState,
          src: audio.src
        });
        throw new Error('Could not play audio - ' + (error.message || 'try clicking again'));
      });
    },
    pause: () => {
      audio.pause();
    },
    setVolume: (value: number) => {
      audio.volume = value;
    },
    cleanup: () => {
      audio.pause();
      audio.currentTime = 0;
    }
  };
}