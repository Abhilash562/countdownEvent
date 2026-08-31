import { useState } from "react";

function EventForm({ initialData, onSubmit, buttonText }) {
  const [name, setName] = useState(initialData?.name || "");
  const [registrationDeadline, setRegistrationDeadline] = useState(
    initialData?.registrationDeadline
      ? initialData.registrationDeadline.slice(0, 16)
      : ""
  );

  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Event name is required");
      return;
    }

    if (!registrationDeadline) {
      setError("Registration deadline is required");
      return;
    }

    const selectedDate = new Date(registrationDeadline);
    const currentDate = new Date();

    if (selectedDate <= currentDate) {
      setError("Registration deadline must be in the future");
      return;
    }

    setError("");

    onSubmit({
      name,
      registrationDeadline: `${registrationDeadline}:00`,
    });
  };

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <div>
        <label>Event Name</label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter event name"
        />
      </div>

      <div>
        <label>Registration Deadline</label>

        <input
          type="datetime-local"
          value={registrationDeadline}
          onChange={(e) =>
            setRegistrationDeadline(e.target.value)
          }
        />
      </div>

      {error && <p className="error">{error}</p>}

      <button type="submit">
        {buttonText}
      </button>
    </form>
  );
}

export default EventForm;
