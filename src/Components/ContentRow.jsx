import { useRef } from "react";
import MovieCard from "./MovieCard";
import "./ContentRow.css";

const ContentRow = ({ title, movies, showProgress = false, accent }) => {
  const rowRef = useRef(null);

  const scroll = (dir) => {
    const el = rowRef.current;
    if (el) el.scrollBy({ left: dir * 600, behavior: "smooth" });
  };

  if (!movies?.length) return null;

  return (
    <section className="content-row">
      <div className="content-row__header">
        <div className="content-row__title-wrap">
          {accent && <span className="content-row__accent" />}
          <h2 className="content-row__title">{title}</h2>
        </div>
        <button className="content-row__see-all">See All →</button>
      </div>

      <div className="content-row__track-wrap">
        <button className="content-row__arrow content-row__arrow--left" onClick={() => scroll(-1)}>‹</button>
        <div className="content-row__track" ref={rowRef}>
          {movies.map(movie => (
            <div key={movie.id} className="content-row__item">
              <MovieCard movie={movie} showProgress={showProgress} />
            </div>
          ))}
        </div>
        <button className="content-row__arrow content-row__arrow--right" onClick={() => scroll(1)}>›</button>
      </div>
    </section>
  );
};

export default ContentRow;