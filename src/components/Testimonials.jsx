import { motion } from 'framer-motion';

const testimonials = [
    {
        name: "Priya Sharma",
        role: "Mother of Riyansh",
        text: "My son used to lose patience quickly, but after joining Rubik Classes, his focus has improved so much. Sneha teaches with so much clarity and kindness. He now solves the 3×3 cube on his own!",
        image: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/Untitled-design-32.png"
    },
    {
        name: "Rohit Verma",
        role: "Father of Srishti",
        text: "My daughter absolutely loves the sessions. The methods are simple, interactive, and fun. She learned the 2×2 in just a few classes. Highly recommended for all kids!",
        image: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/Untitled-design-30.png"
    },
    {
        name: "Neha Saini",
        role: "Mother of Kiara",
        text: "Rubik Classes has helped my child become more confident and disciplined. Solving cubes gives her a sense of achievement, and the friendly environment keeps her excited to learn more.",
        image: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/Untitled-design-31.png"
    }
];

const Testimonials = () => {
    return (
        <section className="py-20 px-6 bg-white">
            <div className="max-w-7xl mx-auto text-center">
                <span className="text-brand-pink font-bold uppercase tracking-widest text-sm">Testimonials</span>
                <h2 className="text-5xl font-hand font-bold text-brand-heading mb-16">What Our Client Says About Us</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -5 }}
                            className="bg-brand-lightBg p-8 rounded-3xl shadow-sm border border-gray-100 relative text-left"
                        >
                            <div className="absolute -top-6 left-8 bg-brand-yellow w-12 h-12 flex items-center justify-center rounded-full text-2xl text-white font-serif shadow-md">
                                "
                            </div>

                            <p className="text-gray-600 italic mb-8 mt-4 leading-relaxed">
                                {t.text}
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-yellow">
                                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                                    <span className="text-xs text-brand-pink font-medium uppercase tracking-wide">{t.role}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
