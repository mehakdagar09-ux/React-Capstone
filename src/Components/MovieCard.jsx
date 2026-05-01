import { useState } from "react";
import { useApp } from "../Context/AppContext";
import "./MovieCard.css";

const MovieCard = ({ movie, showProgress = false }) => {
  const { navigate, toggleWatchlist, watchlist, getProgress } = useApp();
  const [hovered, setHovered] = useState(false);
  const inWatchlist = watchlist.includes(movie.id);
  const progress = getProgress(movie.id);

  return (
    <div
      className={`movie-card ${hovered ? "movie-card--hovered" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate("watch", movie)}
    >
      <div className="movie-card__thumb">
        <img src={movie.thumbnail} alt={movie.title} loading="lazy" />
        <div className="movie-card__overlay" />

        <div className="movie-card__tags">
          {movie.tags?.includes("trending") && <span className="tag tag--trending">🔥 Trending</span>}
          {movie.tags?.includes("new")      && <span className="tag tag--new">New</span>}
        </div>

        <div className="movie-card__hover-content">
          <button
            className="movie-card__play-btn"
            onClick={e => { e.stopPropagation(); navigate("watch", movie); }}
          >▶</button>
          <button
            className={`movie-card__watchlist-btn ${inWatchlist ? "active" : ""}`}
            onClick={e => { e.stopPropagation(); toggleWatchlist(movie.id); }}
            title={inWatchlist ? "Remove from list" : "Add to list"}
          >{inWatchlist ? "✓" : "+"}</button>
          <button
            className="movie-card__info-btn"
            onClick={e => { e.stopPropagation(); navigate("detail", movie); }}
            title="More info"
          >ⓘ</button>
        </div>

        {(showProgress || progress > 0) && (
          <div className="movie-card__progress">
            <div className="movie-card__progress-bar" style={{ width: `${progress}%` }} />
          </div>
        )}
      </div>

      <div className="movie-card__info">
        <h3 className="movie-card__title">{movie.title}</h3>
        <div className="movie-card__meta">
          <span className="movie-card__rating">⭐ {movie.rating}</span>
          <span className="movie-card__year">{movie.year}</span>
          <span className="movie-card__duration">{movie.duration}</span>
        </div>
        <div className="movie-card__genre">
          {movie.genre?.slice(0, 2).map(g => (
            <span key={g} className="genre-pill">{g}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
