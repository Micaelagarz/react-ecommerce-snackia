import { useState, useEffect, useRef } from "react";
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../firebase/config";
import { toast } from "sonner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import styles from "./Reviews.module.css";

const MAX_REVIEW_CHARS = 280;

const FEATURED_REVIEWS = [
  {
    id: "featured-1",
    author: "Sofía Martínez",
    rating: 5,
    comment:
      "The roasted cashews and peanut butter are super fresh. Fast delivery and great prices!",
    date: "November 2026",
  },
  {
    id: "featured-2",
    author: "Lucas Gómez",
    rating: 5,
    comment:
      "Love the variety of gluten-free snacks. The puffed rice crackers are my daily go-to.",
    date: "November 2026",
  },
  {
    id: "featured-3",
    author: "Valentina Ruiz",
    rating: 4,
    comment:
      "Everything arrived well packaged and in perfect condition. Will definitely order again.",
    date: "November 2026",
  },
];

const Reviews = () => {
  const [reviews, setReviews] = useState(FEATURED_REVIEWS);
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const textareaRef = useRef(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [comment]);

  useEffect(() => {
    const fetchApprovedReviews = async () => {
      try {
        const q = query(
          collection(db, "reviews"),
          where("approved", "==", true),
        );
        const snapshot = await getDocs(q);

        if (!snapshot.empty) {
          const approvedReviews = snapshot.docs
            .map((doc) => {
              const data = doc.data();
              return {
                id: doc.id,
                author: data.author,
                rating: data.rating,
                comment: data.comment,
                date: data.date || "Recent",
                createdAtSeconds: data.createdAt?.seconds || 0,
              };
            })
            .sort((a, b) => b.createdAtSeconds - a.createdAtSeconds);

          setReviews([...approvedReviews, ...FEATURED_REVIEWS]);
        }
      } catch (error) {
        console.error("Error loading approved reviews:", error);
      }
    };

    fetchApprovedReviews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedAuthor = author.trim();
    const trimmedComment = comment.trim();

    if (!trimmedAuthor || !trimmedComment) {
      toast.error("Please complete your name and comment.");
      return;
    }

    setSubmitting(true);

    const formattedDate = new Date().toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });

    const newReviewData = {
      author: trimmedAuthor,
      rating,
      comment: trimmedComment,
      date: formattedDate,
      approved: false,
      createdAt: serverTimestamp(),
    };

    try {
      await addDoc(collection(db, "reviews"), newReviewData);

      setAuthor("");
      setRating(5);
      setComment("");
      toast.success(
        "Thank you! Your review was sent and is pending moderation.",
      );
    } catch (error) {
      console.error("Error saving review:", error);
      toast.error("Could not save your review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className={styles.reviewsSection}>
      <div className={styles.header}>
        <h2>Customer Reviews</h2>
        <p>What our community says about our products</p>
      </div>

      <div className={styles.cardsGrid}>
        {reviews.map((review) => (
          <article key={review.id} className={styles.reviewCard}>
            <div className={styles.cardTop}>
              <div
                className={styles.starsRow}
                aria-label={`${review.rating} out of 5 stars`}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <FontAwesomeIcon
                    key={star}
                    icon={faStar}
                    className={
                      star <= review.rating
                        ? styles.starFilled
                        : styles.starEmpty
                    }
                  />
                ))}
              </div>
              <p className={styles.comment}>&ldquo;{review.comment}&rdquo;</p>
            </div>

            <div className={styles.cardFooter}>
              <div className={styles.avatar}>
                {review.author.charAt(0).toUpperCase()}
              </div>
              <div>
                <h3 className={styles.author}>{review.author}</h3>
                <span className={styles.date}>{review.date}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.formContainer}>
        <h3>Leave a review</h3>
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formRow}>
            <div className={styles.fieldGroup}>
              <label htmlFor="review-author">Your name</label>
              <input
                id="review-author"
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g. Camila López"
                maxLength={50}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label>Rating</label>
              <div className={styles.starSelector}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className={styles.starBtn}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    aria-label={`Rate ${star} stars`}
                  >
                    <FontAwesomeIcon
                      icon={faStar}
                      className={
                        star <= (hoverRating || rating)
                          ? styles.starFilled
                          : styles.starEmpty
                      }
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label htmlFor="review-comment">Your review</label>
            <textarea
              ref={textareaRef}
              id="review-comment"
              rows="2"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us what you liked about your order..."
              maxLength={MAX_REVIEW_CHARS}
            />
            <span
              className={`${styles.wordCounter} ${
                comment.length >= MAX_REVIEW_CHARS
                  ? styles.wordCounterLimit
                  : ""
              }`}
            >
              {comment.length} / {MAX_REVIEW_CHARS} characters
            </span>
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={submitting}
          >
            {submitting ? "Sending..." : "Submit review"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Reviews;
