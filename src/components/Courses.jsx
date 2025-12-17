import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const courses = [
    {
        title: "3×3 Mastery",
        desc: "Learn to solve the classic 3×3 with ease.",
        features: ["Step by step methods", "Builds strong logic", "Improves focus", "Perfect for all beginners"],
        color: "bg-blue-100",
        btnColor: "text-blue-600",
        btnHover: "hover:bg-blue-50",
        image: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/2-2.png"
    },
    {
        title: "Pyraminx",
        desc: "Learn to solve the Pyraminx with simple steps.",
        features: ["Corner-based methods", "Boosts spatial skills", "Easy to understand", "Great for all ages"],
        color: "bg-yellow-100",
        btnColor: "text-yellow-600",
        btnHover: "hover:bg-yellow-50",
        image: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/3-2.png"
    },
    {
        title: "2×2 Starter",
        desc: "Learn to solve the 2×2 cube quickly and easily.",
        features: ["Simple beginner methods", "Builds fast thinking", "Improves confidence", "Fun for young learners"],
        color: "bg-green-100",
        btnColor: "text-green-600",
        btnHover: "hover:bg-green-50",
        image: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/1-2.png"
    },
    {
        title: "Mirror Cube",
        desc: "Learn shape-based solving with the Mirror Cube.",
        features: ["Builds shape recognition", "Improves patience", "Sharpens visual skills", "Fun color-free solving"],
        color: "bg-purple-100",
        btnColor: "text-purple-600",
        btnHover: "hover:bg-purple-50",
        image: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/5-2.png"
    }
];

const Courses = () => {
    return (
        <section className="py-20 px-6 bg-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                <svg width="100%" height="100%">
                    <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                        <circle cx="20" cy="20" r="2" className="text-brand-orange" fill="currentColor" />
                    </pattern>
                    <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
                </svg>
            </div>

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-brand-orange font-bold uppercase tracking-widest text-sm">We Help Your Child Learn, Think & Grow</span>
                    <h2 className="text-5xl font-hand font-bold text-brand-heading mt-2">Explore Our Courses</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {courses.map((course, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            className={`rounded-3xl p-6 ${course.color} bg-opacity-50 border-2 border-transparent hover:border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col`}
                        >
                            <div className="h-40 mb-6 rounded-2xl overflow-hidden relative shadow-sm">
                                <img src={course.image} alt={course.title} className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500" />
                            </div>

                            <h3 className="text-2xl font-bold font-hand text-gray-800 mb-2">{course.title}</h3>
                            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.desc}</p>

                            <ul className="mb-6 space-y-2 flex-grow">
                                {course.features.map((f, i) => (
                                    <li key={i} className="flex items-center text-xs text-gray-600 font-medium">
                                        <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mr-2"></span>
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 rounded-xl font-bold bg-white shadow-sm flex items-center justify-center gap-2 ${course.btnColor} ${course.btnHover} transition-colors`}>
                                Learn More <ArrowRight size={16} />
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Courses;
