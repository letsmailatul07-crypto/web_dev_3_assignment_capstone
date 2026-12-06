import { Link } from 'react-router-dom';
import { formatDate, getEventImage, money } from '../utils';

export default function EventCard({ event }) {
  const soldOut = event.seatsLeft === 0;
  return (
    <Link to={`/events/${event._id}`} className="event-card">
      <div className="event-card__img" style={{ backgroundImage: `url(${getEventImage(event)})` }}>
        <span className="chip chip--overlay">{event.category}</span>
      </div>
      <div className="event-card__body">
        <h3>{event.title}</h3>
        <p className="muted">{formatDate(event.date)}</p>
        <p className="muted">{event.venue}, {event.city}</p>
        <div className="event-card__foot">
          <strong>{money(event.price)}</strong>
          {soldOut ? <span className="badge badge--danger">Sold out</span> : <span className="badge badge--ok">{event.seatsLeft} seats left</span>}
        </div>
      </div>
    </Link>
  );
}
