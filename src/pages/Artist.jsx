import { useState } from "react";
import data from "../data.json";
import { motion } from "framer-motion";
import { Cross as Hamburger } from "hamburger-react";
import Logo from "../components/Logo";
import Sidebar from "../components/sidebar";
import Footer from "../components/Footer";

// Import video files
import v1 from "../assets/v1.mp4";
import v2 from "../assets/v2.mp4";
import v3 from "../assets/v3.mp4";

export default function Artist() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { artist, album } = data;

  // Animation variants for sections
  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="artist-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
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

      <div className="artist-content">
        <motion.img
          src={artist.image}
          className="artist-big"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          alt={artist.name}
        />
        <motion.div
          className="artist-info"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h1>{artist.name}</h1>
          <div className="artist-stats">
            <span className="stat">
              <strong>Album:</strong> {album.title}
            </span>
            <span className="stat">
              <strong>Genre:</strong> {album.genre}
            </span>
          </div>
          <p className="biography">{artist.biography}</p>
        </motion.div>
      </div>

      {/* Video Sections */}
      <div className="videos-section">
        <h2 className="videos-title">Featured Videos</h2>

        {/* Video 1 - Video then Text */}
        <motion.div
          className="video-row video-left"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.1 }}
        >
          <div className="video-container">
            <video src={v1} controls className="video-player" />
          </div>
          <div className="video-text internships-style">
            <h3>BEHIND THE SCENES</h3>
            <p>
              Exclusive look into the making of "Phoenix Rising". Watch Moses in
              the studio, crafting the unique sound that defines the album.
            </p>
          </div>
        </motion.div>

        {/* Video 2 - Text then Video */}
        <motion.div
          className="video-row video-right"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2 }}
        >
          <div className="video-text internships-style">
            <h3>ACOUSTIC SESSION</h3>
            <p>
              An intimate acoustic performance of "Incantations", stripped down
              to raw vocals and guitar. A must-watch for true fans.
            </p>
          </div>
          <div className="video-container">
            <video src={v2} controls className="video-player" />
          </div>
        </motion.div>

        {/* Video 3 - Video then Text */}
        <motion.div
          className="video-row video-left"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.3 }}
        >
          <div className="video-container">
            <video src={v3} controls className="video-player" />
          </div>
          <div className="video-text internships-style">
            <h3>INTERVIEW</h3>
            <p>
              Moses sits down to discuss his musical journey, inspirations, and
              the spiritual themes behind "Phoenix Rising".
            </p>
          </div>
        </motion.div>
      </div>

      <Footer />
    </motion.div>
  );
}
