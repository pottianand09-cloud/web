import React, { useState, useEffect } from 'react';

interface LoveCounterProps {
    startDate: string; // "YYYY-MM-DD"
}

const LoveCounter: React.FC<LoveCounterProps> = ({ startDate }) => {
    const [timeDiff, setTimeDiff] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        const start = new Date(startDate).getTime();

        const timer = setInterval(() => {
            const now = new Date().getTime();
            const diff = now - start;

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            setTimeDiff({ days, hours, minutes, seconds });
        }, 1000);

        return () => clearInterval(timer);
    }, [startDate]);

    return (
        <div className="flex flex-wrap justify-center gap-4 text-romantic-600">
            <CounterItem label="Days" value={timeDiff.days} />
            <CounterItem label="Hours" value={timeDiff.hours} />
            <CounterItem label="Mins" value={timeDiff.minutes} />
            <CounterItem label="Secs" value={timeDiff.seconds} />
        </div>
    );
};

const CounterItem: React.FC<{ label: string; value: number }> = ({ label, value }) => (
    <div className="flex flex-col items-center">
        <div className="romantic-card px-4 py-2 min-w-[80px]">
            <span className="text-3xl font-bold font-serif">{value}</span>
        </div>
        <span className="text-xs uppercase tracking-widest mt-2">{label}</span>
    </div>
);

export default LoveCounter;
