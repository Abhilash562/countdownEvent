import { useNavigate } from "react-router-dom";
import EventForm from "../components/EventForm";
import { createEvent } from "../services/eventService";

function CreateEvent() {
  const navigate = useNavigate();

  const handleCreate = async (eventData) => {
    try {
      await createEvent(eventData);

      alert("Event created successfully!");

      navigate("/");
    } catch (err) {
      console.error(err);

      alert("Failed to create event");
    }
  };

  return (
    <div className="container">
      <h1>Create Event</h1>

      <EventForm
        onSubmit={handleCreate}
        buttonText="Create Event"
      />
    </div>
  );
}

export default CreateEvent;