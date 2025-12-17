import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative w-full min-h-[600px] bg-hero-pattern overflow-hidden flex items-center">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10 w-full">

                {/* Text Content */}
                <div className="text-white space-y-6 pt-10 md:pt-0">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-xs md:text-sm font-medium tracking-wider opacity-90 uppercase"
                    >
                        Fostering Young Minds With Every Lesson
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-5xl md:text-7xl font-hand font-bold leading-tight"
                    >
                        Where <span className="relative inline-block">Learning
                            <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-yellow opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                            </svg>
                        </span> <br />
                        Meets <br />
                        Growth <br />
                        and Care <motion.span
                            animate={{ rotate: [0, 10, 0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            className="inline-block text-brand-yellow"
                        >🌼</motion.span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-lg opacity-90 max-w-lg"
                    >
                        Unlock your child's focus, logic, and creativity—one cube at a time!
                    </motion.p>

                    <div className="flex gap-4 pt-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-brand-yellow text-brand-heading px-8 py-3 rounded-full font-bold shadow-lg"
                        >
                            Start Learning
                        </motion.button>
                    </div>
                </div>

                {/* Hero Image / Composition */}
                <div className="relative">
                    {/* Abstract Shapes */}
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-0 right-10 w-24 h-24 bg-brand-yellow rounded-lg opacity-20 rotate-12 blur-sm"
                    />
                    <motion.div
                        animate={{ y: [0, 20, 0] }}
                        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute bottom-10 left-10 w-32 h-32 bg-brand-pink rounded-full opacity-20 blur-md"
                    />

                    {/* Main Image Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="relative z-10"
                    >
                        <div className="relative">
                            <img
                                src="https://rubikclassesbysneha.com/wp-content/uploads/2025/05/an-01.png"
                                alt="Happy child with cube"
                                className="w-full max-w-lg h-auto object-contain"
                            />

                            {/* Floating Element 1 - Top Leftish */}
                            <div className="absolute -top-10 -left-10 w-32 md:w-40 animate-float" style={{ animationDelay: '0s' }}>
                                <img src="https://rubikclassesbysneha.com/wp-content/uploads/2025/06/Untitled-13-copy.png" alt="Decoration" />
                            </div>

                            {/* Floating Element 2 - Bottom Right */}
                            <div className="absolute bottom-0 -right-10 w-24 md:w-32 animate-float" style={{ animationDelay: '2s' }}>
                                <img src="https://rubikclassesbysneha.com/wp-content/uploads/2025/06/Untitled-11-copy.png" alt="Decoration" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Wave Divider */}
            <div className="wave-divider hero-wave">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill" fill="#FDFCF6"></path>
                </svg>
            </div>
        </section>
    );
};

export default Hero;
