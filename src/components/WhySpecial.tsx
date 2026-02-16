import { motion } from 'framer-motion';

const reasons = [
    {
        title: "Your Smile",
        description: "The way your eyes light up whenever you're happy makes my whole day better. It's truly contagious."
    },
    {
        title: "Your Kindness",
        description: "You have a heart of gold, always thinking about others and making everyone feel so seen and valued."
    },
    {
        title: "Your Intelligence",
        description: "I love our long conversations and the way you see the world. You challenge and inspire me every day."
    }
];

const WhySpecial = () => {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-serif text-romantic-800 mb-4">Why You're Special</h2>
                    <div className="h-1 w-24 bg-warmRed mx-auto rounded-full"></div>
                    <p className="mt-6 text-romantic-500 italic text-lg">
                        Just a few of the million reasons why you mean so much to me.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reasons.map((reason, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="romantic-card p-8 group hover:bg-white/90 transition-all duration-500 hover:shadow-2xl translate-y-0 hover:-translate-y-2"
                        >
                            <div className="text-warmRed mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                                </svg>
                            </div>
                            <h3 className="text-2xl font-serif text-romantic-700 mb-3">{reason.title}</h3>
                            <p className="text-gray-600 leading-relaxed font-sans">
                                {reason.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhySpecial;
