import { useApp } from "../Context/AppContext";
import { movies } from "../Data/Content";
import MovieCard from "../Components/MovieCard";
import Reviews from "../Components/Reviews";
import "./MovieDetail.css";

/* Fake cast data keyed by movie id */
const CAST_MAP = {
  1:  ["🧑‍🚀 Kai Reeves", "👩 Mara Quinn", "🧔 Dev Solis", "👨‍🔬 Ethan Park"],
  2:  ["⚔️ Aldric Stone", "👸 Elara Voss", "🛡️ Gareth Finn", "🏹 Senna Bale"],
  3:  ["👩‍💻 Zara Nox",  "🕵️ Cole Marsh", "🤖 Rex AI",    "👩 Iris Tang"],
  4:  ["🧑‍🍳 Luca Mori", "👩‍🍳 Aria Choi", "🍽️ Jules Hart","🌶️ Omar Rais"],
  5:  ["🪖 Blaine Fox",  "🐯 Kira Steele","💣 Russo",     "🌴 Haze"],
  6:  ["🎹 Elena Sova",  "🎻 Marc Weil",  "👩 Dr. Crane", "🎶 Yoko M"],
  7:  ["🕵️ Ray Drake",  "🔫 Sasha V",    "🌐 Orion",     "💼 Elise M"],
  8:  ["🎥 Sam Waters",  "🐋 Wild Life",  "🌊 Open Sea",  "🦅 Sky Div"],
  9:  ["🔬 Priya Mehta", "⚛️ Alt-Priya",  "🌀 Felix A",   "💫 Lena G"],
  10: ["🔍 Jack Malone", "🕵️ Nora Bell", "💰 The Boss",  "⚖️ Rosa T"],
  11: ["🌟 Aurora",      "🌑 Shadow K",   "🦉 Owl Elder", "💡 Dara S"],
  12: ["✂️ Quinn Hall",  "📽️ Reel Ghost", "🎬 Rex D",     "👁️ Iris M"],
};

const STATS = (movie) => [
  { label: "Rating",   value: `⭐ ${movie.rating}` },
  { label: "Year",     value: movie.year },
  { label: "Duration", value: movie.duration },
  { label: "Category", value: movie.category },
];

const MovieDetail = () => {
  const { selectedMovie, navigate, toggleWatchlist, watchlist } = useApp();
  const movie = selectedMovie;
  const inWatchlist = watchlist.includes(movie?.id);

  if (!movie) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "100vh", gap: "1rem" }}>
        <p style={{ color: "var(--text-secondary)" }}>No movie selected.</p>
        <button onClick={() => navigate("home")} style={{ color: "var(--accent-red)", cursor: "pointer" }}>Go Home</button>
      </div>
    );
  }

  const cast = CAST_MAP[movie.id] || ["🎬 Actor A", "🎬 Actor B", "🎬 Actor C", "🎬 Actor D"];
  const related = movies
    .filter(m => m.id !== movie.id && m.genre?.some(g => movie.genre?.includes(g)))
    .slice(0, 4);

  return (
    <div className="detail page-enter">
      {/* Backdrop hero */}
      <div className="detail__hero">
        <img src={movie.backdrop} alt={movie.title} className="detail__backdrop" />
        <div className="detail__hero-overlay" />
        <button className="detail__back" onClick={() => navigate("home")}>← Back</button>
      </div>

      {/* Body */}
      <div className="detail__body">
        <div className="detail__top">
          {/* Poster */}
          <div className="detail__poster-wrap">
            <img src={movie.thumbnail} alt={movie.title} className="detail__poster" />
          </div>

          {/* Info */}
          <div className="detail__info">
            <div className="detail__badges">
              {movie.tags?.map(tag => (
                <span key={tag} className="detail__badge">{tag.toUpperCase()}</span>
              ))}
            </div>

            <h1 className="detail__title">{movie.title}</h1>

            <div className="detail__meta">
              <span className="detail__rating">⭐ {movie.rating}</span>
              <span className="detail__dot" />
              <span>{movie.year}</span>
              <span className="detail__dot" />
              <span>{movie.duration}</span>
              <span className="detail__dot" />
              <span>{movie.category}</span>
            </div>

            <div className="detail__genres">
              {movie.genre?.map(g => (
                <span key={g} className="detail__genre-pill">{g}</span>
              ))}
            </div>

            <p className="detail__desc">{movie.description}</p>

            <div className="detail__actions">
              <button
                className="detail__btn detail__btn--primary"
                onClick={() => navigate("watch", movie)}
              >
                ▶ Play Now
              </button>
              <button
                className={`detail__btn detail__btn--outline ${inWatchlist ? "active" : ""}`}
                onClick={() => toggleWatchlist(movie.id)}
              >
                {inWatchlist ? "✓ In My List" : "+ My List"}
              </button>
              <button
                className="detail__btn detail__btn--outline"
                onClick={() => navigate("watch", movie)}
              >
                ⤴ Share
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="detail__stats">
          {STATS(movie).map(s => (
            <div key={s.label} className="detail__stat">
              <div className="detail__stat-label">{s.label}</div>
              <div className="detail__stat-value">{s.value}</div>
            </div>
          ))}
        </div>

        {/* Cast */}
        <h3 className="detail__section-title">
          <span className="detail__section-accent" />
          Cast
        </h3>
        <div className="detail__cast">
          {cast.map((name, i) => (
            <div key={i} className="cast-pill">
              <span className="cast-pill__emoji">{name.split(" ")[0]}</span>
              <span>{name.split(" ").slice(1).join(" ")}</span>
            </div>
          ))}
        </div>

        {/* Ratings & Reviews */}
        <Reviews movieId={movie.id} />

        {/* Related */}
        {related.length > 0 && (
          <>
            <h3 className="detail__section-title" style={{ marginTop: "2.5rem" }}>
              <span className="detail__section-accent" />
              More Like This
            </h3>
            <div className="detail__related-grid">
              {related.map(m => <MovieCard key={m.id} movie={m} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MovieDetail;
