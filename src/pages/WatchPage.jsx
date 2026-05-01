import { useState, useEffect, useRef } from "react";
import { useApp } from "../Context/AppContext";
import { movies } from "../Data/Content";
import MovieCard from "../Components/MovieCard";
import "./WatchPage.css";

const WatchPage = () => {
  const { selectedMovie, navigate, toggleWatchlist, watchlist, updateProgress, getProgress } = useApp();
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [quality, setQuality] = useState("1080p");
  const controlsTimer = useRef(null);

  const movie = selectedMovie;
  const inWatchlist = watchlist.includes(movie?.id);
  const related = movies.filter(m => m.id !== movie?.id && m.genre?.some(g => movie?.genre?.includes(g))).slice(0, 6);

  // Auto-hide controls
  useEffect(() => {
    if (playing) {
      controlsTimer.current = setTimeout(() => setShowControls(false), 3000);
    }
    return () => clearTimeout(controlsTimer.current);
  }, [playing, showControls]);

  // Simulate progress while "playing"
  useEffect(() => {
    const savedProgress = getProgress(movie?.id);
    setProgress(savedProgress);
  }, [movie?.id]);

  useEffect(() => {
    let interval;
    if (playing && progress < 100) {
      interval = setInterval(() => {
        setProgress(p => {
          const next = Math.min(p + 0.2, 100);
          updateProgress(movie?.id, next);
          return next;
        });
      }, 200);
    }
    return () => clearInterval(interval);
  }, [playing]);

  const handlePlayerClick = () => {
    setPlaying(p => !p);
    setShowControls(true);
  };

  const handleMouseMove = () => {
    setShowControls(true);
    clearTimeout(controlsTimer.current);
    if (playing) {
      controlsTimer.current = setTimeout(() => setShowControls(false), 3000);
    }
  };

  const formatTime = (pct) => {
    const totalSec = 2 * 3600; // assume 2hr
    const sec = Math.floor((pct / 100) * totalSec);
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  };

  if (!movie) {
    return (
      <div className="watch-page watch-page--empty">
        <p>No movie selected.</p>
        <button onClick={() => navigate("home")}>Go Home</button>
      </div>
    );
  }

  return (
    <div className={`watch-page page-enter ${fullscreen ? "watch-page--fullscreen" : ""}`}>
      {/* Player */}
      <div
        className={`player ${showControls || !playing ? "player--controls-visible" : ""}`}
        onMouseMove={handleMouseMove}
        onClick={handlePlayerClick}
      >
        {/* Background image as fake video */}
        <img src={movie.backdrop} alt={movie.title} className="player__bg" />
        <div className="player__overlay" />

        {/* Play/Pause indicator */}
        <div className={`player__big-icon ${playing ? "player__big-icon--hide" : ""}`}>
          {playing ? "⏸" : "▶"}
        </div>

        {/* Top controls */}
        <div className="player__top-bar" onClick={e => e.stopPropagation()}>
          <button className="player__back" onClick={() => navigate("home")}>
            ← Back
          </button>
          <div className="player__title-area">
            <span className="player__now-playing">Now Playing</span>
            <h2 className="player__movie-title">{movie.title}</h2>
          </div>
          <div className="player__top-actions">
            <button className={`player__icon-btn ${inWatchlist ? "active" : ""}`}
              onClick={() => toggleWatchlist(movie.id)}>
              {inWatchlist ? "✓ Listed" : "+ My List"}
            </button>
            <select
              className="player__quality"
              value={quality}
              onChange={e => setQuality(e.target.value)}
            >
              <option>4K</option>
              <option>1080p</option>
              <option>720p</option>
              <option>480p</option>
            </select>
          </div>
        </div>

        {/* Bottom controls */}
        <div className="player__controls" onClick={e => e.stopPropagation()}>
          {/* Progress bar */}
          <div className="player__progress-wrap">
            <span className="player__time">{formatTime(progress)}</span>
            <div className="player__seekbar"
              onClick={e => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pct = ((e.clientX - rect.left) / rect.width) * 100;
                setProgress(Math.max(0, Math.min(100, pct)));
              }}>
              <div className="player__seekbar-fill" style={{ width: `${progress}%` }}>
                <div className="player__seekbar-thumb" />
              </div>
            </div>
            <span className="player__time">{movie.duration}</span>
          </div>

          {/* Buttons row */}
          <div className="player__btn-row">
            <div className="player__left-btns">
              <button className="player__ctrl-btn" onClick={() => setPlaying(p => !p)}>
                {playing ? "⏸" : "▶"}
              </button>
              <button className="player__ctrl-btn" onClick={() => setProgress(p => Math.max(0, p - 2.8))}>⏮ 10s</button>
              <button className="player__ctrl-btn" onClick={() => setProgress(p => Math.min(100, p + 2.8))}>10s ⏭</button>
              <div className="player__volume-wrap">
                <button className="player__ctrl-btn" onClick={() => setMuted(m => !m)}>
                  {muted || volume === 0 ? "🔇" : volume < 50 ? "🔉" : "🔊"}
                </button>
                <input
                  type="range"
                  className="player__volume-slider"
                  min="0" max="100"
                  value={muted ? 0 : volume}
                  onChange={e => { setVolume(Number(e.target.value)); setMuted(false); }}
                />
              </div>
            </div>

            <div className="player__right-btns">
              <button className="player__ctrl-btn">CC</button>
              <button className="player__ctrl-btn">⚙</button>
              <button className="player__ctrl-btn" onClick={() => setFullscreen(f => !f)}>
                {fullscreen ? "⤓" : "⛶"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Details below */}
      <div className="watch-page__details">
        <div className="watch-page__info">
          <div className="watch-page__badges">
            {movie.genre?.map(g => <span key={g} className="genre-pill">{g}</span>)}
          </div>
          <h1 className="watch-page__title">{movie.title}</h1>
          <div className="watch-page__meta">
            <span className="watch-page__rating">⭐ {movie.rating}</span>
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
          </div>
          <p className="watch-page__desc">{movie.description}</p>

          <div className="watch-page__actions">
            <button className="watch-page__btn" onClick={() => toggleWatchlist(movie.id)}>
              {inWatchlist ? "✓ In My List" : "+ Add to My List"}
            </button>
            <button className="watch-page__btn watch-page__btn--share">⤴ Share</button>
          </div>
        </div>
      </div>

      {/* Related content */}
      {related.length > 0 && (
        <div className="watch-page__related">
          <h2 className="watch-page__related-title">
            <span className="content-row__accent" style={{display:'inline-block', width:3, height:'1em', background:'var(--accent-red)', borderRadius:3, marginRight:12, verticalAlign:'middle'}} />
            More Like This
          </h2>
          <div className="watch-page__related-grid">
            {related.map(m => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default WatchPage;