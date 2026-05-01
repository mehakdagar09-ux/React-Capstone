import { useApp } from "./Context/AppContext";
import ProfileSelector from "./pages/ProfileSelector";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import WatchPage from "./pages/WatchPage";
import MovieDetail from "./pages/MovieDetail";
import Watchlist from "./pages/Watchlist";
import Navbar from "./Components/Navbar";
import Toast from "./Components/Toast";

const AppContent = () => {
  const { currentPage, currentProfile } = useApp();

  if (!currentProfile || currentPage === "profiles") {
    return <ProfileSelector />;
  }

  return (
    <>
      {currentPage !== "watch" && <Navbar />}
      {currentPage === "home"       && <Home />}
      {currentPage === "categories" && <Categories />}
      {currentPage === "watch"      && <WatchPage />}
      {currentPage === "detail"     && <MovieDetail />}
      {currentPage === "watchlist"  && <Watchlist />}
      <Toast />
    </>
  );
};

export default AppContent;
