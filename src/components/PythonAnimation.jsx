import { useState, useEffect } from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import '../styles/python-animation.css';

const pythonCode = `class Takreem:
    def __init__(self):
        self.role = "Aspiring AI Engineer"
        self.interests = [
            "Artificial Intelligence",
            "Software Development",
            "Human Intelligence"
        ]

    def purpose(self):
        return "Learn, understand, create."`;

function PythonAnimation() {
    const [visibleLength, setVisibleLength] = useState(() =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? pythonCode.length
            : 0
    );

    const [showComingSoon, setShowComingSoon] = useState(false);

    const isComplete = visibleLength >= pythonCode.length;

    useEffect(() => {
        if (isComplete) return;

        const currentCharacter = pythonCode[visibleLength];

        const delay = currentCharacter === '\n'
            ? 180
            : 30 + Math.random() * 35;

        const timer = setTimeout(() => {
            setVisibleLength(previous => previous + 1);
        }, delay);

        return () => clearTimeout(timer);

    }, [visibleLength, isComplete]);

    return (
        <div className="python-animation">

            {/* Terminal header */}
            <div className="python-terminal-header">
                <span>TAKREEM SYSTEMS</span>
                <span>V1.0</span>
            </div>

            {/* Terminal content */}
            <div className="python-terminal-body" aria-hidden="true">

                <p className="python-terminal-command">
                    &gt; takreem.py
                </p>

                <pre className="python-terminal-code">
                    <code>
                        {pythonCode.slice(0, visibleLength)}
                        {!isComplete && (
                            <span className="python-cursor" />
                        )}
                    </code>
                </pre>

                <p className={`python-terminal-complete ${isComplete ? 'visible' : ''}`}>
                    &gt; Identity loaded successfully.
                    <span className="python-cursor" />
                </p>

            </div>

            {/* Temporary AI button */}
            <div
                className={`python-ai-actions ${isComplete ? 'visible' : ''}`}
                hidden={!isComplete}
            >
                <button
                    type="button"
                    className="python-ai-button"
                    onClick={() => setShowComingSoon(true)}
                >
                    <Sparkles size={14} strokeWidth={1.5} />

                    <span>
                        {showComingSoon ? 'AI coming soon' : 'Ask my AI'}
                    </span>

                    <ArrowUpRight size={14} strokeWidth={1.5} />
                </button>
            </div>

            {/* Accessible code */}
            <pre className="python-accessible">
                <code>{pythonCode}</code>
            </pre>

        </div>
    );
}

export default PythonAnimation;