const EventCard = ({ event }) => {
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  const showEventDetails = () => {
    alert(`Event Details:\n\nTitle: ${event.title}\nDate: ${event.date}\nLocation: ${event.location}\n\n${event.description}`);
  };

  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div 
        className="event-card"
        style={{
          background: 'white',
          borderRadius: '10px',
          overflow: 'hidden',
          boxShadow: '0 3px 15px rgba(0,0,0,0.1)',
          transition: 'all 0.3s ease',
          height: '100%'
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 5px 25px rgba(0,0,0,0.15)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 3px 15px rgba(0,0,0,0.1)';
        }}
      >
        <div 
          className="event-image"
          style={{
            height: '200px',
            overflow: 'hidden'
          }}
        >
          <img 
            src={event.image} 
            alt={event.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'scale(1.05)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'scale(1)';
            }}
          />
        </div>
        <div className="event-content" style={{ padding: '20px' }}>
          <div 
            className="event-date"
            style={{
              color: '#3498db',
              fontWeight: '600',
              fontSize: '0.9rem'
            }}
          >
            <i className="bi bi-calendar3"></i> {formattedDate}
          </div>
          <h3 
            className="event-title"
            style={{
              fontSize: '1.2rem',
              fontWeight: 'bold',
              margin: '10px 0',
              color: '#2c3e50'
            }}
          >
            {event.title}
          </h3>
          <div 
            className="event-location"
            style={{
              color: '#7f8c8d',
              fontSize: '0.9rem',
              marginBottom: '10px'
            }}
          >
            <i className="bi bi-geo-alt"></i> {event.location}
          </div>
          <p>{event.description}</p>
          <button 
            className="btn btn-primary btn-sm"
            onClick={showEventDetails}
            style={{
              background: '#3498db',
              borderColor: '#3498db',
              color: 'white',
              padding: '0.25rem 0.5rem',
              fontSize: '0.875rem',
              borderRadius: '0.25rem'
            }}
            onMouseOver={(e) => {
              e.target.style.background = '#2980b9';
            }}
            onMouseOut={(e) => {
              e.target.style.background = '#3498db';
            }}
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
