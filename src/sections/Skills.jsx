import '../styles/skills.css';

function Skills() {
    return (
        <section className="skills" id="skills">

            <p className="skills-eyebrow">
                02 / TECHNICAL TOOLKIT
            </p>

            <div className="skills-layout">

                {/* Left — Editorial statement */}
                <div className="skills-intro">

                    <h2 className="skills-title">
                        <span>Learn.</span>
                        <span>Build.</span>
                        <span className="skills-title-expressive">
                            Repeat.
                        </span>
                    </h2>

                    <p className="skills-description">
                        The tools change.
                        <br />
                        The curiosity remains.
                    </p>

                </div>

                {/* Right — Technical toolkit */}
                <div className="skills-toolkit">

                    {/* Artificial Intelligence */}
                    <div className="skill-category">

                        <p className="skill-category-label">
                            01 / PRIMARY INTEREST
                        </p>

                        <h3 className="skill-category-title">
                            Artificial Intelligence & ML
                        </h3>

                        <p className="skill-category-items">
                            Python · PyTorch · TensorFlow
                        </p>

                    </div>

                    {/* Full-Stack Development */}
                    <div className="skill-category">

                        <p className="skill-category-label">
                            02 / PRACTICAL EXPERIENCE
                        </p>

                        <h3 className="skill-category-title">
                            Full-Stack Development
                        </h3>

                        <p className="skill-category-items">
                            React · FastAPI · ASP.NET Core
                        </p>

                    </div>

                    {/* Mobile Development */}
                    <div className="skill-category">

                        <p className="skill-category-label">
                            03 / FOUNDATIONAL KNOWLEDGE
                        </p>

                        <h3 className="skill-category-title">
                            Mobile Development
                        </h3>

                        <p className="skill-category-items">
                            Flutter · Android Studio
                        </p>

                    </div>

                    {/* UI/UX Design */}
                    <div className="skill-category">

                        <p className="skill-category-label">
                            04 / DESIGN KNOWLEDGE
                        </p>

                        <h3 className="skill-category-title">
                            UI/UX Design
                        </h3>

                        <p className="skill-category-items">
                            Figma · Wireframing · Prototyping
                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
}

export default Skills;