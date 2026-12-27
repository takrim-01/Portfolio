import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import '../styles/navbar.css';
import ThemeToggle from './ThemeToggle.jsx';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener('keydown', handleEscape);

        return () => {
            window.removeEventListener('keydown', handleEscape);
        };
    }, []);

    return (
        <header className="navbar">

            {/* Personal wordmark */}
            <a href={import.meta.env.BASE_URL} className="navbar-brand">
                <span className="navbar-brand-name">
                    Takreem<span className="navbar-brand-dot">.</span>
                </span>

                <span className="navbar-brand-subtitle">
                    PERSONAL ARCHIVE
                </span>
            </a>

            {/* Navigation controls */}
            <div className="navbar-controls">

                {/* Navigation links */}
                <nav
                    id="primary-navigation"
                    aria-label="Main navigation"
                    className={`navbar-links ${isMenuOpen ? 'open' : ''}`}
                >
                    <a href="#work" onClick={closeMenu}>
                        <span className="navbar-link-text">WORK</span>
                    </a>

                    <a href="#about" onClick={closeMenu}>
                        <span className="navbar-link-text">ABOUT</span>
                    </a>

                    <a href="#contact" onClick={closeMenu}>
                        <span className="navbar-link-text">CONTACT</span>
                    </a>
                </nav>

                {/* Theme toggle */}
                <ThemeToggle />

                {/* Mobile menu button */}
                <button
                    type="button"
                    className="navbar-menu-toggle"
                    aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls="primary-navigation"
                    onClick={() => setIsMenuOpen(previous => !previous)}
                >
                    {isMenuOpen ? (
                        <X size={24} strokeWidth={1.5} />
                    ) : (
                        <Menu size={24} strokeWidth={1.5} />
                    )}
                </button>

            </div>
        </header>
    );
}

export default Navbar;