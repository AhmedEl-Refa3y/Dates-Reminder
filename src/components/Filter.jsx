import React from "react";
import "./Filter.css";

function Filter({ currentFilter, onFilterChange }) {
  return (
    <div className="filter">
      <button
        className={`filter-btn ${currentFilter === "all" ? "active" : ""}`}
        onClick={() => onFilterChange("all")}
      >
        الكل
      </button>
      <button
        className={`filter-btn ${currentFilter === "upcoming" ? "active" : ""}`}
        onClick={() => onFilterChange("upcoming")}
      >
        القادمة
      </button>
      <button
        className={`filter-btn ${currentFilter === "past" ? "active" : ""}`}
        onClick={() => onFilterChange("past")}
      >
        المنتهية
      </button>
    </div>
  );
}

export default Filter;
