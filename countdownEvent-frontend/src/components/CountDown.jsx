import { useEffect, useState } from "react";

function Countdown({ deadline }) {
  const calculateTimeLeft = () => {
    const difference =
      new Date(deadline).getTime() - new Date().getTime();

    if (difference <= 0) {
      return null;
    }

    const days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
      (difference / 1000) % 60
    );

    return {
      days,
      hours,
      minutes,
      seconds,
    };
  };

  const [timeLeft, setTimeLeft] = useState(
    calculateTimeLeft()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();

      setTimeLeft(remaining);

      if (!remaining) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [deadline]);

  /* ========================================
     Registration Closed
  ======================================== */

  if (!timeLeft) {
    return (
      <div className="registration-closed">
        <div className="closed-icon">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M6 12.5L10 16.5L18 8.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="closed-content">
          <span className="closed-label">
            REGISTRATION STATUS
          </span>

          <h4>Registration Closed</h4>

          <p>
            Registration is no longer available for this event.
          </p>
        </div>
      </div>
    );
  }

  /* ========================================
     Registration Open
  ======================================== */

  return (
    <div className="countdown">
      <div className="countdown-header">
        <div className="countdown-indicator"></div>

        <h4>Registration closes in</h4>
      </div>

      <div className="countdown-time">
        <div className="time-box">
          <span className="time-value">
            {String(timeLeft.days).padStart(2, "0")}
          </span>
          <span className="time-label">Days</span>
        </div>

        <span className="separator">:</span>

        <div className="time-box">
          <span className="time-value">
            {String(timeLeft.hours).padStart(2, "0")}
          </span>
          <span className="time-label">Hours</span>
        </div>

        <span className="separator">:</span>

        <div className="time-box">
          <span className="time-value">
            {String(timeLeft.minutes).padStart(2, "0")}
          </span>
          <span className="time-label">Minutes</span>
        </div>

        <span className="separator">:</span>

        <div className="time-box">
          <span className="time-value">
            {String(timeLeft.seconds).padStart(2, "0")}
          </span>
          <span className="time-label">Seconds</span>
        </div>
      </div>
    </div>
  );
}

export default Countdown;