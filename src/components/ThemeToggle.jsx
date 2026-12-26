import { useState, useEffect } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Sun } from 'lucide-react';
import '../styles/theme-toggle.css';

function ThemeToggle() {
    const [theme, setTheme] = useState(
        () => localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
    );

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    function toggleTheme(event) {
        const nextTheme = theme === 'light' ? 'dark' : 'light';

        // Fallback for unsupported browsers and reduced motion
        if (
            !document.startViewTransition ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            setTheme(nextTheme);
            return;
        }

        // Find the center of the theme button
        const rect = event.currentTarget.getBoundingClientRect();

        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        // Calculate the radius needed to cover the viewport
        const radius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        );

        // Start the theme transition
        const transition = document.startViewTransition(() => {
            flushSync(() => {
                setTheme(nextTheme);
            });

            document.documentElement.setAttribute('data-theme', nextTheme);
        });

        // Animate the circular reveal
        transition.ready.then(() => {
            document.documentElement.animate(
                {
                    clipPath: [
                        `circle(0px at ${x}px ${y}px)`,
                        `circle(${radius}px at ${x}px ${y}px)`
                    ]
                },
                {
                    duration: 600,
                    easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    pseudoElement: '::view-transition-new(root)'
                }
            );
        }).catch(() => {});
    }

    return (
        <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'light'
                ? 'Switch to dark mode'
                : 'Switch to light mode'}
            type="button"
        >
            {theme === 'light'
                ? <Moon size={20} strokeWidth={1.5} />
                : <Sun size={20} strokeWidth={1.5} />}
        </button>
    );
}

export default ThemeToggle;