import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Square, Volume2, VolumeX } from 'lucide-react';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function HeroVideoMonitor({
  src = '/media/hero-intro.mp4',
  poster = '/media/hero-poster.jpg',
  className = '',
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = false;
    v.volume = 1;
  }, []);

  const handlePlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    // Always ensure audible volume when the user explicitly presses Play
    if (v.muted && !isMuted) {
      v.muted = false;
    }
    v.volume = 1;
    try {
      await v.play();
      setIsPlaying(true);
    } catch {
      // Fallback if browser policy somehow blocks unmuted play
      v.muted = true;
      setIsMuted(true);
      try {
        await v.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handlePause = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    setIsPlaying(false);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      handlePause();
    } else {
      handlePlay();
    }
  };

  const handleStop = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
    setCurrentTime(0);
    setIsPlaying(false);
  };

  const handleToggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    if (!nextMuted && v.volume === 0) {
      v.volume = 1;
    }
    setIsMuted(nextMuted);
  };

  const handleSeek = (e) => {
    const v = videoRef.current;
    if (!v) return;
    const next = Number(e.target.value);
    v.currentTime = next;
    setCurrentTime(next);
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const isAtStart = !isPlaying && currentTime === 0;

  return (
    <div className={`relative ${className}`}>
      <div className="rounded-[2rem] bg-ink p-3 shadow-soft">
        {/* Video Screen */}
        <div className="relative rounded-2xl overflow-hidden bg-black aspect-video group">
          <video
            ref={videoRef}
            className="w-full h-full object-cover cursor-pointer"
            src={src}
            poster={poster}
            playsInline
            preload="metadata"
            aria-label="Personal introduction video of Lakshmi Pravallika Kattamuri"
            onClick={handleTogglePlay}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime || 0)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => {
              setIsPlaying(false);
              setCurrentTime(0);
              if (videoRef.current) videoRef.current.currentTime = 0;
            }}
          />

          {/* Center Play Overlay when stopped or paused */}
          {!isPlaying && (
            <button
              type="button"
              onClick={handlePlay}
              aria-label={isAtStart ? 'Play introduction video with sound' : 'Resume introduction video'}
              className="absolute inset-0 grid place-items-center bg-black/20 hover:bg-black/30 transition-colors focus-visible:outline-none"
            >
              <span className="flex items-center gap-2.5 px-5 py-3 rounded-full bg-ink/90 hover:bg-accent text-white shadow-lg border border-white/15 transition-all duration-200 group-hover:scale-105">
                <Play size={18} className="fill-current ml-0.5" />
                <span className="text-xs sm:text-sm font-semibold tracking-wide">
                  {isAtStart ? 'Play Intro' : 'Resume'}
                </span>
              </span>
            </button>
          )}
        </div>

        {/* Sleek Monitor Control Bar: Play/Pause, Stop, Seek Bar, Time, Sound */}
        <div className="mt-2.5 px-2 pb-0.5 flex items-center gap-2 sm:gap-2.5 text-white">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video with sound'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent hover:bg-[#d95b0e] text-white text-xs font-semibold transition shrink-0"
          >
            {isPlaying ? (
              <>
                <Pause size={13} className="fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play size={13} className="fill-current" />
                <span>Play</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleStop}
            disabled={isAtStart}
            aria-label="Stop video and reset to start"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:hover:bg-white/10 text-white text-xs font-medium transition shrink-0"
          >
            <Square size={11} className="fill-current" />
            <span>Stop</span>
          </button>

          {/* Progress Scrubber */}
          <div className="flex-1 flex items-center gap-2 min-w-0">
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              aria-label="Seek video timeline"
              style={{
                background: `linear-gradient(to right, #c2500a ${progress}%, rgba(255,255,255,0.2) ${progress}%)`,
              }}
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#c2500a]"
            />
            <span className="hidden sm:inline text-[11px] font-medium tabular-nums text-white/70 shrink-0">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          {/* Sound Toggle */}
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
            title={isMuted ? 'Unmute sound' : 'Mute sound'}
            className={`w-8 h-8 grid place-items-center rounded-full transition shrink-0 ${
              isMuted
                ? 'bg-white/10 text-white/60 hover:bg-white/20'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          </button>
        </div>
      </div>

      {/* Monitor Stand */}
      <div className="mx-auto w-1/3 h-3 bg-ink rounded-b-xl" />
    </div>
  );
}
