"use client";

import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { Howl } from "howler";
import { playlist } from "@/data/playlist";

type MusicPlayerContextType = {
  isPlaying: boolean;
  currentSongIndex: number;
  currentTime: number;
  duration: number;
  isLoading: boolean;
  volume: number;
  isMuted: boolean;
  isRepeat: boolean;
  isShuffle: boolean;
  play: (songIndex?: number) => void;
  pause: () => void;
  togglePlayPause: () => void;
  skipBack: () => void;
  skipForward: () => void;
  seek: (time: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  toggleRepeat: () => void;
  toggleShuffle: () => void;
};

const MusicPlayerContext = createContext<MusicPlayerContextType | null>(null);

const VOLUME_KEY = "music-player-volume";
const MUTED_KEY = "music-player-muted";

export function MusicPlayerProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);
  const [volume, setVolumeState] = useState(() => {
    if (typeof window !== "undefined") {
      const savedVolume = localStorage.getItem(VOLUME_KEY);
      const parsed = savedVolume ? parseFloat(savedVolume) : 1.0;
      return Number.isFinite(parsed) ? Math.min(Math.max(parsed, 0), 1) : 1.0;
    }
    return 1.0;
  });
  const [isMuted, setIsMuted] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const savedMuted = localStorage.getItem(MUTED_KEY);
        return savedMuted ? Boolean(JSON.parse(savedMuted)) : false;
      } catch {
        return false;
      }
    }
    return false;
  });

  const howlRef = useRef<Howl | null>(null);
  const currentIndexRef = useRef(currentSongIndex);
  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);
  const isRepeatRef = useRef(isRepeat);
  const isShuffleRef = useRef(isShuffle);
  const playTrackRef = useRef<(songIndex?: number) => void>(() => {});

  useEffect(() => {
    currentIndexRef.current = currentSongIndex;
  }, [currentSongIndex]);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    isRepeatRef.current = isRepeat;
  }, [isRepeat]);

  useEffect(() => {
    isShuffleRef.current = isShuffle;
  }, [isShuffle]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(VOLUME_KEY, volume.toString());
      localStorage.setItem(MUTED_KEY, JSON.stringify(isMuted));
    }
  }, [volume, isMuted]);

  const play = useCallback((songIndex?: number) => {
    if (playlist.length === 0) return;

    const index =
      songIndex !== undefined
        ? ((songIndex % playlist.length) + playlist.length) % playlist.length
        : currentIndexRef.current;

    if (howlRef.current && songIndex === undefined && !isPlaying) {
      howlRef.current.play();
      return;
    }

    setIsLoading(true);
    setCurrentTime(0);

    if (howlRef.current) {
      howlRef.current.stop();
      howlRef.current.unload();
      howlRef.current = null;
    }

    const sound = new Howl({
      src: [playlist[index].audioUrl],
      html5: true,
      volume: isMutedRef.current ? 0 : volumeRef.current,
      onend: () => {
        if (isRepeatRef.current) {
          playTrackRef.current(index);
          return;
        }
        if (isShuffleRef.current && playlist.length > 1) {
          let randomIndex = index;
          while (randomIndex === index) {
            randomIndex = Math.floor(Math.random() * playlist.length);
          }
          playTrackRef.current(randomIndex);
          return;
        }
        playTrackRef.current((index + 1) % playlist.length);
      },
      onload: () => {
        setDuration(sound.duration() || 0);
        setIsLoading(false);
      },
      onloaderror: () => {
        setIsLoading(false);
        setIsPlaying(false);
      },
      onplayerror: () => {
        setIsLoading(false);
        setIsPlaying(false);
      },
      onplay: () => {
        setDuration(sound.duration() || 0);
        setIsPlaying(true);
        setIsLoading(false);
      },
      onpause: () => setIsPlaying(false),
      onstop: () => setIsPlaying(false),
      onseek: () => {
        const pos = sound.seek();
        if (typeof pos === "number") {
          setCurrentTime(pos);
        }
      },
    });

    howlRef.current = sound;
    setCurrentSongIndex(index);
    sound.play();
  }, [isPlaying]);

  useEffect(() => {
    playTrackRef.current = play;
  }, [play]);

  const pause = useCallback(() => {
    howlRef.current?.pause();
  }, []);

  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const skipBack = useCallback(() => {
    const prevIndex = (currentIndexRef.current - 1 + playlist.length) % playlist.length;
    play(prevIndex);
  }, [play]);

  const skipForward = useCallback(() => {
    if (isShuffleRef.current && playlist.length > 1) {
      let randomIndex = currentIndexRef.current;
      while (randomIndex === currentIndexRef.current) {
        randomIndex = Math.floor(Math.random() * playlist.length);
      }
      play(randomIndex);
      return;
    }
    const nextIndex = (currentIndexRef.current + 1) % playlist.length;
    play(nextIndex);
  }, [play]);

  const seek = useCallback((time: number) => {
    if (howlRef.current) {
      const clamped = Math.max(0, Math.min(time, howlRef.current.duration() || 0));
      howlRef.current.seek(clamped);
      setCurrentTime(clamped);
    }
  }, []);

  const setVolume = useCallback((newVolume: number) => {
    const clampedVolume = Math.min(Math.max(newVolume, 0), 1);
    if (howlRef.current) {
      howlRef.current.volume(clampedVolume);
    }
    setVolumeState(clampedVolume);
    if (clampedVolume > 0) {
      setIsMuted(false);
    }
  }, []);

  const toggleMute = useCallback(() => {
    const newMutedState = !isMutedRef.current;
    if (howlRef.current) {
      howlRef.current.volume(newMutedState ? 0 : volumeRef.current);
    }
    setIsMuted(newMutedState);
  }, []);

  const toggleRepeat = useCallback(() => {
    setIsRepeat((prev) => !prev);
  }, []);

  const toggleShuffle = useCallback(() => {
    setIsShuffle((prev) => !prev);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const pos = howlRef.current?.seek();
      if (typeof pos === "number") {
        setCurrentTime(pos);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      if (howlRef.current) {
        howlRef.current.stop();
        howlRef.current.unload();
        howlRef.current = null;
      }
    };
  }, []);

  return (
    <MusicPlayerContext.Provider
      value={{
        isPlaying,
        currentSongIndex,
        currentTime,
        duration,
        isLoading,
        volume,
        isMuted,
        isRepeat,
        isShuffle,
        play,
        pause,
        togglePlayPause,
        skipBack,
        skipForward,
        seek,
        setVolume,
        toggleMute,
        toggleRepeat,
        toggleShuffle,
      }}
    >
      {children}
    </MusicPlayerContext.Provider>
  );
}

export function useMusicPlayer() {
  const context = useContext(MusicPlayerContext);
  if (!context) {
    throw new Error("useMusicPlayer must be used within a MusicPlayerProvider");
  }
  return context;
}
