import { useState, useEffect } from 'react';
import '../styles/python-animation.css';

const pythonCode = `class Takreem:
    def __init__(self):
        self.role = "Aspiring AI Engineer"
        self.interests = [
            "Artificial Intelligence",
            "Software Development",
            "Human Intelligence"
        ]
        self.mindset = "Forever a learner"

    def purpose(self):
        return "Learn, understand, create."`;

function PythonAnimation() {
    const [visibleLength, setVisibleLength] = useState(() =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? pythonCode.length
            : 0
    );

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

    // Syntax highlighting
    function highlightLine(line, visibleCharacters) {
        const pattern = /("[^"]*"|\b(?:class|def|return)\b|\bself\b|\bTakreem\b|\b(?:__init__|purpose)\b)/g;

        const tokens = line.split(pattern);
        let remaining = visibleCharacters;

        return tokens.map((token, index) => {
            const visibleToken = token.slice(
                0,
                Math.max(0, remaining)
            );

            remaining -= token.length;

            let className = 'python-default';

            if (/^".*"$/.test(token)) {
                className = 'python-string';
            } else if (/^(class|def|return)$/.test(token)) {
                className = 'python-keyword';
            } else if (token === 'self') {
                className = 'python-self';
            } else if (token === 'Takreem') {
                className = 'python-class';
            } else if (/^(__init__|purpose)$/.test(token)) {
                className = 'python-function';
            }

            return (
                <span key={index} className={className}>
                    {visibleToken}
                </span>
            );
        });
    }

    const lines = pythonCode.split('\n');

    return (
        <div className="python-animation">

            <div className="python-window">

                {/* macOS Window Header */}
                <div className="python-header">

                    <div className="window-controls" aria-hidden="true">
                        <span className="window-dot window-close" />
                        <span className="window-dot window-minimize" />
                        <span className="window-dot window-maximize" />
                    </div>

                    <span className="python-filename">
                        identity.py
                    </span>

                </div>

                {/* Code Editor */}
                <div className="python-editor" aria-hidden="true">

                    {lines.map((line, index) => {
                        const lineStart = lines
                        .slice(0, index)
                        .reduce((total, previousLine) => {
                            return total + previousLine.length + 1;
                        }, 0);

                        const visibleCharacters = Math.max(
                            0,
                            Math.min(
                                line.length,
                                visibleLength - lineStart
                            )
                        );

                        const isActiveLine =
                            visibleLength >= lineStart &&
                            visibleLength <= lineStart + line.length;

                        return (
                            <div className="python-line" key={index}>

                                <span className="python-line-number">
                                    {index + 1}
                                </span>

                                <code className="python-line-content">

                                    {highlightLine(
                                        line,
                                        visibleCharacters
                                    )}

                                    {isActiveLine && !isComplete && (
                                        <span className="python-cursor" />
                                    )}

                                </code>

                            </div>
                        );
                    })}

                </div>

                {/* Editor Status Bar */}
                <div className="python-status-bar">

                    <span>Python 3</span>

                    <div className="python-status-details">
                        <span>UTF-8</span>
                        <span>Spaces: 4</span>
                    </div>

                </div>

            </div>

            {/* Accessible Code */}
            <pre className="python-accessible">
                <code>{pythonCode}</code>
            </pre>

        </div>
    );
}

export default PythonAnimation;