import { useState, useEffect } from 'react';
import { getUpcomingEvents } from "../services/eventService";
import EventCard from "../components/EventCard";

const UpcomingEvents = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        setLoading(true);
        const events = await getUpcomingEvents();
        setUpcomingEvents(events);
      } catch (err) {
        console.error('Error fetching upcoming events:', err);
        setError('Failed to load upcoming events');
      } finally {
        setLoading(false);
      }
    };

    fetchUpcomingEvents();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading upcoming events...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4">
        <div className="text-center py-5">
          <i className="bi bi-exclamation-triangle" style={{ fontSize: '3rem', color: '#dc3545' }}></i>
          <p className="text-danger mt-3">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4">
      <h2 className="mb-4" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
        Upcoming Events
      </h2>
      
      {upcomingEvents.length === 0 ? (
        <div className="col-12">
          <div className="text-center py-5">
            <i 
              className="bi bi-calendar-x" 
              style={{ 
                fontSize: '3rem', 
                color: '#ccc' 
              }}
            ></i>
            <p className="text-muted mt-3">No upcoming events found</p>
          </div>
        </div>
      ) : (
        <div className="row">
          {upcomingEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UpcomingEvents;