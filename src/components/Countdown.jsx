import React, { useState, useEffect } from "react";
import {
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
} from "date-fns";
import { useNotification } from "../hooks/useNotification";
import "./Countdown.css";

function Countdown({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(null);
  const [status, setStatus] = useState("");
  const { requestPermission, showNotification } = useNotification();

  useEffect(() => {
    requestPermission();
  }, []);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date();
      const target = new Date(targetDate);

      if (target < now) {
        setStatus("past");
        setTimeLeft(null);
        return;
      }

      const days = differenceInDays(target, now);
      const hours = differenceInHours(target, now) % 24;
      const minutes = differenceInMinutes(target, now) % 60;

      setTimeLeft({ days, hours, minutes });
      setStatus("upcoming");

      // إشعار عندما يبقى يوم واحد
      if (days === 1 && hours === 0 && minutes === 0) {
        showNotification("تذكير", "بقي يوم واحد على الموعد!");
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 60000); // تحديث كل دقيقة

    return () => clearInterval(timer);
  }, [targetDate]);

  if (status === "past") {
    return <div className="countdown past">📅 انتهى الموعد</div>;
  }

  if (!timeLeft) return null;

  return (
    <div className="countdown">
      <span className="countdown-item">
        <span className="countdown-number">{timeLeft.days}</span>
        <span className="countdown-label">يوم</span>
      </span>
      <span className="countdown-item">
        <span className="countdown-number">{timeLeft.hours}</span>
        <span className="countdown-label">ساعة</span>
      </span>
      <span className="countdown-item">
        <span className="countdown-number">{timeLeft.minutes}</span>
        <span className="countdown-label">دقيقة</span>
      </span>
    </div>
  );
}

export default Countdown;
