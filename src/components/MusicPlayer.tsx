import { useState, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const MusicPlayer = () => {
    const [isMuted, setIsMuted] = useState(true);
    const audioRef = useRef<HTMLAudioElement>(null);

    const toggleMute = () => {
        if (audioRef.current) {
            if (isMuted) {
                audioRef.current.play().catch(_e => console.log("Audio play failed, user interaction needed first"));
                audioRef.current.muted = false;
            } else {
                audioRef.current.muted = true;
            }
            setIsMuted(!isMuted);
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <button
                onClick={toggleMute}
                className="romantic-card p-3 flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
                title={isMuted ? "Play Music" : "Mute Music"}
            >
                {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} className="animate-pulse" />}
            </button>
            <audio
                ref={audioRef}
                loop
                src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" // Placeholder romantic music
            />
        </div>
    );
};

export default MusicPlayer;
