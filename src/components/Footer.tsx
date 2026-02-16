const Footer = () => {
    return (
        <footer className="py-16 bg-white/30 backdrop-blur-md text-center border-t border-white/50">
            <div className="container mx-auto px-4">
                <div className="flex justify-center gap-6 mb-8 text-warmRed">
                    {[1, 2, 3].map((_, i) => (
                        <svg key={i} className="w-6 h-6 animate-pulse opacity-60" style={{ animationDelay: `${i * 0.5}s` }} fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                    ))}
                </div>
                <p className="text-romantic-500 text-sm uppercase tracking-[0.6em] font-semibold opacity-70">
                    Forever & Always
                </p>
                <div className="mt-8 text-xs text-romantic-300 tracking-widest font-sans">
                    &copy; {new Date().getFullYear()} &bull; Dedicated to Someone Special
                </div>
            </div>
        </footer>
    );
};

export default Footer;
