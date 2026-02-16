import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaSpotify,
  FaYoutube,
} from "react-icons/fa";

export default function Sidebar({ open }) {
  const socialIcons = [
    { icon: <FaFacebookF />, color: "#fff", link: "#" },
    {
      icon: <FaInstagram />,
      color: "#fff",
      link: "https://www.instagram.com/miraclesofmoses?igsh=YjEya2xtZTBzZWFx",
    },
    {
      icon: <FaTiktok />,
      color: "#fff",
      link: "https://www.tiktok.com/@miraclesofmoses?lang=en-GB&is_from_webapp=1&sender_device=mobile&sender_web_id=7607463781686691344",
    },
    {
      icon: <FaSpotify />,
      color: "#fff",
      link: "https://open.spotify.com/album/3PNaMwmxD3THY8oyc2Iukh?si=xH5InXE3RY6a5ngv4wtmgQ",
    },
    { icon: <FaYoutube />, color: "#fff", link: "#" },
  ];

  return (
    <motion.div
      className="sidebar"
      initial={{ x: 80, opacity: 0 }}
      animate={{ x: open ? 0 : 80, opacity: open ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      {socialIcons.map((item, index) => (
        <motion.a
          key={index}
          href={item.link}
          className="social-icon"
          style={{ color: item.color }}
          whileHover={{ scale: 1.2, y: -5 }}
          whileTap={{ scale: 0.9 }}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.icon}
        </motion.a>
      ))}
    </motion.div>
  );
}
