import { useState, useEffect } from 'react';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container">
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>
          Komal
        </a>
        
        <div className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          ☰
        </div>
        
        <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('hero'); }}>Home</a>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>Services</a>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }}>About me</a>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('portfolio'); }}>Projects</a>
          <a href="#" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Contact me</a>
          <a href="#" className="hire-me-btn" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>Hire Me</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;