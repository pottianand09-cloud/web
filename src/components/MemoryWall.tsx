import { motion } from 'framer-motion';

const photos = [
    "/images/IMG20241111122545.jpg",
    "/images/photo_2024-12-26_19-59-05.jpg",
    "/images/photo_2024-12-26_20-21-50.jpg",
    "/images/media__1770550672917.png",
    "/images/WhatsApp Image 2025-04-06 at 16.18.43_ea62dea9.png",
    "/images/photo_6079876458236022460_y.jpg",
    "/images/photo_6079876458236022461_y.jpg",
    "/images/photo_6079876458236022462_y.jpg",
];

const MemoryWall = () => {
    return (
        <section className="py-24 bg-white/50 relative overflow-hidden">
            <div className="container mx-auto px-4 max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-serif text-romantic-800 mb-4">Memory Wall</h2>
                    <p className="text-romantic-500 italic text-lg">Every picture tells a story of us.</p>
                </motion.div>

                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                    {photos.map((url, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 2 : -2 }}
                            className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-lg border border-white hover:z-20 transition-all duration-300"
                        >
                            <img
                                src={url}
                                alt={`Memory ${index + 1}`}
                                className="w-full h-auto object-cover rounded-2xl"
                            />
                            <div className="absolute inset-0 bg-pink-100/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MemoryWall;
