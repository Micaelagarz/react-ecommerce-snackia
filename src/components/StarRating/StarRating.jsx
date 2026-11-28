import styles from "./StarRating.module.css";

export const StarIcon = ({ className = "", outlined = false }) => (
  <svg
    viewBox="0 0 24 24"
    fill={outlined ? "none" : "currentColor"}
    stroke={outlined ? "currentColor" : "none"}
    strokeWidth={outlined ? "1.7" : undefined}
    strokeLinejoin="round"
    aria-hidden="true"
    className={`${styles.starSvg} ${className}`}
  >
    <polygon points="12 1.5 14.47 8.8 22.2 8.8 15.95 13.35 18.35 20.65 12 16.1 5.65 20.65 8.05 13.35 1.8 8.8 9.53 8.8" />
  </svg>
);

const StarRating = ({ rating = 0, reviewCount }) => {
  return (
    <div
      className={styles.starsContainer}
      aria-label={`${rating} out of 5 stars`}
    >
      <div className={styles.starsRow}>
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon
            key={star}
            className={
              star <= Math.round(rating) ? styles.starFilled : styles.starEmpty
            }
          />
        ))}
      </div>

      {reviewCount !== undefined && (
        <span className={styles.countText}>({reviewCount})</span>
      )}
    </div>
  );
};

export default StarRating;
