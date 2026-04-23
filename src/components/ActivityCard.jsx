const ActivityCard = ({ activity }) => {
  const activityDate = new Date(activity.date);
  const formattedDate = activityDate.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div 
        className="activity-card"
        style={{
          background: 'white',
          borderRadius: '10px',
          overflow: 'hidden',
          boxShadow: '0 3px 15px rgba(0,0,0,0.1)',
          transition: 'all 0.3s ease'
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
          className="activity-icon"
          style={{
            fontSize: '3rem',
            color: '#3498db',
            textAlign: 'center',
            padding: '20px'
          }}
        >
          <i className={`bi ${activity.icon}`}></i>
        </div>
        <div className="activity-content" style={{ padding: '20px' }}>
          <h4>{activity.title}</h4>
          <p>{activity.description}</p>
          <div 
            className="d-flex justify-content-between align-items-center mt-3"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '1rem'
            }}
          >
            <span 
              className="badge bg-success"
              style={{
                background: '#28a745',
                color: 'white',
                padding: '0.25rem 0.5rem',
                fontSize: '0.75rem',
                borderRadius: '0.25rem'
              }}
            >
              {activity.count} Programs
            </span>
            <small className="text-muted" style={{ color: '#7f8c8d' }}>
              Last: {formattedDate}
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivityCard;
