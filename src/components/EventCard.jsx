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
    <div className="col-lg-4 col-md-6 px-3 mb-4">
      <div 
        className="event-card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 h-full"
      >
        <div className="event-image h-48 overflow-hidden">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="event-content p-5">
          <div className="event-date text-indigo-600 font-semibold text-sm mb-2">
            <i className="bi bi-calendar3"></i> {formattedDate}
          </div>
          <h3 className="event-title text-lg font-bold text-gray-900 mb-2">
            {event.title}
          </h3>
          <div className="event-location text-gray-500 text-sm mb-2">
            <i className="bi bi-geo-alt"></i> {event.location}
          </div>
          <p className="text-gray-600 mb-4">{event.description}</p>
          <button 
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 shadow-md hover:shadow-lg"
            onClick={showEventDetails}
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
