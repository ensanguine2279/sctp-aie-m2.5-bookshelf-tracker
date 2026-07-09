import PropTypes from "prop-types";
import styles from "./BookCard.module.css";

export default function BookCard({
  book,
  onDelete,
  onUpdateStatus,
  deletingId,
}) {
  const { id, title, author, status } = book;

  // Check if this specific card's unique database identity matches the state tracking lock
  const isDeleting = deletingId === id;

  return (
    <div className={styles.bookCard}>
      <div className={styles.bookCardContent}>
        <h3>{title}</h3>
        <p className={styles.authorText}>by {author}</p>
        <span className={`${styles.statusBadge} ${styles[`status-${status}`]}`}>
          {status === "to-read"
            ? "To Read"
            : status === "reading"
              ? "Reading"
              : "Finished"}
        </span>
      </div>
      <div>
        {/* Conditional Rendering: Only render if book is not completed yet */}
        {status !== "finished" && (
          <button
            type="button"
            className={styles.finishBtn}
            onClick={() => onUpdateStatus(id, "finished")}
            disabled={isDeleting} // Lock out changes while record is vanishing
          >
            ✓ Mark as finished
          </button>
        )}
        <button
          type="button"
          className={styles.deleteBtn}
          onClick={() => onDelete(id)}
          disabled={isDeleting} // Disables element click layer immediately
        >
          {/* Dynamically toggle the button text label */}
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}

BookCard.propTypes = {
  book: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    title: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    status: PropTypes.oneOf(["to-read", "reading", "finished"]).isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
  onUpdateStatus: PropTypes.func.isRequired,
  deletingId: PropTypes.oneOfType([PropTypes.string, PropTypes.number])
    .isRequired,
};
