import '../styles/retro-computer.css';
import PythonAnimation from './PythonAnimation.jsx';

function RetroComputer() {
    return (
        <div className="retro-computer">

            {/* Monitor casing */}
            <div className="retro-monitor">

                {/* Screen bezel */}
                <div className="retro-bezel">

                    {/* CRT screen */}
                    <div className="retro-screen">
                        <PythonAnimation />
                    </div>

                </div>

                {/* Monitor control panel */}
                <div className="retro-controls">

                    <span className="retro-brand">
                        TA / SYSTEM 01
                    </span>

                    <div className="retro-power">
                        <span className="retro-power-indicator" />
                        <span>POWER</span>
                    </div>

                    <div className="retro-vents" aria-hidden="true" />

                </div>

            </div>

            {/* Horizontal system unit */}
            <div className="retro-system-unit">

                <span className="retro-model">TA-01</span>

                <div className="retro-drive-bays" aria-hidden="true">
                    <span className="retro-drive-slot" />
                    <span className="retro-drive-slot" />
                </div>

            </div>

        </div>
    );
}

export default RetroComputer;