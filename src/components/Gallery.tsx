import { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';

const photos = [
    {
        url: "/images/IMG20241111122545.jpg",
        caption: "Our favorite moments"
    },
    {
        url: "/images/photo_2024-12-26_19-59-05.jpg",
        caption: "Making memories together"
    },
    {
        url: "/images/photo_2024-12-26_20-21-50.jpg",
        caption: "Cherishing every second"
    },
    {
        url: "/images/media__1770550672917.png",
        caption: "Better together"
    },
    {
        url: "/images/WhatsApp Image 2025-04-06 at 16.18.43_ea62dea9.png",
        caption: "Family & Loved ones"
    },
    {
        url: "/images/photo_6079876458236022460_y.jpg",
        caption: "Pure happiness"
    },
    {
        url: "/images/photo_6079876458236022461_y.jpg",
        caption: "Adventure awaits"
    },
    {
        url: "/images/photo_6079876458236022462_y.jpg",
        caption: "Forever and always"
    }
];

const Gallery = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            nextStep();
        }, 5000);
        return () => clearInterval(timer);
    }, [currentIndex]);

    const nextStep = () => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % photos.length);
    };

    const prevStep = () => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
    };

    const variants: Variants = {
        enter: (direction: number) => ({
            opacity: 0,
            scale: 1.05,
            x: direction > 0 ? 50 : -50,
        }),
        center: {
            zIndex: 1,
            opacity: 1,
            scale: 1,
            x: 0,
            transition: {
                opacity: { duration: 1.2, ease: "easeInOut" },
                scale: { duration: 10, ease: "linear" }, // Ken Burns effect: very slow
                x: { duration: 0.8, ease: "easeOut" }
            }
        },
        exit: (direction: number) => ({
            zIndex: 0,
            opacity: 0,
            x: direction > 0 ? -50 : 50,
            transition: {
                opacity: { duration: 1.2, ease: "easeInOut" },
                x: { duration: 0.8, ease: "easeIn" }
            }
        })
    };

    return (
        <section className="py-20 bg-romantic-50/30 overflow-hidden">
            <div className="max-w-[1200px] mx-auto px-4">
                <div className="relative aspect-[4/5] md:aspect-video w-full rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border border-white/50 group bg-white/10">
                    <AnimatePresence initial={false} custom={direction} mode="popLayout">
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className="absolute inset-0 w-full h-full"
                        >
                            {/* Background Blur for mixed aspect ratios */}
                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                <img
                                    src={photos[currentIndex].url}
                                    className="w-full h-full object-cover blur-2xl opacity-40 scale-110"
                                    alt=""
                                />
                                <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]" />
                            </div>

                            {/* Main Image */}
                            <img
                                src={photos[currentIndex].url}
                                alt={`Photo ${currentIndex + 1}`}
                                className="w-full h-full object-contain relative z-10 p-2 md:p-4"
                            />

                            {/* Glowing Heart Icon Overlay */}
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                key={`heart-${currentIndex}`}
                                className="absolute top-6 right-6 z-20"
                            >
                                <Heart
                                    className="text-pink-400 fill-pink-400 animate-pulse filter drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]"
                                    size={32}
                                />
                            </motion.div>

                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Controls */}
                    <div className="absolute inset-0 flex items-center justify-between p-4 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                            onClick={prevStep}
                            className="p-3 rounded-full bg-white/20 backdrop-blur-md text-pastelPink hover:bg-white/40 transition-all border border-white/30"
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={nextStep}
                            className="p-3 rounded-full bg-white/20 backdrop-blur-md text-pastelPink hover:bg-white/40 transition-all border border-white/30"
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>

                    {/* Dots */}
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
                        {photos.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    setDirection(index > currentIndex ? 1 : -1);
                                    setCurrentIndex(index);
                                }}
                                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? "bg-pastelPink w-8"
                                    : "bg-white/40 hover:bg-white/60"
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Caption Area */}
                <motion.div
                    key={`caption-${currentIndex}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 text-center"
                >
                    <h3 className="text-3xl md:text-4xl font-serif italic text-romantic-800 tracking-wide">
                        {photos[currentIndex].caption}
                    </h3>
                    <div className="mt-4 flex items-center justify-center gap-2">
                        <div className="h-[1px] w-12 bg-pastelPink/50" />
                        <Heart size={14} className="text-pastelPink fill-pastelPink" />
                        <div className="h-[1px] w-12 bg-pastelPink/50" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Gallery;
