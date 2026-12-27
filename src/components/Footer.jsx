import '../styles/footer.css';
import { ArrowUpRight } from 'lucide-react';

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-container">

                <p className="footer-eyebrow">
                    04 / STAY IN TOUCH
                </p>

                <div className="footer-main">

                    {/* Left — Connection statement */}
                    <div className="footer-intro">

                        <h2 className="footer-title">

                            <span>
                                Good things begin
                            </span>

                            <span className="footer-title-expressive">
                                with a conversation.
                            </span>

                        </h2>

                    </div>

                    {/* Right — Navigation links */}
                    <nav
                        className="footer-links"
                        aria-label="Footer navigation"
                    >

                        <a
                            href="https://github.com/takrim-01"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-link"
                        >
                            GitHub
                            <ArrowUpRight
                                size={16}
                                strokeWidth={1.5}
                            />
                        </a>

                        <a
                            href="#/connect"
                            className="footer-link"
                        >
                            Let's Talk
                            <ArrowUpRight
                                size={16}
                                strokeWidth={1.5}
                            />
                        </a>

                    </nav>

                </div>

                {/* Bottom — Copyright */}
                <div className="footer-bottom">

                    <p>
                        © {new Date().getFullYear()} Takreem.
                    </p>

                    <p>
                        Built with curiosity.
                    </p>

                </div>

            </div>

        </footer>
    );
}

export default Footer;