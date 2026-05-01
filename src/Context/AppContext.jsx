import { createContext, useContext, useState, useCallback } from "react";
import { profiles } from "../Data/Content";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentProfile, setCurrentProfile] = useState(null);
  const [currentPage, setCurrentPage] = useState("profiles");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [watchlist, setWatchlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [ratings, setRatings] = useState({});       // { movieId: 1-5 }
  const [reviews, setReviews] = useState({});       // { movieId: [{ author, text, date }] }
  const [toasts, setToasts] = useState([]);         // [{ id, message, type }]

  const [continueWatchingList, setContinueWatchingList] = useState(
    [1, 2, 4, 6, 8].map(id => ({ movieId: id, progress: Math.floor(Math.random() * 80) + 10 }))
  );

  /* ── Navigation ── */
  const navigate = (page, movie = null) => {
    setSelectedMovie(movie);
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  /* ── Watchlist ── */
  const toggleWatchlist = useCallback((movieId) => {
    setWatchlist(prev => {
      const has = prev.includes(movieId);
      showToast(has ? "Removed from My List" : "Added to My List", has ? "info" : "success");
      return has ? prev.filter(id => id !== movieId) : [...prev, movieId];
    });
  }, []);

  /* ── Progress ── */
  const updateProgress = (movieId, progress) => {
    setContinueWatchingList(prev => {
      const exists = prev.find(item => item.movieId === movieId);
      if (exists) return prev.map(item => item.movieId === movieId ? { ...item, progress } : item);
      return [...prev, { movieId, progress }];
    });
  };

  const getProgress = (movieId) => {
    const item = continueWatchingList.find(item => item.movieId === movieId);
    return item ? item.progress : 0;
  };

  /* ── Ratings ── */
  const rateMovie = useCallback((movieId, stars) => {
    setRatings(prev => ({ ...prev, [movieId]: stars }));
    showToast(`Rated ${stars} star${stars !== 1 ? "s" : ""}`, "success");
  }, []);

  const getRating = (movieId) => ratings[movieId] || 0;

  /* ── Reviews ── */
  const addReview = useCallback((movieId, text) => {
    if (!text.trim()) return;
    const review = {
      id: Date.now(),
      author: currentProfile?.name || "You",
      avatar: currentProfile?.avatar || "🎬",
      color: currentProfile?.color || "#7C3AED",
      text: text.trim(),
      date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    };
    setReviews(prev => ({
      ...prev,
      [movieId]: [review, ...(prev[movieId] || [])],
    }));
    showToast("Review posted!", "success");
  }, [currentProfile]);

  const getReviews = (movieId) => reviews[movieId] || [];

  /* ── Toasts ── */
  const showToast = useCallback((message, type = "info") => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <AppContext.Provider value={{
      currentProfile, setCurrentProfile,
      currentPage, navigate,
      selectedMovie, setSelectedMovie,
      watchlist, toggleWatchlist,
      searchQuery, setSearchQuery,
      continueWatchingList, updateProgress, getProgress,
      ratings, rateMovie, getRating,
      reviews, addReview, getReviews,
      toasts, showToast, dismissToast,
      profiles,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
