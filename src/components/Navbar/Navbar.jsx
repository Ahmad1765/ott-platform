import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Bell, User } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ searchQuery, setSearchQuery }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-left">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h1 className="logo">NETFLIX</h1>
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/tvshows">TV Shows</Link></li>
          <li><Link to="/movies">Movies</Link></li>
          <li><Link to="/">New & Popular</Link></li>
          <li><Link to="/">My List</Link></li>
        </ul>
      </div>

      <div className="navbar-right">
        <div className={`search-box ${isSearchOpen || searchQuery ? 'open' : ''}`}>
          <Search 
            className="icon search-icon" 
            onClick={() => setIsSearchOpen(!isSearchOpen)} 
          />
          <input 
            type="text" 
            placeholder="Titles, people, genres" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Bell className="icon" />
        <div className="profile-menu">
          <User className="icon" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
