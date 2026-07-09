// src/App.jsx
import { useState, useEffect } from "react";
import BookList from "./components/BookList";
import AddBookForm from "./components/AddBookForm";
import FilterBar from "./components/FilterBar";
import "./App.css";

const API_BASE = "http://localhost:3001/books";

function App() {
  const [books, setBooks] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    const fetchBooks = async () => {
      setIsLoading(true);
      setError(null);
      try {
        // Introduce delay to simulate loading state
        await new Promise((resolve) => setTimeout(resolve, 2000));

        const response = await fetch(API_BASE, { signal });
        if (!response.ok) {
          throw new Error(
            `Failed to load books: server returned ${response.status}`,
          );
        }
        const data = await response.json();
        setBooks(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchBooks();

    return () => {
      controller.abort();
    };
  }, []);

  const filteredBooks = books.filter((book) => {
    if (statusFilter === "all") return true;
    return book.status === statusFilter;
  });

  // Handle adding a new book entity via POST
  const handleAddBook = async (newBookData) => {
    setIsSubmitting(true);
    try {
      const response = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBookData),
      });

      if (!response.ok) {
        throw new Error(`Failed to create book resource: ${response.status}`);
      }

      const savedBook = await response.json();
      setBooks((prevBooks) => [...prevBooks, savedBook]);
    } catch (err) {
      alert(err.message);
      throw err; // Forward error back to form to prevent input reset on failure
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle deleting a book entity via DELETE
  const handleDeleteBook = async (bookId) => {
    setDeletingId(bookId);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const response = await fetch(`${API_BASE}/${bookId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Failed to remove book resource: ${response.status}`);
      }

      setBooks((prevBooks) => prevBooks.filter((book) => book.id !== bookId));
    } catch (err) {
      alert(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  // Add the PATCH request status handler
  const handleUpdateBookStatus = async (bookId, newStatus) => {
    try {
      const response = await fetch(`${API_BASE}/${bookId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        throw new Error(`Failed to update book status: ${response.status}`);
      }

      const updatedBook = await response.json();

      // Map through state safely and swap out the single modified element reference
      setBooks((prevBooks) =>
        prevBooks.map((book) => (book.id === bookId ? updatedBook : book)),
      );
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>📚 Bookshelf Tracker</h1>
      </header>

      <main className="layout-grid">
        <section className="list-section">
          <FilterBar
            currentFilter={statusFilter}
            onFilterChange={setStatusFilter}
          />

          {isLoading && <div className="loading-state">Loading books...</div>}

          {error && <div className="error-state">⚠️ Error: {error}</div>}

          {!isLoading && !error && (
            <BookList
              books={filteredBooks}
              onDelete={handleDeleteBook}
              onUpdateStatus={handleUpdateBookStatus}
              deletingId={deletingId}
            />
          )}
        </section>

        <section className="form-section">
          <AddBookForm onAdd={handleAddBook} isSubmitting={isSubmitting} />
        </section>
      </main>
    </div>
  );
}

export default App;
