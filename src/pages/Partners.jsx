import { useState, useEffect } from 'react';
import { getPartners } from "../services/partnerService";
import PartnerCard from "../components/PartnerCard";

const Partners = () => {
  const [partners, setPartners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPartners = async () => {
      try {
        setLoading(true);
        const partnersData = await getPartners();
        setPartners(partnersData);
      } catch (err) {
        console.error('Error fetching partners:', err);
        setError('Failed to load partners');
      } finally {
        setLoading(false);
      }
    };

    fetchPartners();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading partners...</p>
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
        Our Partners
      </h2>
      
      {partners.length === 0 ? (
        <div className="col-12">
          <div className="text-center py-5">
            <i className="bi bi-people" style={{ fontSize: '3rem', color: '#ccc' }}></i>
            <p className="text-muted mt-3">No partners found</p>
          </div>
        </div>
      ) : (
        <div className="row">
          {partners.map(partner => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Partners;