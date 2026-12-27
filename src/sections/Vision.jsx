import { useEffect, useRef } from 'react';
import '../styles/vision.css';

function Vision() {

    const visionRef = useRef(null);

    useEffect(() => {
        const section = visionRef.current;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    section.classList.add('vision-visible');
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        if (section) {
            observer.observe(section);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            className="vision"
            id="vision"
            ref={visionRef}
        >

            <p className="vision-eyebrow">
                03 / MY VISION OF TOMORROW
            </p>

            <div className="vision-layout">

                {/* Decorative background typography */}
                <span
                    className="vision-background"
                    aria-hidden="true"
                >
                    FUTURE
                </span>

                {/* Main statement */}
                <div className="vision-content">

                    <h2 className="vision-title">

                        <span>
                            I don't just want to
                        </span>

                        <span>
                            witness the future.
                        </span>

                        <span className="vision-title-expressive">
                            I want to build it.
                        </span>

                    </h2>

                    <div
                        className="vision-divider"
                        aria-hidden="true"
                    />

                    <p className="vision-description">
                        Intelligence. Innovation.
                        <br />
                        Human possibility.
                    </p>

                </div>

            </div>

        </section>
    );
}

export default Vision;