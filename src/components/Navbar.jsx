import '../styles/navbar.css';
import ThemeToggle from './ThemeToggle.jsx';

function Navbar() {
    return (
        <header className="navbar">
            <a href="/" className="	navbar-brand">Takreem</a>
            <nav className="navbar-links">
                <a href="#work">Work</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
                <ThemeToggle />
            </nav>
        </header>
    );
}

export default Navbar