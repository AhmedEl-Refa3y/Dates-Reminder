import React from "react";
import DateItem from "./DateItem";
import "./DateList.css";

function DateList({ dates, onDelete }) {
  if (dates.length === 0) {
    return (
      <div className="empty-state">
        <p>لا توجد تواريخ لعرضها</p>
      </div>
    );
  }

  return (
    <div className="date-list">
      {dates.map((date) => (
        <DateItem key={date.id} date={date} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default DateList;
