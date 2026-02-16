import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import ParallaxWrapper from './ParallaxWrapper';

interface HeroProps {
    name: string;
}

const Hero: React.FC<HeroProps> = ({ name }) => {
    return (
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden rounded-[4rem] mx-4 mt-4 border border-white bg-white/30 backdrop-blur-sm">
            {/* SVG ClipPath Definition */}
            <svg width="0" height="0" className="absolute">
                <defs>
                    <clipPath id="heart-clip" clipPathUnits="objectBoundingBox">
                        <path d="M0.5,1 C0.5,1 0,0.7 0,0.35 C0,0.15 0.15,0 0.35,0 C0.45,0 0.5,0.1 0.5,0.1 C0.5,0.1 0.55,0 0.65,0 C0.85,0 1,0.15 1,0.35 C1,0.7 0.5,1 0.5,1" />
                    </clipPath>
                </defs>
            </svg>

            <div className="absolute inset-0 z-0">
                <img
                    src="/images/media__1770550672917.png"
                    className="w-full h-full object-cover opacity-20"
                    alt="Background"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-[#fff5f6]"></div>
            </div>

            {/* Floating Decorative Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <ParallaxWrapper offset={30} className="absolute top-1/4 left-1/4">
                    <Heart className="text-pastelPink/40 animate-float-slow" size={40} fill="currentColor" />
                </ParallaxWrapper>
                <ParallaxWrapper offset={-40} className="absolute top-1/3 right-1/4">
                    <Heart className="text-softPink/30 animate-float-slow" style={{ animationDelay: '1s' }} size={60} fill="currentColor" />
                </ParallaxWrapper>
            </div>

            <div className="relative z-10 text-center px-4 max-w-4xl">


                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-5xl md:text-7xl lg:text-8xl font-serif text-romantic-800 mb-6 drop-shadow-sm"
                >
                    Happy Valentine’s Day, <span className="text-warmRed italic underline decoration-romantic-200">{name}!</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="text-xl md:text-2xl text-romantic-600 font-medium italic"
                >
                    “To the person who makes every moment feel like magic.”
                </motion.p>
            </div>
        </section>
    );
};

export default Hero;
