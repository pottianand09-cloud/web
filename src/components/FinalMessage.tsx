import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const FinalMessage = () => {
    return (
        <section className="py-32 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="romantic-card p-12 md:p-20 relative overflow-hidden bg-white/60 backdrop-blur-xl border border-white"
                >
                    {/* Subtle background glow */}
                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-pastelPink/20 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-softPink/20 rounded-full blur-3xl"></div>

                    <h2 className="text-4xl md:text-6xl font-serif text-romantic-800 mb-8 relative z-10">
                        A Final Note...
                    </h2>

                    <div className="space-y-6 text-xl text-gray-700 italic relative z-10 leading-relaxed font-sans">
                        <p>
                            I wanted to take this chance to tell you how much you truly mean to me. You bring so much light and joy into my life, and I feel so lucky to know you.
                        </p>
                        <p className="font-bold text-3xl text-warmRed not-italic mt-12 drop-shadow-sm">
                            Will you be my Valentine?
                        </p>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 20px 25px -5px rgba(255, 77, 109, 0.2)" }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-12 px-12 py-5 bg-warmRed text-white rounded-full font-bold text-xl shadow-lg flex items-center gap-3 mx-auto transition-all hover:bg-romantic-600 group"
                    >
                        I'd Love to!
                        <Heart className="group-hover:animate-ping" fill="currentColor" />
                    </motion.button>
                </motion.div>

                <footer className="mt-20 text-romantic-400 text-sm tracking-[0.5em] uppercase font-medium">
                    Made with ❤️ just for you
                </footer>
            </div>
        </section>
    );
};

export default FinalMessage;
