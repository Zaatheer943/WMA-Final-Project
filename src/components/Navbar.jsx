import { useState, useEffect } from 'react';

function Navbar({ setActive, active, darkMode, setDarkMode, addNotification }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle navigation with animation
  const handleNavigation = (page) => {
    setActive(page);
    setMobileMenuOpen(false);
    
    // Add ripple effect
    const ripple = document.createElement('div');
    ripple.className = 'ripple';
    document.body.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  };

  // Toggle dark mode with animation
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    
    // Add transition effect
    document.body.style.transition = 'background-color 0.3s ease';
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', shortcut: 'Ctrl+1' },
    { id: 'add', label: 'Add Student', icon: '➕', shortcut: 'Ctrl+2' },
    { id: 'list', label: 'Student List', icon: '📋', shortcut: 'Ctrl+3' }
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''} ${darkMode ? 'dark' : ''}`}>
      <div className="navbar-brand">
        <h1 className="brand-title">
          <img src="/photos/icst-logo.jpg" alt="ICST Logo" className="brand-logo" />
          ICST Hostel Management
        </h1>
      </div>

      {/* Desktop Navigation */}
      <ul className="nav-links desktop-nav">
        {navItems.map(item => (
          <li key={item.id} className="nav-item">
            <button
              onClick={() => handleNavigation(item.id)}
              className={`nav-link ${active === item.id ? 'active' : ''}`}
              title={item.shortcut}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-text">{item.label}</span>
              {active === item.id && <span className="nav-indicator" />}
            </button>
          </li>
        ))}
      </ul>

      {/* Action Buttons */}
      <div className="navbar-actions">
        <button
          onClick={toggleDarkMode}
          className="dark-mode-toggle"
          title="Toggle Dark Mode (Ctrl+D)"
        >
          <span className="theme-icon">{darkMode ? '🌙' : '☀️'}</span>
          <span className="theme-text">{darkMode ? 'Dark' : 'Light'}</span>
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="mobile-menu-toggle"
        >
          <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          {navItems.map(item => (
            <li key={item.id}>
              <button
                onClick={() => handleNavigation(item.id)}
                className={`mobile-nav-link ${active === item.id ? 'active' : ''}`}
              >
                <span className="mobile-nav-icon">{item.icon}</span>
                <span className="mobile-nav-text">{item.label}</span>
                <span className="mobile-nav-shortcut">{item.shortcut}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
