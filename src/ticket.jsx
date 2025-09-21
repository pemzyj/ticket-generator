import './ticket.css';

function Ticket({ ticketData, avatar }) {
  return (
    <div className="ticket-container">
      <div className="logo">
        <img src="/assets/images/logo-mark.svg" alt="Coding Conf Logo" />
      </div>

      <div className="text">
        <p>Congrats, {ticketData.fullname}! Your ticket is ready.</p>
        <p>
          We have emailed your ticket to {ticketData.email} and will send updates in the run-up to the event.
        </p>
      </div>

      <div className="badge-details">
        <div className="badge-title">
          <img src="/assets/images/icon-ticket.svg" alt="Event Icon" />
          <p>Coding Conf 2025</p>
          <p>
            {ticketData.date} / {ticketData.venue}
          </p>
        </div>

        <div className="attendee-info">
          {avatar && <img src={avatar} alt="Attendee Avatar" className="attendee-avatar" />}
          <p>{ticketData.fullname}</p>
          <p>{ticketData.github}</p>
        </div>
      </div>

      <div className="ticket-id">
        <p>Ticket ID: {ticketData.id}</p>
      </div>
    </div>
  );
}

export default Ticket;