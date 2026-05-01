import { useApp } from "../Context/AppContext";
import { movies } from "../Data/Content";
import MovieCard from "../Components/MovieCard";
import "./Watchlist.css";

const Watchlist = () => {
  const { watchlist, setWatchlist, navigate } = useApp();
  const watchlistMovies = movies.filter(m => watchlist.includes(m.id));

  return (
    <div className="watchlist page-enter">
      <div className="watchlist__header">
        <div>
          <h1 className="watchlist__title">My List</h1>
          <p className="watchlist__count">
            {watchlistMovies.length} {watchlistMovies.length === 1 ? "title" : "titles"} saved
          </p>
        </div>
        {watchlistMovies.length > 0 && (
          <button className="watchlist__clear" onClick={() => setWatchlist([])}>
            Clear all
          </button>
        )}
      </div>

      {watchlistMovies.length === 0 ? (
        <div className="watchlist__empty">
          <div className="watchlist__empty-icon">♡</div>
          <h3>Your list is empty</h3>
          <p>Save movies and shows to watch later — hit the + button on any title to add it here.</p>
          <button className="watchlist__browse-btn" onClick={() => navigate("categories")}>
            Browse Titles
          </button>
        </div>
      ) : (
        <div className="watchlist__grid">
          {watchlistMovies.map((movie, i) => (
            <div key={movie.id} style={{ animationDelay: `${i * 0.05}s` }} className="page-enter">
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
