import { Link, useLocation } from "react-router-dom";
import logo from "../../assets/mim-new-logo.png";

const Navbar = () => {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 shadow-lg bg-gradient-to-r from-primary-700 to-primary-800 border-b-2 border-primary-600">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img 
              src={logo} 
              alt="MIM Foundation Logo" 
              className="w-20 h-20 object-contain transform group-hover:scale-105 transition-all duration-300"
            />
          </Link>

          {/* Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-2">
            <Link 
              to="/" 
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
                isActive('/') 
                  ? 'bg-accent-500 text-white shadow-md ring-2 ring-accent-300' 
                  : 'text-white hover:text-primary-100 hover:bg-primary-600'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
                isActive('/about') 
                  ? 'bg-white text-primary-700 shadow-md' 
                  : 'text-white hover:text-primary-100 hover:bg-primary-600'
              }`}
            >
              About
            </Link>
            <Link 
              to="/events/upcoming" 
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
                isActive('/events/upcoming') 
                  ? 'bg-white text-primary-700 shadow-md' 
                  : 'text-white hover:text-primary-100 hover:bg-primary-600'
              }`}
            >
              Events
            </Link>
            <Link 
              to="/partners" 
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
                isActive('/partners') 
                  ? 'bg-white text-primary-700 shadow-md' 
                  : 'text-white hover:text-primary-100 hover:bg-primary-600'
              }`}
            >
              Partners
            </Link>
            <Link 
              to="/activities" 
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
                isActive('/activities') 
                  ? 'bg-white text-primary-700 shadow-md' 
                  : 'text-white hover:text-primary-100 hover:bg-primary-600'
              }`}
            >
              Activities
            </Link>
          </nav>

          {/* CTA Button */}
          <Link 
            to="/donate" 
            className="px-6 py-3 bg-gradient-to-r from-accent-400 to-accent-500 hover:from-accent-500 hover:to-accent-600 text-white rounded-lg font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-200 flex items-center gap-2 ring-2 ring-accent-300 ring-offset-2 ring-offset-primary-700"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            Donate Now
          </Link>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2 rounded-lg text-white hover:text-primary-100 hover:bg-primary-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;