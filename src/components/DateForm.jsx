import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import "./DateForm.css";

function DateForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !date) {
      alert("الرجاء إدخال العنوان والتاريخ");
      return;
    }

    onAdd({
      title: title.trim(),
      date: date,
    });

    setTitle("");
    setDate("");
  };

  return (
    <form className="date-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="أدخل العنوان..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="form-input"
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="form-input"
      />
      <button type="submit" className="btn btn-primary">
        <FaPlus /> إضافة
      </button>
    </form>
  );
}

export default DateForm;
