import { useAudioPlayer } from "expo-audio";
import { createContext, useContext, useEffect, useState } from "react";

interface AudioContextType {
  activeUrl: string | null;
  toggleSong: (url: string) => void;
  player: ReturnType<typeof useAudioPlayer>;
}

const AudioContext = createContext<AudioContextType | null>(null);

export const AudioProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeUrl, setActiveUrl] = useState<string | null>(null);
  const player = useAudioPlayer(activeUrl || undefined);

  useEffect(() => {
    if (activeUrl) {
      player.play();
    } else {
      player.pause();
    }
  }, [activeUrl]);

  const toggleSong = (url: string) => {
    setActiveUrl((prev) => (prev === url ? null : url));
  };

  return (
    <AudioContext.Provider value={{ activeUrl, toggleSong, player }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used inside AudioProvider");
  return ctx;
};
