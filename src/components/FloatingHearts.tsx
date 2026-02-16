import React, { useEffect, useState } from 'react';

const FloatingHearts: React.FC = () => {
    const [hearts, setHearts] = useState<{ id: number; left: string; duration: string; size: string; opacity: number; rotation: string }[]>([]);

    useEffect(() => {
        const heartCount = 20;
        const newHearts = Array.from({ length: heartCount }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            duration: `${10 + Math.random() * 20}s`,
            size: `${15 + Math.random() * 30}px`,
            opacity: 0.2 + Math.random() * 0.4,
            rotation: `${Math.random() * 360}deg`,
        }));
        setHearts(newHearts);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {hearts.map((heart) => (
                <div
                    key={heart.id}
                    className="heart-particle text-romantic-300"
                    style={{
                        left: heart.left,
                        '--duration': heart.duration,
                        '--opacity': heart.opacity,
                        '--rotation': heart.rotation,
                        width: heart.size,
                        height: heart.size,
                    } as any}
                >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                </div>
            ))}
        </div>
    );
};

export default FloatingHearts;
