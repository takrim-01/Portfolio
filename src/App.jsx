import Navbar from './components/Navbar.jsx';
import Hero from './sections/Hero.jsx';
import Projects from './sections/Projects.jsx';
import Skills from './sections/Skills.jsx';
import Vision from './sections/Vision.jsx';
import Footer from './components/Footer.jsx';

function App() {
    return (
        <>
            <div className="hero-wrapper">
                <Navbar />
                <Hero />
                <Projects />
            </div>

            <div className="content-wrapper">
                <Skills />
                <Vision />
            </div>

            <Footer />
        </>
    );
}

export default App;