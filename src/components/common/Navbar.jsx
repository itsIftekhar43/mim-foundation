import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 shadow-lg">
      {/* Gradient Background Header */}
      <div className="bg-gradient-to-r from-slate-800 via-blue-900 to-slate-800">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform duration-300">
                <i className="bi bi-heart-fill text-white text-2xl"></i>
              </div>
              <div>
                <div className="text-2xl font-bold text-white uppercase tracking-wide">Nonprofit</div>
                <div className="text-sm font-semibold text-orange-400 uppercase tracking-wider">Digital Mentor</div>
              </div>
            </Link>

            {/* Navigation Tabs */}
            <nav className="flex items-center gap-2">
              <Link 
                to="/" 
                className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-300 ${
                  isActive('/') 
                    ? 'bg-white text-slate-800 shadow-md' 
                    : 'text-white hover:bg-white/10 hover:text-orange-400'
                }`}
              >
                Home
              </Link>
              <Link 
                to="/about" 
                className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-300 ${
                  isActive('/about') 
                    ? 'bg-white text-slate-800 shadow-md' 
                    : 'text-white hover:bg-white/10 hover:text-orange-400'
                }`}
              >
                About Us
              </Link>
              <Link 
                to="/events/upcoming" 
                className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-300 ${
                  isActive('/events/upcoming') 
                    ? 'bg-white text-slate-800 shadow-md' 
                    : 'text-white hover:bg-white/10 hover:text-orange-400'
                }`}
              >
                Upcoming Events
              </Link>
              <Link 
                to="/events/previous" 
                className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-300 ${
                  isActive('/events/previous') 
                    ? 'bg-white text-slate-800 shadow-md' 
                    : 'text-white hover:bg-white/10 hover:text-orange-400'
                }`}
              >
                Previous Events
              </Link>
              <Link 
                to="/partners" 
                className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-300 ${
                  isActive('/partners') 
                    ? 'bg-white text-slate-800 shadow-md' 
                    : 'text-white hover:bg-white/10 hover:text-orange-400'
                }`}
              >
                Partners
              </Link>
              <Link 
                to="/activities" 
                className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-300 ${
                  isActive('/activities') 
                    ? 'bg-white text-slate-800 shadow-md' 
                    : 'text-white hover:bg-white/10 hover:text-orange-400'
                }`}
              >
                Activities
              </Link>
              <Link 
                to="/donate" 
                className="ml-3 px-7 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl hover:from-orange-600 hover:to-orange-700 transform hover:scale-105 transition-all duration-300"
              >
                Donate
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;