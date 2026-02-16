import { BrowserRouter, Routes, Route } from "react-router-dom";
import Album from "./pages/Album";
import Artist from "./pages/Artist";
import AudioPlayer from "./components/AudioPlayer";
import { useState } from "react";
import data from "./data.json";
import "./App.css";

export default function App() {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <BrowserRouter>
      <div className="app-container">
        <Routes>
          <Route
            path="/"
            element={
              <Album
                setCurrentTrack={setCurrentTrack}
                setIsPlaying={setIsPlaying}
              />
            }
          />
          <Route path="/artist" element={<Artist />} />
        </Routes>
        <AudioPlayer
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          setCurrentTrack={setCurrentTrack}
          tracks={data.tracks}
        />
      </div>
    </BrowserRouter>
  );
}
