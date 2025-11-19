import React, { useState } from 'react';
import { Menu, X, Moon, Sun, Code2 } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="navbar navbar-expand-lg sticky-top bg-body-tertiary shadow-sm">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2 fw-bold" href="#">
          <Code2 className="text-primary" size={32} />
          <span>Harisaikumar</span>
        </a>

        <div className="d-flex align-items-center gap-2 order-lg-3">
             <button
                onClick={toggleTheme}
                className="btn btn-link nav-link p-2"
                aria-label="Toggle Dark Mode"
              >
                {isDark ? <Sun size={22} /> : <Moon size={22} />}
              </button>
             <button
              onClick={() => setIsOpen(!isOpen)}
              className="navbar-toggler border-0"
              type="button"
              aria-expanded={isOpen}
              aria-label="Toggle navigation"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.name}>
                <a
                  href={link.href}
                  className="nav-link fw-medium px-3"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;