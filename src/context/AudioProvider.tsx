import { useAudioPlayer } from "expo-audio";
import { createContext, useContext, useEffect, useState } from "react";

interface AudioContextType {
  activeUrl: string | null;
  toggleSong: (url: string) => void;
  isPlaying: boolean;
  player: ReturnType<typeof useAudioPlayer>;
  play: () => void;
  pause: () => void;
}

const AudioContext = createContext<AudioContextType | null>(null);

export const AudioProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeUrl, setActiveUrl] = useState<string | null>(null);
  const player = useAudioPlayer(activeUrl || undefined);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (activeUrl) {
      player.play();
      setIsPlaying(true);
    } else {
      player.pause();
      setIsPlaying(false);
    }
  }, [activeUrl]);

  const toggleSong = (url: string) => {
    setActiveUrl((prev) => (prev === url ? null : url));
  };

  const play = () => {
    if (activeUrl) {
      player.play();
      setIsPlaying(true);
    }
  };

  const pause = () => {
    if (activeUrl) {
      player.pause();
      setIsPlaying(false);
    }
  };

  return (
    <AudioContext.Provider
      value={{ activeUrl, toggleSong, isPlaying, player, play, pause }}
    >
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used inside AudioProvider");
  return ctx;
};
