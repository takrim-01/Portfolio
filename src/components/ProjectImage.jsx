import { Image } from 'lucide-react';

function ProjectImage({ src, alt }) {
    return (
        <div className="project-image">
            {src ? (
                <img src={src} alt={alt} />
            ) : (
                <Image
                    size={48}
                    strokeWidth={1}
                    aria-hidden="true"
                />
            )}
        </div>
    );
}

export default ProjectImage;