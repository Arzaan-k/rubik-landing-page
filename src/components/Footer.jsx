import { Phone, Mail, MapPin, Facebook, Youtube, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-20 pb-10 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">

                {/* Brand */}
                <div className="space-y-6">
                    <h2 className="text-3xl font-hand font-bold text-brand-yellow">Rubik Classes</h2>
                    <p className="text-gray-400 leading-relaxed">
                        Together, we can nurture growth and build confidence. Unlock your child's potential with us.
                    </p>
                    <div className="flex gap-4">
                        <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-pink transition-colors"><Facebook size={18} /></a>
                        <a href="https://www.instagram.com/rubik_classes_bysneha?utm_source=qr&igsh=MTQwaWJpenA0azFybg==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-pink transition-colors"><Instagram size={18} /></a>
                        <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-pink transition-colors"><Youtube size={18} /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-xl font-bold mb-6">Quick Links</h3>
                    <ul className="space-y-4 text-gray-400">
                        <li><a href="#" className="hover:text-brand-yellow transition-colors">Home</a></li>
                        <li><a href="#about" className="hover:text-brand-yellow transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-brand-yellow transition-colors">Courses</a></li>
                        <li><a href="#" className="hover:text-brand-yellow transition-colors">Contact Us</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-xl font-bold mb-6">Contact Us</h3>
                    <ul className="space-y-4 text-gray-400">
                        <li className="flex items-start gap-3">
                            <Phone className="shrink-0 text-brand-yellow" size={20} />
                            <span>+91 8468879708</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <Mail className="shrink-0 text-brand-yellow" size={20} />
                            <span>info@rubikclasses.com</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <MapPin className="shrink-0 text-brand-yellow" size={20} />
                            <span>Online & Offline Classes Available</span>
                        </li>
                    </ul>
                </div>

                {/* CTA */}
                <div className="bg-brand-pink/10 p-6 rounded-2xl border border-brand-pink/20">
                    <h3 className="text-xl font-bold mb-2">Join As a Teacher</h3>
                    <p className="text-gray-400 text-sm mb-4">Are you passionate about cubes? Join our team!</p>
                    <a href="https://wa.me/918468879708?text=Hi%20want%20to%20join%20as%20a%20teacher" target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-brand-pink text-white py-2 rounded-lg font-bold hover:bg-white hover:text-brand-pink transition-colors">
                        Apply Now
                    </a>
                </div>

            </div>

            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
                <p>Copyright @ 2025 Rubik Classes. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
