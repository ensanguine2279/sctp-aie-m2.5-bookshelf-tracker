// src/components/FilterBar.jsx
import PropTypes from "prop-types";
import styles from "./FilterBar.module.css";

export default function FilterBar({ currentFilter, onFilterChange }) {
  const filterOptions = ["all", "to-read", "reading", "finished"];

  return (
    <div className={styles.filterBar}>
      {filterOptions.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onFilterChange(option)}
          className={`${styles.filterBtn} ${currentFilter === option ? styles.active : ""}`}
        >
          {option === "all" ? "All Books" : option.replace("-", " ")}
        </button>
      ))}
    </div>
  );
}

FilterBar.propTypes = {
  currentFilter: PropTypes.oneOf(["all", "to-read", "reading", "finished"]).isRequired,
  onFilterChange: PropTypes.func.isRequired,
};