import { useState, useEffect } from 'react';
import Carousel from "../components/Carousel";
import StatsCounter from "../components/StatsCounter";
import ActivityCard from "../components/ActivityCard";
import { getActivities } from "../services/activityService";
import logo from "../assets/mim-foundation-logo.jpg";

const Home = () => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        setLoading(true);
        const activitiesData = await getActivities();
        // Show only first 3 activities on home page
        setActivities(activitiesData.slice(0, 3));
      } catch (err) {
        console.error('Error fetching activities:', err);
        setError('Failed to load activities');
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  return (
    <div className="container mx-auto px-4 mt-8">
      {/* Image Carousel */}
      <Carousel />

      {/* Mission Section */}
      <div 
        className="modern-section"
        style={{
          background: 'var(--bg-card)',
          padding: '40px',
          borderRadius: '10px',
          margin: '30px 0'
        }}
      >
        <div className="row">
          <div className="col-lg-12">
            <h2 className="text-center mb-4" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
              Our Mission
            </h2>
            <p className="lead text-center" style={{ fontSize: '1.25rem', fontWeight: '300' }}>
              Foundation Trust is dedicated to creating positive change in communities through 
              healthcare, education, food security, and social empowerment initiatives. 
              We believe in building a better future for everyone through compassion, 
              collaboration, and sustainable action.
            </p>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <StatsCounter />

      {/* Activities Preview */}
      <div className="py-12">
        <h2 className="text-center mb-6" style={{ fontSize: '2rem', fontWeight: 'bold' }}>
          Our Activities
        </h2>

        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading activities...</p>
          </div>
        ) : error ? (
          <div className="text-center py-5">
            <i className="bi bi-exclamation-triangle" style={{ fontSize: '3rem', color: '#dc3545' }}></i>
            <p className="text-danger mt-3">{error}</p>
          </div>
        ) : activities.length === 0 ? (
          <div className="text-center py-5">
            <i className="bi bi-activity" style={{ fontSize: '3rem', color: '#ccc' }}></i>
            <p className="text-muted mt-3">No activities found</p>
          </div>
        ) : (
          <div className="row">
            {activities.map(activity => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;