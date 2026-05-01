import { useState, useEffect } from "react";
import { useApp } from "../Context/AppContext";
import "./Navbar.css";

const Navbar = () => {
  const { currentProfile, navigate, currentPage, searchQuery, setSearchQuery, watchlist } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home",     page: "home" },
    { label: "Browse",   page: "categories" },
    { label: "My List",  page: "watchlist" },
  ];

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <div className="navbar__logo" onClick={() => navigate("home")}>
        <span className="navbar__logo-text">NexaPlay</span>
      </div>

      <div className="navbar__links">
        {navLinks.map(link => (
          <button
            key={link.label}
            className={`navbar__link ${currentPage === link.page ? "navbar__link--active" : ""}`}
            onClick={() => navigate(link.page)}
          >
            {link.label}
            {link.page === "watchlist" && watchlist.length > 0 && (
              <span className="navbar__link-badge">{watchlist.length}</span>
            )}
          </button>
        ))}
      </div>

      <div className="navbar__actions">
        <div className={`navbar__search ${searchOpen ? "navbar__search--open" : ""}`}>
          <input
            type="text"
            placeholder="Search titles..."
            value={searchQuery}
            onChange={e => { setSearchQuery(e.target.value); navigate("categories"); }}
            onFocus={() => setSearchOpen(true)}
            onBlur={() => !searchQuery && setSearchOpen(false)}
          />
          <button
            className="navbar__search-icon"
            onClick={() => { setSearchOpen(v => !v); if (searchOpen) setSearchQuery(""); }}
          >
            {searchOpen ? "✕" : "⌕"}
          </button>
        </div>

        <button className="navbar__icon-btn" title="Notifications">
          <span>🔔</span>
          <span className="navbar__badge">3</span>
        </button>

        <button className="navbar__profile" onClick={() => navigate("profiles")} title="Switch Profile">
          <span className="navbar__avatar" style={{ background: currentProfile?.color }}>
            {currentProfile?.avatar}
          </span>
          <span className="navbar__profile-name">{currentProfile?.name}</span>
          <span className="navbar__chevron">▾</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
