import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Player from "./player.jsx";
import "./App.css";

function Home() {
  return (
    <div className="intro-container">
      <h1>🎧 Preview Player</h1>
      <p>
        Welcome to <strong>Preview Player</strong> — a simple React music app
        powered by the Deezer API. Search your favorite tracks and listen to short
        previews instantly.
      </p>
      <Link to="/player" className="enter-btn">
        Enter Player ▶
      </Link>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/player" element={<Player />} />
      </Routes>
    </Router>
  );
}

export default App;

