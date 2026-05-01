import { useState } from "react";
import { useApp } from "../Context/AppContext";
import "./Reviews.css";

const Reviews = ({ movieId }) => {
  const { getRating, rateMovie, getReviews, addReview } = useApp();
  const [hovered, setHovered] = useState(0);
  const [text, setText] = useState("");

  const userRating = getRating(movieId);
  const reviewList  = getReviews(movieId);

  const handleSubmit = () => {
    if (!text.trim()) return;
    addReview(movieId, text);
    setText("");
  };

  return (
    <div className="reviews">
      <h3 className="reviews__heading">
        <span className="reviews__heading-accent" />
        Ratings &amp; Reviews
      </h3>

      {/* Star rating */}
      <div className="reviews__rate">
        <span className="reviews__rate-label">Your rating:</span>
        <div className="reviews__stars">
          {[1, 2, 3, 4, 5].map(n => (
            <button
              key={n}
              className={`star-btn ${(hovered || userRating) >= n ? "star-btn--active" : ""}`}
              onMouseEnter={() => setHovered(n)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => rateMovie(movieId, n)}
              title={`${n} star${n > 1 ? "s" : ""}`}
            >★</button>
          ))}
        </div>
        {userRating > 0 && (
          <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
            You rated this {userRating}/5
          </span>
        )}
      </div>

      {/* Write a review */}
      <div className="reviews__form">
        <textarea
          className="reviews__textarea"
          placeholder="Write your thoughts about this title..."
          value={text}
          onChange={e => setText(e.target.value)}
          maxLength={500}
        />
        <button
          className="reviews__submit"
          onClick={handleSubmit}
          disabled={!text.trim()}
        >
          Post Review
        </button>
      </div>

      {/* Review list */}
      <div className="reviews__list">
        {reviewList.length === 0 ? (
          <p className="reviews__empty">No reviews yet — be the first to share your thoughts.</p>
        ) : (
          reviewList.map(r => (
            <div key={r.id} className="review-card">
              <div className="review-card__header">
                <div className="review-card__avatar" style={{ background: r.color }}>
                  {r.avatar}
                </div>
                <div>
                  <div className="review-card__author">{r.author}</div>
                  <div className="review-card__date">{r.date}</div>
                </div>
              </div>
              {userRating > 0 && r.author === "You" && (
                <div className="review-card__stars">
                  {[1,2,3,4,5].map(n => (
                    <span
                      key={n}
                      className={`review-card__star ${n <= userRating ? "review-card__star--filled" : ""}`}
                    >★</span>
                  ))}
                </div>
              )}
              <p className="review-card__text">{r.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Reviews;
