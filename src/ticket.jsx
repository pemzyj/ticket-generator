import './ticket.css';

function Ticket({ ticketData, avatar }) {
  // Function to handle ticket download/print
  const handlePrintTicket = () => {
    window.print();
  };

  // Function to handle sharing ticket (if Web Share API is supported)
  const handleShareTicket = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Coding Conf 2025 Ticket',
          text: `I'm attending Coding Conf 2025! 🎟️`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(
          `I'm attending Coding Conf 2025! 🎟️\nTicket ID: ${ticketData.id}\n${window.location.href}`
        );
        alert('Ticket details copied to clipboard!');
      } catch (error) {
        console.log('Error copying to clipboard:', error);
      }
    }
  };

  return (
    <div className="ticket-container" role="main" aria-label="Conference Ticket">
      <div className="logo">
        <img 
          src="/assets/images/logo-mark.svg" 
          alt="Coding Conf Logo" 
          width="80" 
          height="80"
        />
      </div>

      <div className="text">
        <p>Congrats, <span className="attendee-name">{ticketData.fullname}</span>! Your ticket is ready.</p>
        <p>
          We have emailed your ticket to <span className="attendee-email">{ticketData.email}</span> and will send updates in the run-up to the event.
        </p>
      </div>

      <div className="badge-details" role="region" aria-label="Event and Attendee Details">
        <div className="badge-title">
          <img 
            src="/assets/images/logo-mark.svg" 
            alt="Event Icon" 
            width="40" 
            height="40"
          />
          <p>Coding Conf 2025</p>
          <p>
            <time dateTime="2025-01-31">{ticketData.date}</time> / {ticketData.venue}
          </p>
        </div>

        <div className="attendee-info">
          {avatar ? (
            <img 
              src={avatar} 
              alt={`${ticketData.fullname}'s avatar`} 
              className="attendee-avatar"
              width="60"
              height="60"
            />
          ) : (
            <div className="attendee-avatar-placeholder" aria-label="No avatar uploaded">
              <img 
                src="/assets/images/icon-upload.svg" 
                alt="Default avatar" 
                width="30" 
                height="30"
                style={{ opacity: 0.5 }}
              />
            </div>
          )}
          <p>{ticketData.fullname}</p>
          <p>{ticketData.github}</p>
        </div>
      </div>

      <div className="ticket-id" role="region" aria-label="Ticket Identification">
        <p>Ticket ID: <span className="id-number">{ticketData.id}</span></p>
      </div>

      {/* Action buttons for ticket management */}
      <div className="ticket-actions" style={{ 
        marginTop: '25px', 
        display: 'flex', 
        gap: '15px', 
        justifyContent: 'center',
        flexWrap: 'wrap'
      }}>
        <button 
          onClick={handlePrintTicket}
          className="action-button print-button"
          aria-label="Print ticket"
          style={{
            padding: '12px 20px',
            backgroundColor: 'hsl(7, 71%, 60%)',
            color: 'white',
            border: 'none',
            borderRadius: '25px',
            fontFamily: 'MyFont, Inconsolata-Medium',
            fontWeight: '500',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = 'hsl(7, 71%, 50%)';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = 'hsl(7, 71%, 60%)';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          🖨️ Print Ticket
        </button>
        
        <button 
          onClick={handleShareTicket}
          className="action-button share-button"
          aria-label="Share ticket"
          style={{
            padding: '12px 20px',
            backgroundColor: 'transparent',
            color: 'hsl(7, 71%, 60%)',
            border: '2px solid hsl(7, 71%, 60%)',
            borderRadius: '25px',
            fontFamily: 'MyFont, Inconsolata-Medium',
            fontWeight: '500',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = 'hsl(7, 71%, 60%)';
            e.target.style.color = 'white';
            e.target.style.transform = 'translateY(-2px)';
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = 'transparent';
            e.target.style.color = 'hsl(7, 71%, 60%)';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          📤 Share Ticket
        </button>
      </div>

      {/* Additional ticket metadata */}
      <div className="ticket-metadata" style={{
        marginTop: '20px',
        fontSize: '12px',
        color: '#666',
        fontFamily: 'MyFont, Inconsolata-Regular',
        opacity: '0.8'
      }}>
        <p style={{ margin: '5px 0' }}>Generated on: {ticketData.generatedAt}</p>
        <p style={{ margin: '5px 0' }}>Keep this ticket safe - you'll need it for entry!</p>
      </div>
    </div>
  );
}

export default Ticket;