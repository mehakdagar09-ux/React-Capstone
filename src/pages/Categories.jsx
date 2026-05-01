import { useState, useMemo } from "react";
import { movies, categories } from "../Data/Content";
import { useApp } from "../Context/AppContext";
import MovieCard from "../Components/MovieCard";
import "./Categories.css";

const Categories = () => {
  const { searchQuery } = useApp();
  const [activeCategory, setActiveCategory] = useState("all");
  const [sortBy, setSortBy] = useState("rating");
  const [viewMode, setViewMode] = useState("grid");

  const filtered = useMemo(() => {
    let list = [...movies];

    if (searchQuery) {
      list = list.filter(m =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.genre?.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    } else if (activeCategory !== "all") {
      list = list.filter(m =>
        m.tags?.includes(activeCategory) || m.genre?.includes(activeCategory)
      );
    }

    list.sort((a, b) => {
      if (sortBy === "rating") return parseFloat(b.rating) - parseFloat(a.rating);
      if (sortBy === "year") return b.year - a.year;
      if (sortBy === "title") return a.title.localeCompare(b.title);
      return 0;
    });

    return list;
  }, [activeCategory, sortBy, searchQuery]);

  return (
    <div className="categories page-enter">
      <div className="categories__header">
        <div className="categories__hero-text">
          <h1 className="categories__title">
            {searchQuery ? `Results for "${searchQuery}"` : "Browse"}
          </h1>
          <p className="categories__count">{filtered.length} titles</p>
        </div>
      </div>

      <div className="categories__controls">
        {/* Category tabs */}
        <div className="categories__tabs">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`category-tab ${activeCategory === cat.id && !searchQuery ? "category-tab--active" : ""}`}
              onClick={() => { setActiveCategory(cat.id); }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Sort + view */}
        <div className="categories__tools">
          <select
            className="categories__sort"
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
          >
            <option value="rating">Top Rated</option>
            <option value="year">Newest</option>
            <option value="title">A–Z</option>
          </select>

          <div className="categories__view-toggle">
            <button
              className={`view-btn ${viewMode === "grid" ? "view-btn--active" : ""}`}
              onClick={() => setViewMode("grid")}
              title="Grid view"
            >⊞</button>
            <button
              className={`view-btn ${viewMode === "list" ? "view-btn--active" : ""}`}
              onClick={() => setViewMode("list")}
              title="List view"
            >☰</button>
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="categories__empty">
          <p className="categories__empty-icon">🎬</p>
          <h3>No titles found</h3>
          <p>Try a different category or search term</p>
        </div>
      ) : (
        <div className={`categories__grid ${viewMode === "list" ? "categories__grid--list" : ""}`}>
          {filtered.map((movie, i) => (
            <div
              key={movie.id}
              className="categories__item"
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              {viewMode === "list" ? (
                <ListItem movie={movie} />
              ) : (
                <MovieCard movie={movie} />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const ListItem = ({ movie }) => {
  const { navigate } = useApp();
  return (
    <div className="list-item" onClick={() => navigate("watch", movie)}>
      <img src={movie.thumbnail} alt={movie.title} className="list-item__thumb" />
      <div className="list-item__info">
        <h3 className="list-item__title">{movie.title}</h3>
        <div className="list-item__meta">
          <span className="list-item__rating">⭐ {movie.rating}</span>
          <span>{movie.year}</span>
          <span>{movie.duration}</span>
          <span className="list-item__category">{movie.category}</span>
        </div>
        <p className="list-item__desc">{movie.description}</p>
      </div>
      <button className="list-item__play">▶</button>
    </div>
  );
};

export default Categories;