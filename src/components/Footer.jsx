import { FaHeart, FaRegCopyright } from "react-icons/fa";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import data from "../data.json";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="footer"
      style={{
        backgroundImage: `url(${data.album.backgroundTile})`,
      }}
    >
      <div className="footer-content">
        <div className="footer-section">
          <div className="footer-logo">
            <Logo />
          </div>
          <p className="footer-tagline">
            Your gateway to soulful music experiences
          </p>
        </div>

        <div className="footer-section">
          <h3>Explore</h3>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/artist">Artist</Link>
            </li>
            <li>
              <a href="#tracks">Tracks</a>
            </li>
            <li>
              <a href="#albums">Albums</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Connect</h3>
          <ul className="footer-links">
            <li>
              <a href="#">Contact</a>
            </li>
            <li>
              <a href="#">Support</a>
            </li>
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Terms of Service</a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Stay Updated</h3>
          <p className="newsletter-text">Subscribe to our newsletter</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email" />
            <button type="submit">→</button>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="copyright">
          <FaRegCopyright /> {currentYear} Audio. All rights reserved.
        </div>
        <div className="made-with">Made by Catalyst</div>
      </div>
    </footer>
  );
}
