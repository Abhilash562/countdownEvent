import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import EventForm from "../components/EventForm";

import {
  getEventById,
  updateEvent,
} from "../services/eventService";

function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const response = await getEventById(id);

        setEvent(response.data);
      } catch (err) {
        console.error(err);

        alert("Failed to load event");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [id, navigate]);

  const handleUpdate = async (eventData) => {
    try {
      await updateEvent(id, eventData);

      alert("Event updated successfully!");

      navigate("/");
    } catch (err) {
      console.error(err);

      alert("Failed to update event");
    }
  };

  if (loading) {
    return <h2>Loading event...</h2>;
  }

  if (!event) {
    return <h2>Event not found</h2>;
  }

  return (
    <div className="container">
      <h1>Edit Event</h1>

      <EventForm
        initialData={event}
        onSubmit={handleUpdate}
        buttonText="Update Event"
      />
    </div>
  );
}

export default EditEvent;