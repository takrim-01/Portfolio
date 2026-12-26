import '../styles/hero.css';
import PythonAnimation from '../components/PythonAnimation.jsx';

function Hero() {
  return (
    <section className="hero">
          <div className="hero-intro">
              <p className="hero-eyebrow">FOREVER A LEARNER</p>
              <h1 className="hero-title">
                  <span className="hero-title-primary">I seek to understand.</span>
                  <span className="hero-title-expressive">I live to create.</span>
              </h1>
              <p className="hero-description">- To me, technology is a medium for exploring curiosity, understanding intelligence, and bringing imagination into reality.</p>
          </div>
          <div className="hero-ai">
                <PythonAnimation />
            </div>
    </section>
  )
}

export default Hero