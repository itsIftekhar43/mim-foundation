import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      {/* Header */}
      <header className="header" style={{
        background: 'linear-gradient(135deg, #2c3e50, #3498db)',
        color: 'white',
        padding: '1rem 0',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-2 md:mb-0">
              <i className="bi bi-heart-fill text-2xl"></i>
              <span className="text-xl font-bold">Foundation Trust</span>
            </div>
            <div className="header-contact text-sm">
              <span className="me-3">
                <i className="bi bi-telephone"></i> +1 234 567 8900
              </span>
              <span>
                <i className="bi bi-envelope"></i> info@foundation.org
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4">
        <ul className="nav nav-tabs" id="mainTabs" role="tablist" style={{
          border: 'none',
          background: 'white',
          padding: '0',
          margin: '20px 0 0 0',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
          display: 'flex',
          listStyle: 'none'
        }}>
          <li className="nav-item">
            <Link 
              to="/" 
              className="nav-link"
              style={{
                border: 'none',
                color: '#2c3e50',
                padding: '15px 25px',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                borderRadius: '0',
                position: 'relative',
                textDecoration: 'none'
              }}
            >
              <i className="bi bi-house-door me-2"></i> Home
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/events/upcoming" 
              className="nav-link"
              style={{
                border: 'none',
                color: '#2c3e50',
                padding: '15px 25px',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                borderRadius: '0',
                position: 'relative',
                textDecoration: 'none'
              }}
            >
              <i className="bi bi-calendar-event me-2"></i> Upcoming Events
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/events/previous" 
              className="nav-link"
              style={{
                border: 'none',
                color: '#2c3e50',
                padding: '15px 25px',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                borderRadius: '0',
                position: 'relative',
                textDecoration: 'none'
              }}
            >
              <i className="bi bi-clock-history me-2"></i> Previous Events
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/partners" 
              className="nav-link"
              style={{
                border: 'none',
                color: '#2c3e50',
                padding: '15px 25px',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                borderRadius: '0',
                position: 'relative',
                textDecoration: 'none'
              }}
            >
              <i className="bi bi-people me-2"></i> Partners
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/activities" 
              className="nav-link"
              style={{
                border: 'none',
                color: '#2c3e50',
                padding: '15px 25px',
                fontWeight: '500',
                transition: 'all 0.3s ease',
                borderRadius: '0',
                position: 'relative',
                textDecoration: 'none'
              }}
            >
              <i className="bi bi-activity me-2"></i> Activities
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;