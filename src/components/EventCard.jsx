const EventCard = ({ event }) => {
  const eventDate = new Date(event.date);
  const formattedDate = eventDate.toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  });

  const showEventDetails = () => {
    alert(`Event Details:\n\nTitle: ${event.title}\nDate: ${event.date}\nLocation: ${event.location}\n\n${event.description}`);
  };

  return (
    <div className="col-lg-4 col-md-6 px-3 mb-6">
      <div className="modern-card group bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 h-full border border-primary-200 hover:border-primary-400">
        <div className="relative h-48 overflow-hidden">
          <img 
            src={event.image} 
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="absolute top-4 left-4">
            <span className="px-4 py-1.5 bg-accent-500 text-white text-xs font-bold rounded-full shadow-lg">
              {formattedDate}
            </span>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-primary-700 transition-colors duration-200">
            {event.title}
          </h3>
          <div className="flex items-center text-slate-600 text-sm mb-3">
            <svg className="w-4 h-4 mr-2 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {event.location}
          </div>
          <p className="text-slate-700 text-sm mb-4 line-clamp-2">{event.description}</p>
          <button 
            className="w-full px-4 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg text-sm font-bold transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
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
