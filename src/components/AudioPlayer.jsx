import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlay,
  FaPause,
  FaStepForward,
  FaStepBackward,
  FaVolumeUp,
  FaVolumeMute,
} from "react-icons/fa";

export default function AudioPlayer({
  currentTrack,
  isPlaying,
  setIsPlaying,
  setCurrentTrack,
  tracks = [],
}) {
  const audioRef = useRef(null);
  const playerRef = useRef(null);
  const [volume, setVolume] = useState(0.7);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [position, setPosition] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // Check screen size on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Initialize player position (desktop only) and handle window resize
  useEffect(() => {
    const updatePosition = () => {
      if (!isMobile && playerRef.current) {
        const playerWidth = playerRef.current.offsetWidth;
        const playerHeight = playerRef.current.offsetHeight;
        setPosition({
          x: (window.innerWidth - playerWidth) / 2,
          y: window.innerHeight - playerHeight - 40,
        });
      }
    };
    updatePosition();
    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, [isMobile]);

  // Audio playback control
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress((current / total) * 100);
      setDuration(total);
    }
  };

  const handleSeek = (e) => {
    const seekTime = (e.nativeEvent.offsetX / e.target.clientWidth) * duration;
    if (audioRef.current) {
      audioRef.current.currentTime = seekTime;
    }
  };

  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume === 0) setIsMuted(true);
    else setIsMuted(false);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
  };

  const handleNextTrack = () => {
    if (!currentTrack || tracks.length === 0) return;
    const currentIndex = tracks.findIndex(
      (track) => track.id === currentTrack.id,
    );
    const nextIndex = (currentIndex + 1) % tracks.length;
    setCurrentTrack(tracks[nextIndex]);
    setIsPlaying(true);
  };

  const handlePreviousTrack = () => {
    if (!currentTrack || tracks.length === 0) return;
    const currentIndex = tracks.findIndex(
      (track) => track.id === currentTrack.id,
    );
    const previousIndex = (currentIndex - 1 + tracks.length) % tracks.length;
    setCurrentTrack(tracks[previousIndex]);
    setIsPlaying(true);
  };

  // Drag handler – only active on desktop
  const handleDrag = (event, info) => {
    if (isMobile || !playerRef.current) return;

    const playerWidth = playerRef.current.offsetWidth;
    const playerHeight = playerRef.current.offsetHeight;

    const initX = (window.innerWidth - playerWidth) / 2;
    const initY = window.innerHeight - playerHeight - 40;

    const baseX = position ? position.x : initX;
    const baseY = position ? position.y : initY;

    let newX = baseX + info.delta.x;
    let newY = baseY + info.delta.y;

    // Constrain to viewport
    newX = Math.max(0, Math.min(newX, window.innerWidth - playerWidth));
    newY = Math.max(0, Math.min(newY, window.innerHeight - playerHeight));

    setPosition({ x: newX, y: newY });
  };

  if (!currentTrack) return null;

  return (
    <AnimatePresence>
      <motion.div
        ref={playerRef}
        className="audio-player"
        drag={!isMobile} // Disable drag on mobile
        dragMomentum={false}
        dragElastic={0}
        onDrag={handleDrag}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        style={
          isMobile
            ? {
                position: "fixed",
                bottom: 0,
                left: 0,
                right: 0,
                margin: "0 auto",
                width: "calc(100% - 20px)",
                maxWidth: "600px",
                zIndex: 9999,
                transform: "translateX(0)", // override any existing transform
              }
            : position
              ? {
                  position: "fixed",
                  left: position.x,
                  top: position.y,
                  zIndex: 9999,
                }
              : {
                  position: "fixed",
                  left: "50%",
                  bottom: 40,
                  transform: "translateX(-50%)",
                  zIndex: 9999,
                }
        }
      >
        <audio
          ref={audioRef}
          src={currentTrack.file}
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => setIsPlaying(false)}
          onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
        />

        <div className="player-content">
          {/* Drag Handle - optionally hide on mobile */}
          {!isMobile && (
            <div className="drag-handle">
              <div className="drag-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}

          <div className="track-info-mini">
            <div className="now-playing">NOW PLAYING</div>
            <div className="track-title-mini">{currentTrack.title}</div>
            <div className="track-artist-mini">Moses</div>
          </div>

          <div className="player-controls">
            <button className="control-btn" onClick={handlePreviousTrack}>
              <FaStepBackward />
            </button>
            <button
              className="play-pause-btn"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <FaPause /> : <FaPlay />}
            </button>
            <button className="control-btn" onClick={handleNextTrack}>
              <FaStepForward />
            </button>
          </div>

          <div className="progress-section">
            <span className="time-current">
              {formatTime(audioRef.current?.currentTime || 0)}
            </span>
            <div className="progress-bar" onClick={handleSeek}>
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="time-total">{formatTime(duration)}</span>
          </div>

          <div className="volume-control">
            <button className="volume-btn" onClick={toggleMute}>
              {isMuted || volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className="volume-slider"
            />
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
