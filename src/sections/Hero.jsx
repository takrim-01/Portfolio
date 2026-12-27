import '../styles/hero.css';
import RetroComputer from '../components/RetroComputer.jsx';
import { ArrowUpRight, Download } from 'lucide-react';

function Hero() {
    return (
        <section className="hero">
            <div className="hero-intro">

                {/* Eyebrow */}
                <p className="hero-eyebrow">
                    <span className="hero-eyebrow-indicator" />
                    FOREVER A LEARNER
                </p>

                {/* Main heading */}
                <h1 className="hero-title">
                    <span className="hero-title-primary">
                        I seek to understand.
                    </span>
                    <span className="hero-title-expressive">
                        I live to create.
                    </span>
                </h1>

                {/* Description */}
                <p className="hero-description">
                    - To me, technology is a medium for exploring curiosity,
                    understanding intelligence, and bringing imagination
                    into reality.
                </p>

                {/* Action links */}
                <div className="hero-actions">
                    <a href="#work" className="hero-action-primary">
                        Explore my work
                        <ArrowUpRight size={16} strokeWidth={1.5} />
                    </a>

                    <a
                        href={`${import.meta.env.BASE_URL}resume.pdf`}
                        className="hero-action-secondary"
                        download
                    >
                        Resume
                        <Download size={16} strokeWidth={1.5} />
                    </a>
                </div>

            </div>

            {/* Retro computer */}
            <div className="hero-ai">
                <RetroComputer />
            </div>
        </section>
    );
}

export default Hero;