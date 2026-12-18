import React from "react";
import Countdown from "./Countdown";
import { FaTrash, FaCalendar } from "react-icons/fa";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import "./DateItem.css";

function DateItem({ date, onDelete }) {
  const eventDate = new Date(date.date);
  const today = new Date();
  const isPast = eventDate < today;

  return (
    <div className={`date-item ${isPast ? "past" : ""}`}>
      <div className="date-info">
        <h3 className="date-title">{date.title}</h3>
        <div className="date-details">
          <FaCalendar className="date-icon" />
          <span>{format(eventDate, "dd MMMM yyyy", { locale: ar })}</span>
        </div>
        <Countdown targetDate={date.date} />
      </div>
      <button
        onClick={() => onDelete(date.id)}
        className="btn-delete"
        title="حذف"
      >
        <FaTrash />
      </button>
    </div>
  );
}

export default DateItem;
