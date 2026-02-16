import { motion } from "framer-motion";
import { useState } from "react";
import data from "../data.json";
import { FaPlay, FaPause } from "react-icons/fa";

export default function TrackList({ setCurrentTrack, setIsPlaying }) {
  const { tracks } = data;
  const [playingId, setPlayingId] = useState(null);

  const handleTrackClick = (track) => {
    if (playingId === track.id) {
      setIsPlaying(false);
      setPlayingId(null);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
      setPlayingId(track.id);
    }
  };

  return (
    <div className="track-section">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Stream it your way
      </motion.h2>
      <p className="section-subtitle">Click any track to play</p>

      <div className="tracks-container">
        {tracks.map((track, index) => (
          <motion.div
            key={track.id}
            className="track"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => handleTrackClick(track)}
          >
            <div className="track-info">
              <span className="track-number">0{track.id}</span>
              <div className="track-details">
                <span className="track-title">{track.title}</span>
                <span className="track-artist">{data.artist.name}</span>
              </div>
            </div>
            <div className="track-controls">
              <span className="track-duration">{track.duration}</span>
              <button className="play-track-btn">
                {playingId === track.id ? <FaPause /> : <FaPlay />}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
