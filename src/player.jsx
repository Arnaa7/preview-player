import { useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";

function Player() {
  const [query, setQuery] = useState("");
  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(false);

  const searchSongs = async () => {
    if (!query.trim()) return;

    try {
      const res = await fetch(
        `https://cors-anywhere.herokuapp.com/https://api.deezer.com/search?q=${query}`
      );
      const data = await res.json();
      setSongs(data.data);
      setCurrentIndex(0);
    } catch (err) {
      console.error("Error fetching songs:", err);
    }
  };

  const nextSong = () => {
    if (songs.length === 0) return;
    setFade(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % songs.length);
      setFade(false);
    }, 300);
  };

  const prevSong = () => {
    if (songs.length === 0) return;
    setFade(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + songs.length) % songs.length);
      setFade(false);
    }, 300);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #121212, #181818)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Poppins, sans-serif",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "40px", color: "#1db954", marginBottom: "20px" }}>
        🎧 Preview Player
      </h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search for songs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "none",
            width: "250px",
            outline: "none",
          }}
        />
        <button
          onClick={searchSongs}
          style={{
            backgroundColor: "#1db954",
            border: "none",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </div>

      {songs.length > 0 ? (
        <div
          className={`song-display ${fade ? "fade" : ""}`}
          style={{
            transition: "opacity 0.3s ease",
            opacity: fade ? 0.5 : 1,
            marginTop: "30px",
          }}
        >
          <img
            src={songs[currentIndex].album.cover_medium}
            alt="Album cover"
            style={{
              width: "250px",
              height: "250px",
              borderRadius: "12px",
              marginBottom: "15px",
            }}
          />
          <h2>{songs[currentIndex].title}</h2>
          <p style={{ color: "#b3b3b3" }}>
            {songs[currentIndex].artist.name}
          </p>
          <audio
            controls
            src={songs[currentIndex].preview}
            style={{ width: "250px", marginTop: "10px" }}
          ></audio>

          <div style={{ marginTop: "20px", display: "flex", gap: "10px", justifyContent: "center" }}>
            <button
              onClick={prevSong}
              style={{
                backgroundColor: "#333",
                border: "none",
                color: "white",
                padding: "8px 15px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              ⏮ Prev
            </button>
            <button
              onClick={nextSong}
              style={{
                backgroundColor: "#333",
                border: "none",
                color: "white",
                padding: "8px 15px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Next ⏭
            </button>
          </div>
        </div>
      ) : (
        <p style={{ marginTop: "20px", color: "#b3b3b3" }}>
          Search to preview songs 🎵
        </p>
      )}

      <Link
        to="/"
        style={{
          marginTop: "50px",
          color: "#1db954",
          textDecoration: "none",
          fontWeight: "600",
        }}
      >
        ⬅ Back to Home
      </Link>
    </div>
  );
}

export default Player;
