import { useState, useEffect } from "react";
import { useApp } from "../Context/AppContext";
import { movies } from "../Data/Content";
import "./HeroBanner.css";

const HeroBanner = () => {
  const { navigate, toggleWatchlist, watchlist } = useApp();
  const [activeIdx, setActiveIdx] = useState(0);
  const featured = movies.filter(m => m.tags?.includes("featured") || m.tags?.includes("trending")).slice(0, 4);
  const movie = featured[activeIdx];
  const inWatchlist = watchlist.includes(movie?.id);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx(i => (i + 1) % featured.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featured.length]);

  if (!movie) return null;

  return (
    <div className="hero">
      <div className="hero__backdrop-wrap">
        {featured.map((f, i) => (
          <img
            key={f.id}
            src={f.backdrop}
            alt={f.title}
            className={`hero__backdrop ${i === activeIdx ? "hero__backdrop--active" : ""}`}
          />
        ))}
        <div className="hero__gradient-left" />
        <div className="hero__gradient-bottom" />
        <div className="hero__vignette" />
      </div>

      <div className="hero__content page-enter">
        <div className="hero__badges">
          {movie.tags?.map(tag => (
            <span key={tag} className="hero__badge">{tag.toUpperCase()}</span>
          ))}
        </div>

        <h1 className="hero__title">{movie.title}</h1>

        <div className="hero__meta">
          <span className="hero__rating">⭐ {movie.rating}</span>
          <span className="hero__dot" />
          <span>{movie.year}</span>
          <span className="hero__dot" />
          <span>{movie.duration}</span>
          <span className="hero__dot" />
          {movie.genre?.map(g => (
            <span key={g} className="hero__genre">{g}</span>
          ))}
        </div>

        <p className="hero__desc">{movie.description}</p>

        <div className="hero__actions">
          <button className="hero__btn hero__btn--primary" onClick={() => navigate("watch", movie)}>
            <span>▶</span> Play Now
          </button>
          <button
            className={`hero__btn hero__btn--secondary ${inWatchlist ? "active" : ""}`}
            onClick={() => toggleWatchlist(movie.id)}
          >
            <span>{inWatchlist ? "✓" : "+"}</span>
            {inWatchlist ? "In My List" : "My List"}
          </button>
          {/* More Info now goes to detail page */}
          <button className="hero__btn hero__btn--ghost" onClick={() => navigate("detail", movie)}>
            ⓘ More Info
          </button>
        </div>
      </div>

      <div className="hero__dots">
        {featured.map((_, i) => (
          <button
            key={i}
            className={`hero__dot-btn ${i === activeIdx ? "hero__dot-btn--active" : ""}`}
            onClick={() => setActiveIdx(i)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;
