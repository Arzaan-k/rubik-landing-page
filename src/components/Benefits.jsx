import { motion } from 'framer-motion';

const Benefits = () => {
    const benefits = [
        {
            id: "01",
            title: "Personalized Learning",
            desc: "Every child learns at their own pace. We offer one-to-one guidance and simple methods that make cube solving easy and enjoyable for all learners.",
            color: "text-brand-yellow"
        },
        {
            id: "02",
            title: "Skill-Based Growth",
            desc: "Our training builds real-life skills: focus, patience, logical thinking, memory power, and problem-solving—benefits that last far beyond the cube.",
            color: "text-brand-orange"
        },
        {
            id: "03",
            title: "Fun & Friendly Environment",
            desc: "Kids learn through fun activities, interactive sessions, and motivating challenges that keep them excited and confident throughout the journey.",
            color: "text-brand-pink"
        }
    ];

    return (
        <section className="py-20 px-6 bg-brand-lightBg">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <div className="space-y-4">
                        <span className="text-brand-pink font-bold uppercase tracking-widest text-sm">Why US</span>
                        <h2 className="text-5xl font-hand font-bold text-brand-heading mb-8">Why Choose Rubik Classes?</h2>

                        <div className="space-y-8">
                            {benefits.map((item, idx) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.2 }}
                                    key={idx}
                                    className="flex gap-6"
                                >
                                    <span className={`text-6xl font-hand font-bold opacity-30 ${item.color}`}>{item.id}</span>
                                    <div>
                                        <h3 className="text-2xl font-bold text-gray-800 mb-2">{item.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="relative h-full min-h-[400px]">
                        <div className="absolute inset-0 bg-brand-yellow/10 rounded-full transform rotate-6 scale-90 blur-3xl"></div>
                        <img
                            src="https://rubikclassesbysneha.com/wp-content/uploads/2025/06/Animal-1-1-505x1024.png"
                            alt="Happy kid learning"
                            className="relative z-10 w-full rounded-2xl shadow-2xl transform hover:rotate-1 transition-transform duration-500 object-contain max-h-[600px]"
                        />

                        {/* Floating Badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 3 }}
                            className="absolute -bottom-10 -left-10 z-20 bg-white p-6 rounded-2xl shadow-xl max-w-xs"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl">🏆</div>
                                <div>
                                    <p className="font-bold text-gray-800">Certified Trainer</p>
                                    <p className="text-xs text-gray-500">Expert Guidance</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Benefits;
