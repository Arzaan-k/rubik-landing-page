import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 px-6 relative bg-brand-lightBg">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

                {/* Images Grid */}
                <div className="relative h-[600px] flex items-center justify-center">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="absolute top-0 right-10 w-2/3 z-10"
                    >
                        <img src="https://rubikclassesbysneha.com/wp-content/uploads/2025/05/Animal-5-791x1024.png" className="w-full h-auto object-contain drop-shadow-2xl" alt="Girl with cube" />
                    </motion.div>
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="absolute bottom-0 left-0 w-1/2 z-0"
                    >
                        <img src="https://rubikclassesbysneha.com/wp-content/uploads/2025/05/Untitled-6-copy.png" className="w-full h-auto object-contain" alt="Boy with cube" />
                    </motion.div>

                    {/* Floating Info Card */}
                    <div className="absolute top-1/2 right-0 transform translate-x-10 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-xl z-20 border-l-4 border-brand-orange">
                        <div className="text-center">
                            <span className="block text-3xl font-bold text-brand-orange">500+</span>
                            <span className="text-xs text-brand-text font-bold">Happy Students</span>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-6">
                    <span className="text-brand-orange font-bold tracking-widest text-sm uppercase">About Us</span>
                    <h2 className="text-5xl font-hand font-bold text-brand-heading leading-tight">
                        Fun Space to Learn, <br />
                        Solve, and Grow
                    </h2>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        At Rubik Classes by Sneha, we create a warm and encouraging space where children learn the art of cube solving through fun, hands-on practice. Our sessions help kids stay calm, focused, and confident as they explore new puzzles and develop strong thinking skills.
                    </p>

                    <ul className="space-y-3">
                        {[
                            "Boosts Memory & Concentration",
                            "Builds Focus & Confidence",
                            "Experienced & Friendly Trainer",
                            "Fun Learning with Real Skill Growth"
                        ].map((item, index) => (
                            <li key={index} className="flex items-center gap-3 font-medium text-gray-700">
                                <span className="w-2 h-2 rounded-full bg-brand-pink"></span>
                                {item}
                            </li>
                        ))}
                    </ul>

                    <button className="mt-6 text-brand-pink font-bold border-b-2 border-brand-pink pb-1 hover:text-brand-orange hover:border-brand-orange transition-colors">
                        Know More About Us
                    </button>
                </div>

            </div>
        </section>
    );
};

export default About;
