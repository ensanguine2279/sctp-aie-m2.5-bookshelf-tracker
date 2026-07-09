// src/components/BookList.jsx
import PropTypes from "prop-types";
import BookCard from "./BookCard";

export default function BookList({
  books,
  onDelete,
  onUpdateStatus,
  deletingId,
}) {
  if (books.length === 0) {
    return <p className="empty-state">No books yet. Add one below!</p>;
  }

  return (
    <div className="book-list-grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onDelete={onDelete}
          onUpdateStatus={onUpdateStatus}
          deletingId={deletingId}
        />
      ))}
    </div>
  );
}

BookList.propTypes = {
  books: PropTypes.array.isRequired,
  onDelete: PropTypes.func.isRequired,
  onUpdateStatus: PropTypes.func.isRequired,
  deletingId: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
};
