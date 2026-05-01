import HeroBanner from "../Components/HeroBanner";
import ContentRow from "../Components/ContentRow";
import { useApp } from "../Context/AppContext";
import { movies, trendingMovies, newReleases, popularMovies } from "../Data/Content";
import "./Home.css";

const Home = () => {
  const { continueWatchingList, watchlist } = useApp();

  const continueMovies = continueWatchingList
    .map(item => movies.find(m => m.id === item.movieId))
    .filter(Boolean);

  const watchlistMovies = movies.filter(m => watchlist.includes(m.id));

  return (
    <div className="home page-enter">
      <HeroBanner />

      <div className="home__rows">
        {continueMovies.length > 0 && (
          <ContentRow title="Continue Watching" movies={continueMovies} showProgress accent />
        )}
        {watchlistMovies.length > 0 && (
          <ContentRow title="♥ My List" movies={watchlistMovies} accent />
        )}
        <ContentRow title="🔥 Trending Now"         movies={trendingMovies} accent />
        <ContentRow title="✨ New Releases"          movies={newReleases}    accent />
        <ContentRow title="⭐ Popular on NexaPlay"   movies={popularMovies}  accent />
        <ContentRow title="All Titles"               movies={movies}         accent />
      </div>
    </div>
  );
};

export default Home;
