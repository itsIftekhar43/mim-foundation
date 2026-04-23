import { useState, useEffect } from 'react';
import { getActivities } from "../services/activityService";
import ActivityCard from "../components/ActivityCard";

const Activities = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setLoading(true);
        const activitiesData = await getActivities();
        setActivities(activitiesData);
      } catch (err) {
        console.error('Error fetching activities:', err);
        setError('Failed to load activities');
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading activities...</p>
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
        Our Activities
      </h2>
      
      {activities.length === 0 ? (
        <div className="col-12">
          <div className="text-center py-5">
            <i className="bi bi-activity" style={{ fontSize: '3rem', color: '#ccc' }}></i>
            <p className="text-muted mt-3">No activities found</p>
          </div>
        </div>
      ) : (
        <div className="row">
          {activities.map(activity => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Activities;