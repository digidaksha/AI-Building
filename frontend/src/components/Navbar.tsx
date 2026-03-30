import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Add scroll to top on navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Future of Branding', path: '/future-of-branding' },
    { name: 'Scholarship', path: '/scholarship' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-3' : 'bg-white shadow-sm py-6'
      }`}
    >
      <div className="container-wide flex justify-between items-center">
        <Link to="/" className="flex items-center" onClick={closeMenu}>
          <div className="flex items-center">
            <img 
              src="/lovable-uploads/d80c8165-2817-4c5f-89e4-a77be28d1507.png" 
              alt="Digi Daksha Logo Symbol" 
              className="h-10 mr-2" // Adjusted from h-12 to h-10
            />
            <div className="flex flex-col">
              <h2 className="font-bebas text-3xl tracking-wider leading-none text-power">
                DIGIDAKSHA
              </h2>
              <p className="text-sm font-bold mt-1 text-action">
                Strategy is still human.
              </p>
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-montserrat font-medium hover:text-action transition-colors duration-300 ${
                location.pathname === link.path 
                  ? 'text-action' 
                  : 'text-power'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link to="/brand-audit" className="btn-primary">
            Brand Audit
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none text-power"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center">
              <img 
                src="/lovable-uploads/d80c8165-2817-4c5f-89e4-a77be28d1507.png" 
                alt="Digi Daksha Logo Symbol" 
                className="h-10 mr-2"
              />
              <div className="flex flex-col">
                <h2 className="font-bebas text-2xl tracking-wider leading-none text-power">
                  DIGIDAKSHA
                </h2>
                <p className="text-sm text-action font-bold mt-1">
                  Strategy is still human.
                </p>
              </div>
            </div>
            <button
              className="text-power focus:outline-none"
              onClick={toggleMenu}
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>
          <nav className="flex flex-col space-y-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-xl font-montserrat font-medium ${
                  location.pathname === link.path ? 'text-action' : 'text-power'
                }`}
                onClick={closeMenu}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/brand-audit"
              className="btn-primary text-center mt-8"
              onClick={closeMenu}
            >
              Book Your Brand Audit
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
