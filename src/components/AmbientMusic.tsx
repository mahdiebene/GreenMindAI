import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX } from "lucide-react";

export const AmbientMusic = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Soft nature ambient sound (gentle birds/forest)
  const ambientSoundUrl = "https://cdn.pixabay.com/audio/2022/03/10/audio_4dedf5bf94.mp3";

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.03; // Very low, almost inaudible
      audioRef.current.loop = true;
    }
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          // Handle autoplay restrictions silently
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={ambientSoundUrl} preload="auto" />
      <button
        onClick={toggleMusic}
        className={`fixed bottom-4 right-4 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
          isPlaying
            ? "bg-primary/10 text-primary border border-primary/30"
            : "bg-card/80 backdrop-blur-sm text-muted-foreground border border-border hover:border-primary/30 hover:text-primary"
        }`}
        aria-label={isPlaying ? "Mute ambient sound" : "Play ambient sound"}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4" />
            <span className="hidden sm:inline">Sound On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4" />
            <span className="hidden sm:inline">Sound Off</span>
          </>
        )}
      </button>
    </>
  );
};
