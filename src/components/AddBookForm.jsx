import { useState } from "react";
import PropTypes from "prop-types";
import styles from "./AddBookForm.module.css";

export default function AddBookForm({ onAdd, isSubmitting }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    status: "to-read",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.author.trim()) return;

    try {
      await onAdd({
        title: form.title,
        author: form.author,
        status: form.status,
      });

      setForm({ title: "", author: "", status: "to-read" });
    } catch (err) {
      console.error("Form submission failed to settle:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.addBookForm}>
      <h2>Add a New Book</h2>
      
      <div className={styles.formGroup}>
        <label htmlFor="title">Book Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={form.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="author">Author</label>
        <input
          id="author"
          name="author"
          type="text"
          value={form.author}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="status">Reading Status</label>
        <select id="status" name="status" value={form.status} onChange={handleChange}>
          <option value="to-read">To Read</option>
          <option value="reading">Reading</option>
          <option value="finished">Finished</option>
        </select>
      </div>

      <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
        {isSubmitting ? "Adding..." : "Add to Bookshelf"}
      </button>
    </form>
  );
}

AddBookForm.propTypes = {
  onAdd: PropTypes.func.isRequired,
  isSubmitting: PropTypes.bool.isRequired,
};