import { useState, useEffect, type ReactNode } from 'react';

interface ParallaxWrapperProps {
    children: ReactNode;
    offset?: number;
    className?: string;
}

const ParallaxWrapper = ({ children, offset = 20, className = "" }: ParallaxWrapperProps) => {
    const [position, setPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Calculate position relative to center of screen
            const moveX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
            const moveY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);

            setPosition({ x: moveX * offset, y: moveY * offset });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, [offset]);

    return (
        <div
            className={`transition-transform duration-300 ease-out ${className}`}
            style={{
                transform: `translate3d(${position.x}px, ${position.y}px, 0)`
            }}
        >
            {children}
        </div>
    );
};

export default ParallaxWrapper;
