const ActivityCard = ({ activity }) => {
  const activityDate = new Date(activity.date);
  const formattedDate = activityDate.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  });

  return (
    <div className="col-lg-4 col-md-6 px-3 mb-6">
      <div className="modern-card group bg-gradient-to-br from-primary-50 via-accent-50 to-warm-50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 h-full border-2 border-primary-200 hover:border-primary-400">
        <div className="relative p-6 bg-gradient-to-br from-primary-100 via-accent-100 to-warm-100">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-600 via-accent-500 to-warm-500 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
            <i className={`bi ${activity.icon} text-white text-2xl`}></i>
          </div>
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-gradient-to-r from-accent-500 to-accent-600 text-white text-xs font-bold rounded-full shadow-lg">
              {activity.count} Programs
            </span>
          </div>
        </div>
        <div className="p-6 bg-gradient-to-br from-white/90 to-white/70 backdrop-blur-sm">
          <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-700 transition-colors duration-200">
            {activity.title}
          </h4>
          <p className="text-slate-700 text-sm mb-4 leading-relaxed line-clamp-2">{activity.description}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center text-slate-600 text-xs">
              <svg className="w-4 h-4 mr-1 text-accent-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Last: {formattedDate}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ActivityCard;
