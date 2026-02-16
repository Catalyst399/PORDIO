import { useState } from "react";
import data from "../data.json";
import { motion } from "framer-motion";
import { FaShareAlt } from "react-icons/fa";
import Sidebar from "../components/sidebar";
import TrackList from "../components/TrackList";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { Cross as Hamburger } from "hamburger-react";
import Logo from "../components/Logo";

export default function Album({ setCurrentTrack, setIsPlaying }) {
  const { album, artist } = data;
  const [menuOpen, setMenuOpen] = useState(false);

  const handleListenNow = () => {
    if (data.tracks.length > 0) {
      setCurrentTrack(data.tracks[0]);
      setIsPlaying(true);
    }
  };

  return (
    <div
      className="album-page"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.9)), url(${album.coverImage})`,
      }}
    >
      <div className="header">
        <Logo />
        <Hamburger
          toggled={menuOpen}
          toggle={setMenuOpen}
          size={28}
          distance="sm"
          color="#fff"
          easing="ease-in"
          rounded
        />
      </div>

      <Sidebar open={menuOpen} />

      <div className="album-content">
        <motion.img
          src={album.coverImage}
          className="album-cover"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        />

        <div className="album-info">
          <div className="album-badge">{album.genre}</div>
          <h1>{album.title}</h1>
          <h3>
            {artist.name} • {album.releaseDate}
          </h3>

          <div className="artist-row">
            <Link to="/artist" className="artist-link">
              <div className="artist-bubble">{artist.name}</div>
              <img
                src={artist.image}
                className="artist-avatar"
                alt={artist.name}
              />
            </Link>
          </div>

          <div className="actions">
            <button className="play-btn" onClick={handleListenNow}>
              <span className="play-icon">▶</span> Listen Now
            </button>
            <button className="share-btn">
              <FaShareAlt className="share-icon" /> Share
            </button>
          </div>
        </div>
      </div>

      <TrackList
        setCurrentTrack={setCurrentTrack}
        setIsPlaying={setIsPlaying}
      />
      <Footer />
    </div>
  );
}
