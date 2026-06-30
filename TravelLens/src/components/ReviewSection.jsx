import React, { useState, useEffect } from 'react';
import { reviewsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Star, Trash2, MessageSquare, AlertCircle } from 'lucide-react';

const ReviewSection = ({ destinationId }) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [hoverRating, setHoverRating] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [listLoading, setListLoading] = useState(true);

  const fetchReviews = async () => {
    setListLoading(true);
    try {
      const response = await reviewsAPI.getReviews(destinationId);
      setReviews(response.data);
    } catch (err) {
      console.error("Failed to load reviews:", err);
    } finally {
      setListLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [destinationId]);

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError("Please write a comment for your review.");
      return;
    }
    setError("");
    setLoading(true);

    try {
      await reviewsAPI.postReview(destinationId, { rating, comment });
      setComment("");
      setRating(5);
      fetchReviews();
    } catch (err) {
      setError(err.response?.data?.error || "Failed to submit review.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReview = async (id) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    try {
      await reviewsAPI.deleteReview(id);
      setReviews(prev => prev.filter(r => r.id !== id));
    } catch (err) {
      console.error("Failed to delete review", err);
    }
  };

  return (
    <div className="mt-5 animate-fade-in">
      <div className="d-flex align-items-center gap-2 mb-4">
        <MessageSquare className="text-info" size={24} />
        <h4 className="fw-bold font-heading m-0 text-gradient">Visitor Reviews</h4>
      </div>

      <div className="row g-4">
        {/* Write a Review Section */}
        <div className="col-lg-5">
          <div className="card glass-card p-4 border" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
            <h5 className="fw-bold mb-3 font-heading" style={{ color: 'var(--text-primary)' }}>Share Your Experience</h5>
            
            {user ? (
              <form onSubmit={handleSubmitReview}>
                {error && (
                  <div className="alert alert-danger d-flex align-items-center gap-2 py-2.5 small" role="alert">
                    <AlertCircle size={14} />
                    <span>{error}</span>
                  </div>
                )}
                
                {/* Star rating selector */}
                <div className="mb-3">
                  <label className="form-label small fw-semibold text-muted d-block">Your Rating</label>
                  <div className="d-flex gap-1.5 fs-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        style={{ cursor: 'pointer', transition: 'transform 0.1s' }}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="d-inline-block hover-scale"
                      >
                        <Star
                          size={24}
                          className={
                            star <= (hoverRating || rating)
                              ? "fill-warning text-warning"
                              : "text-muted"
                          }
                          style={{ fill: star <= (hoverRating || rating) ? 'var(--color-accent)' : 'none' }}
                        />
                      </span>
                    ))}
                  </div>
                </div>

                {/* Comment box */}
                <div className="mb-3">
                  <label htmlFor="reviewComment" className="form-label small fw-semibold text-muted">Review Comment</label>
                  <textarea
                    id="reviewComment"
                    className="form-control border shadow-none"
                    rows="4"
                    placeholder="Write details about the architecture, history, photography angles, or travel tips..."
                    style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', borderColor: 'var(--border-color)', fontSize: '0.9rem' }}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    disabled={loading}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-premium w-100" disabled={loading}>
                  {loading ? 'Submitting...' : 'Post Review'}
                </button>
              </form>
            ) : (
              <div className="text-center py-4">
                <p className="small text-muted mb-3">Please sign in to write reviews and rate this destination.</p>
                <a href="/login" className="btn btn-outline-primary rounded-pill px-4">Sign In</a>
              </div>
            )}
          </div>
        </div>

        {/* Reviews List Section */}
        <div className="col-lg-7">
          {listLoading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-info" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : reviews.length > 0 ? (
            <div className="d-flex flex-column gap-3">
              {reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="card glass-card p-3.5 border transition"
                  style={{
                    borderColor: 'var(--border-color)',
                    backgroundColor: 'var(--bg-secondary)',
                    transform: 'none',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <span className="fw-bold small" style={{ color: 'var(--text-primary)' }}>{rev.username}</span>
                      <div className="d-flex gap-1 my-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={12}
                            className={star <= rev.rating ? "text-warning fill-warning" : "text-muted"}
                            style={{ fill: star <= rev.rating ? 'var(--color-accent)' : 'none' }}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="small text-muted" style={{ fontSize: '0.75rem' }}>
                      {new Date(rev.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <p className="mt-2 mb-0 small" style={{ color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                    {rev.comment}
                  </p>

                  {(user && (rev.user === user.id || user.is_staff)) && (
                    <div className="d-flex justify-content-end mt-2">
                      <button
                        className="btn btn-link text-danger p-0 border-0 shadow-none d-flex align-items-center gap-1 small"
                        style={{ fontSize: '0.75rem' }}
                        onClick={() => handleDeleteReview(rev.id)}
                      >
                        <Trash2 size={12} /> Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5 border rounded-3 bg-light bg-opacity-25" style={{ borderColor: 'var(--border-color)', backgroundColor: 'var(--bg-secondary)' }}>
              <p className="text-muted mb-0 small">No reviews posted yet. Be the first to review this heritage location!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewSection;
