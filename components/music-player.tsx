import { useState, useEffect } from 'react';
import Image from 'next/image';
import { CirclePlay, Pause, SkipBack, SkipForward, ChevronDown, Loader2, Volume2, VolumeX, Repeat, Shuffle } from 'lucide-react';
import { Button } from '@/components/components/ui/button';
import { Separator } from '@/components/components/ui/separator';
import { Slider } from '@/components/components/ui/slider';
import { useMusicPlayer } from './MusicPlayerContext';
import { playlist } from '@/data/playlist';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/components/lib/utils';

const progressVariants = {
  initial: { scaleX: 0 },
  animate: { scaleX: 1 },
};

const playlistItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.3,
    },
  }),
};

export default function MusicPlayer({ compact = false }: { compact?: boolean } = {}) {
  const {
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
    togglePlayPause,
    skipBack,
    skipForward,
    seek,
    setVolume,
    toggleMute,
    toggleRepeat,
    toggleShuffle,
  } = useMusicPlayer();

  const [showPlaylist, setShowPlaylist] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);

    return () => {
      window.removeEventListener('resize', checkIsDesktop);
    };
  }, []);

  const isCompact = compact || !isDesktop;
  const currentSong = playlist[currentSongIndex] || playlist[0];
  const progressPercent = duration > 0 ? Math.min(100, Math.max(0, (currentTime / duration) * 100)) : 0;

  const formatTime = (time: number) => {
    if (!Number.isFinite(time) || time < 0) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (duration <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const percent = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    seek(percent * duration);
  };

  const handleProgressDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      handleProgressClick(e);
    }
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0]);
  };

  if (!currentSong) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-ash bg-parchment shadow-sm backdrop-blur-sm",
        !isCompact ? "p-6" : "p-2"
      )}
    >
      <div className="relative z-10">
        {!isCompact ? (
          // Desktop Layout
          <div className="flex gap-6">
            {/* Left Section - Album Art */}
            <motion.div
              className="relative aspect-square w-64 shrink-0 overflow-hidden rounded-lg shadow-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Image
                src={currentSong.thumbnail || '/avatar-us.png'}
                alt={currentSong.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
            </motion.div>

            {/* Right Section - Controls & Playlist */}
            <div className="flex flex-1 flex-col">
              {/* Song Info */}
              <div className="mb-6">
                <h2 className="text-2xl font-serif font-normal text-off-black">
                  {currentSong.title}
                </h2>
                <p className="text-lg text-graphite">
                  {currentSong.artist}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div
                  className="group relative h-1.5 w-full cursor-pointer rounded-full bg-ash"
                  onClick={handleProgressClick}
                  onMouseMove={handleProgressDrag}
                  onMouseDown={() => setIsDragging(true)}
                  onMouseUp={() => setIsDragging(false)}
                  onMouseLeave={() => setIsDragging(false)}
                >
                  <motion.div
                    className="absolute h-full rounded-full bg-lake-blue"
                    style={{ width: `${progressPercent}%` }}
                    variants={progressVariants}
                    initial="initial"
                    animate="animate"
                    transition={{ duration: 0.3 }}
                  />
                  <div
                    className="absolute -top-2 h-5 w-5 -translate-x-1/2 opacity-0 transition-opacity group-hover:opacity-100"
                    style={{ left: `${progressPercent}%` }}
                  >
                    <div className="h-full w-full rounded-full border-2 border-parchment bg-lake-blue shadow-lg" />
                  </div>
                </div>
                <div className="mt-1 flex justify-between text-xs text-smoke">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <motion.button
                    type="button"
                    aria-label="Toggle shuffle"
                    aria-pressed={isShuffle}
                    className={cn(
                      "text-graphite hover:text-off-black",
                      isShuffle && "text-lake-blue"
                    )}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleShuffle}
                  >
                    <Shuffle className="h-5 w-5" />
                  </motion.button>

                  <motion.button
                    type="button"
                    aria-label="Previous track"
                    className="text-graphite hover:text-off-black"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={skipBack}
                  >
                    <SkipBack className="h-5 w-5" />
                  </motion.button>

                  <motion.button
                    type="button"
                    aria-label={isLoading ? "Loading track" : isPlaying ? "Pause" : "Play"}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-lake-blue text-white shadow-md hover:bg-lake-blue/90"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={togglePlayPause}
                  >
                    {isLoading ? (
                      <Loader2 className="h-6 w-6 animate-spin" />
                    ) : isPlaying ? (
                      <Pause className="h-6 w-6" />
                    ) : (
                      <CirclePlay className="h-6 w-6" />
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    aria-label="Next track"
                    className="text-graphite hover:text-off-black"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={skipForward}
                  >
                    <SkipForward className="h-5 w-5" />
                  </motion.button>

                  <motion.button
                    type="button"
                    aria-label="Toggle repeat"
                    aria-pressed={isRepeat}
                    className={cn(
                      "text-graphite hover:text-off-black",
                      isRepeat && "text-lake-blue"
                    )}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleRepeat}
                  >
                    <Repeat className="h-5 w-5" />
                  </motion.button>
                </div>

                <div className="flex items-center gap-3">
                  <motion.button
                    type="button"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                    className="text-graphite hover:text-off-black"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleMute}
                  >
                    {isMuted ? (
                      <VolumeX className="h-5 w-5" />
                    ) : (
                      <Volume2 className="h-5 w-5" />
                    )}
                  </motion.button>
                  <div className="w-32">
                    <Slider
                      value={[isMuted ? 0 : volume]}
                      min={0}
                      max={1}
                      step={0.01}
                      onValueChange={handleVolumeChange}
                      className="cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Playlist */}
              <div className="flex-1 overflow-hidden rounded-2xl border border-ash bg-parchment/50 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-serif font-normal text-off-black">Playlist</h3>
                  <span className="text-xs text-smoke">
                    {currentSongIndex + 1} / {playlist.length}
                  </span>
                </div>
                <div className="max-h-[280px] space-y-0.5 overflow-y-auto">
                  {playlist.map((song, index) => (
                    <motion.button
                      type="button"
                      key={song.id}
                      variants={playlistItemVariants}
                      initial="hidden"
                      animate="visible"
                      custom={index}
                      onClick={() => play(index)}
                      className={cn(
                        "group relative w-full overflow-hidden rounded-lg p-2 transition-all hover:bg-periwinkle-mist/30",
                        currentSongIndex === index && "bg-periwinkle-mist/30"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <motion.div
                          className="relative h-10 w-10 overflow-hidden rounded-md"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Image
                            src={song.thumbnail || '/avatar-us.png'}
                            alt={song.title}
                            fill
                            className="object-cover"
                          />
                          {currentSongIndex === index && isPlaying && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                              <div className="h-3 w-3 animate-pulse rounded-full bg-white" />
                            </div>
                          )}
                        </motion.div>

                        <div className="flex-1 text-left min-w-0">
                          <p className={cn(
                            "font-medium truncate",
                            currentSongIndex === index
                              ? "text-lake-blue"
                              : "text-off-black"
                          )}>
                            {song.title}
                          </p>
                          <p className="text-xs text-smoke truncate">
                            {song.artist}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Mobile Layout
          <div className="flex items-center gap-2">
            {/* Album Art */}
            <motion.div
              className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md shadow-sm"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Image
                src={currentSong.thumbnail || '/avatar-us.png'}
                alt={currentSong.title}
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Song Info & Controls */}
            <div className="flex flex-1 flex-col min-w-0">
              <div className="flex items-center justify-between gap-1">
                <div className="min-w-0 flex-1">
                  <h2 className="text-xs font-medium text-off-black truncate">
                    {currentSong.title}
                  </h2>
                  <p className="text-[10px] text-smoke truncate">
                    {currentSong.artist}
                  </p>
                </div>
                <span className="text-[10px] text-smoke ml-1 shrink-0">
                  {formatTime(currentTime)}
                </span>
              </div>

              {/* Progress Bar */}
              <div
                className="group relative h-1 w-full cursor-pointer rounded-full bg-ash my-1"
                onClick={handleProgressClick}
                onMouseMove={handleProgressDrag}
                onMouseDown={() => setIsDragging(true)}
                onMouseUp={() => setIsDragging(false)}
                onMouseLeave={() => setIsDragging(false)}
              >
                <motion.div
                  className="absolute h-full rounded-full bg-lake-blue"
                  style={{ width: `${progressPercent}%` }}
                  variants={progressVariants}
                  initial="initial"
                  animate="animate"
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center gap-1">
                  <motion.button
                    type="button"
                    aria-label="Previous track"
                    className="text-graphite hover:text-off-black p-1"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={skipBack}
                  >
                    <SkipBack className="h-3 w-3" />
                  </motion.button>

                  <motion.button
                    type="button"
                    aria-label={isLoading ? "Loading track" : isPlaying ? "Pause" : "Play"}
                    className="flex h-6 w-6 items-center justify-center rounded-full bg-lake-blue text-white shadow-sm hover:bg-lake-blue/90"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={togglePlayPause}
                  >
                    {isLoading ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : isPlaying ? (
                      <Pause className="h-3 w-3" />
                    ) : (
                      <CirclePlay className="h-3 w-3" />
                    )}
                  </motion.button>

                  <motion.button
                    type="button"
                    aria-label="Next track"
                    className="text-graphite hover:text-off-black p-1"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={skipForward}
                  >
                    <SkipForward className="h-3 w-3" />
                  </motion.button>

                  <motion.button
                    type="button"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                    className="text-graphite hover:text-off-black p-1"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleMute}
                  >
                    {isMuted ? (
                      <VolumeX className="h-3 w-3" />
                    ) : (
                      <Volume2 className="h-3 w-3" />
                    )}
                  </motion.button>
                </div>

                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-6 rounded-pill px-2 text-[10px] font-medium text-smoke hover:bg-periwinkle-mist/30"
                  onClick={() => setShowPlaylist(!showPlaylist)}
                >
                  Playlist
                  <ChevronDown className={cn("ml-1 h-2.5 w-2.5 transition-transform", showPlaylist && "rotate-180")} />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Playlist */}
        {isCompact && (
          <AnimatePresence>
            {showPlaylist && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-2"
              >
                <Separator className="mb-2 border-ash" />
                <div className="space-y-0.5 max-h-36 overflow-y-auto">
                  {playlist.map((song, index) => (
                    <motion.button
                      type="button"
                      key={song.id}
                      variants={playlistItemVariants}
                      initial="hidden"
                      animate="visible"
                      custom={index}
                      onClick={() => play(index)}
                      className={cn(
                        "group relative w-full overflow-hidden rounded-md p-1.5 transition-all hover:bg-periwinkle-mist/30",
                        currentSongIndex === index && "bg-periwinkle-mist/30"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <motion.div
                          className="relative h-6 w-6 overflow-hidden rounded"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Image
                            src={song.thumbnail || '/avatar-us.png'}
                            alt={song.title}
                            fill
                            className="object-cover"
                          />
                          {currentSongIndex === index && isPlaying && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                              <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
                            </div>
                          )}
                        </motion.div>

                        <div className="flex-1 text-left min-w-0">
                          <p className={cn(
                            "text-xs font-medium truncate",
                            currentSongIndex === index
                              ? "text-lake-blue"
                              : "text-off-black"
                          )}>
                            {song.title}
                          </p>
                          <p className="text-[10px] text-smoke truncate">
                            {song.artist}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {/* Background gradient effect */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-coral/5 via-sky-blue/5 to-mint/5 blur-xl dark:from-coral/10 dark:via-sky-blue/10 dark:to-mint/10" />
    </motion.div>
  );
}
