import React, { useState, useEffect } from "react";
import DateForm from "./components/DateForm";
import DateList from "./components/DateList";
import Filter from "./components/Filter";
import DarkModeToggle from "./components/DarkModeToggle";
import useLocalStorage from "./hooks/useLocalStorage";
import { useTheme } from "./context/ThemeContext";
import { FaCalendarAlt } from "react-icons/fa";
import "./App.css";

function App() {
  const [dates, setDates] = useLocalStorage("dates", []);
  const [filter, setFilter] = useState("all");
  const { darkMode } = useTheme();

  const addDate = (newDate) => {
    setDates([...dates, { ...newDate, id: Date.now() }]);
  };

  const deleteDate = (id) => {
    setDates(dates.filter((date) => date.id !== id));
  };

  const filteredDates = dates.filter((date) => {
    const today = new Date();
    const eventDate = new Date(date.date);

    if (filter === "upcoming") {
      return eventDate >= today;
    } else if (filter === "past") {
      return eventDate < today;
    }
    return true;
  });

  return (
    <div className={`app ${darkMode ? "dark-mode" : ""}`}>
      <div className="container">
        <header>
          <div className="header-content">
            <h1>
              <FaCalendarAlt className="icon" />
              Dates Reminder
            </h1>
            <DarkModeToggle />
          </div>
        </header>

        <main>
          <DateForm onAdd={addDate} />
          <Filter currentFilter={filter} onFilterChange={setFilter} />
          <DateList dates={filteredDates} onDelete={deleteDate} />
        </main>
      </div>
    </div>
  );
}

export default App;
