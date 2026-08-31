import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EventCard from "../components/EventCard";
import {
  getAllEvents,
  deleteEvent,
} from "../services/eventService";

function EventList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const loadEvents = async () => {
    try {
      setLoading(true);

      const response = await getAllEvents();

      setEvents(response.data.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteEvent(id);

      setEvents((previousEvents) =>
        previousEvents.filter((event) => event.id !== id)
      );
    } catch (err) {
      console.error(err);
      alert("Failed to delete event");
    }
  };

  const handleEdit = (id) => {
    navigate(`/events/edit/${id}`);
  };

  if (loading) {
    return <h2>Loading events...</h2>;
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Events</h1>

        <button onClick={() => navigate("/events/create")}>
          Create Event
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {events.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <div className="event-grid">
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default EventList;
