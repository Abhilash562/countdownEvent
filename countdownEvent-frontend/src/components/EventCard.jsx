import Countdown from "./CountDown";

function EventCard({ event, onDelete, onEdit }) {
  return (
    <div className="event-card">
      <h3>{event.name}</h3>

      <p>
        <strong>Registration Deadline:</strong>
        <br />
        {new Date(event.registrationDeadline).toLocaleString()}
      </p>

      <Countdown deadline={event.registrationDeadline} />

      <div className="button-group">
        <button onClick={() => onEdit(event.id)}>
          Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(event.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default EventCard;
