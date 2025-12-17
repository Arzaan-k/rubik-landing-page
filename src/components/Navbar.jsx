import { Phone, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <nav className="w-full bg-brand-yellow px-6 py-4 relative z-50 shadow-sm">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex-shrink-0">
                    <img
                        src="https://rubikclassesbysneha.com/wp-content/uploads/2025/01/IMG-20251107-WA0004-removebg-preview.png"
                        alt="Rubik Classes Logo"
                        className="h-16 md:h-20 w-auto object-contain"
                    />
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8 font-medium text-brand-heading">
                    <a href="#" className="hover:text-white transition-colors">HOME</a>
                    <a href="#about" className="hover:text-white transition-colors">ABOUT US</a>
                    <div className="relative group cursor-pointer flex items-center gap-1 hover:text-white transition-colors">
                        <span>COURSES</span>
                        <ChevronDown size={16} />
                    </div>
                    <a href="#" className="hover:text-white transition-colors">PAY NOW</a>
                </div>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-6">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-brand-pink text-white px-6 py-2.5 rounded-full font-medium shadow-button flex items-center gap-2"
                    >
                        <span className="rotate-45">🚀</span> Contact Us
                    </motion.button>

                    <div className="flex items-center gap-2 text-white">
                        <Phone size={24} className="fill-current" />
                        <div className="flex flex-col leading-tight">
                            <span className="text-xs opacity-90">Call Us</span>
                            <span className="font-bold">+91 8468879708</span>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Button (Placeholder) */}
                <div className="md:hidden">
                    <button className="text-white p-2">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
