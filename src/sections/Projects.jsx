import '../styles/projects.css';
import ProjectImage from '../components/ProjectImage.jsx';
import { ArrowUpRight } from 'lucide-react';

function Projects() {
    return (
        <section className="projects" id="work">

            <div className="projects-header">
                <p className="projects-eyebrow">
                    01 / PERSONAL ARCHIVE
                </p>

                <h2 className="projects-title">
                    Selected work.
                </h2>
            </div>

            <div className="projects-editorial">

                {/* Persona */}
                <article className="editorial-project project-persona">

                    <div className="editorial-artwork persona-artwork">
                        <ProjectImage />
                    </div>

                    <div className="editorial-content">
                        <p className="editorial-meta">
                            01 — IN DEVELOPMENT
                        </p>

                        <h3 className="editorial-name">
                            Persona.
                        </h3>

                        <p className="editorial-category">
                            Understanding intelligence
                        </p>

                        <span className="editorial-link">
                            Explore project
                            <ArrowUpRight size={16} strokeWidth={1.5} />
                        </span>
                    </div>

                </article>

                {/* Dispatch */}
                <article className="editorial-project project-dispatch">

                    <div className="editorial-artwork dispatch-artwork">
                        <ProjectImage />
                    </div>

                    <div className="editorial-content">
                        <p className="editorial-meta">
                            02 — IN DEVELOPMENT
                        </p>

                        <h3 className="editorial-name">
                            Dispatch.
                        </h3>

                        <p className="editorial-category">
                            Rethinking communication
                        </p>

                        <span className="editorial-link">
                            Explore project
                            <ArrowUpRight size={16} strokeWidth={1.5} />
                        </span>
                    </div>

                </article>

                {/* Well Care */}
                <article className="editorial-project project-wellcare">

                    <div className="editorial-artwork wellcare-artwork">
                        <ProjectImage />
                    </div>

                    <div className="editorial-content">
                        <p className="editorial-meta">
                            03 — PROTOTYPE
                        </p>

                        <h3 className="editorial-name">
                            Well Care.
                        </h3>

                        <p className="editorial-category">
                            Connecting healthcare
                        </p>

                        <span className="editorial-link">
                            Explore project
                            <ArrowUpRight size={16} strokeWidth={1.5} />
                        </span>
                    </div>

                </article>

            </div>
        </section>
    );
}

export default Projects;