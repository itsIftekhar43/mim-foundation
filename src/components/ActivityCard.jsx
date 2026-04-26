const ActivityCard = ({ activity }) => {
  const activityDate = new Date(activity.date);
  const formattedDate = activityDate.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="col-lg-4 col-md-6 px-3 mb-4">
      <div 
        className="activity-card bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
      >
        <div className="activity-icon text-5xl text-indigo-600 text-center p-5">
          <i className={`bi ${activity.icon}`}></i>
        </div>
        <div className="activity-content p-5">
          <h4 className="text-lg font-bold text-gray-900 mb-3">{activity.title}</h4>
          <p className="text-gray-600 text-sm mb-4 leading-relaxed">{activity.description}</p>
          <div className="flex justify-between items-center mt-4">
            <span className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md">
              {activity.count} Programs
            </span>
            <small className="text-gray-500 text-xs">
              Last: {formattedDate}
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityCard;
