import { useEffect, useState } from 'react';

const BokehBackground = () => {
    const [particles, setParticles] = useState<{ id: number; left: string; top: string; size: string; delay: string; duration: string; color: string }[]>([]);

    useEffect(() => {
        const count = 30;
        const colors = [
            'rgba(255, 182, 193, 0.4)', // lightpink
            'rgba(255, 218, 185, 0.4)', // peachpuff
            'rgba(230, 230, 250, 0.4)', // lavender
            'rgba(255, 240, 245, 0.4)', // lavenderblush
            'rgba(255, 255, 255, 0.5)', // white
        ];

        const newParticles = Array.from({ length: count }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            size: `${50 + Math.random() * 100}px`,
            delay: `${Math.random() * 5}s`,
            duration: `${15 + Math.random() * 20}s`,
            color: colors[Math.floor(Math.random() * colors.length)],
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden bg-gradient-to-br from-[#fff5f6] via-[#fff0f3] to-[#fff9f0]">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="bokeh-particle opacity-0 animate-[bokeh-float_linear_infinite]"
                    style={{
                        left: p.left,
                        top: p.top,
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                        animationDuration: p.duration,
                        animationDelay: p.delay,
                        filter: 'blur(30px)',
                    } as any}
                />
            ))}
        </div>
    );
};

export default BokehBackground;
