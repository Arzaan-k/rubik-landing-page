import { motion } from 'framer-motion';
// Swiper for the carousel
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const cubeTypes = [
    { name: "2×2 Cube", img: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/1-2.png" },
    { name: "3×3 Cube", img: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/2-2.png" },
    { name: "4×4 Cube", img: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/Untitled-design-1.png" },
    { name: "Pyramix Cube", img: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/3-2.png" },
    { name: "Mirror Cube", img: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/5-2.png" },
    { name: "Skewb Cube", img: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/6-1.png" },
    { name: "Cylinder Cube", img: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/7.png" },
    { name: "Windmill Cube", img: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/8.png" },
    { name: "Megamix Cube", img: "https://rubikclassesbysneha.com/wp-content/uploads/2025/11/Untitled-design-29.png" },
];

const CubeCarousel = () => {
    return (
        <section className="py-20 px-6 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto text-center mb-12">
                <span className="text-brand-yellow font-bold uppercase tracking-widest text-sm">Discover</span>
                <h2 className="text-5xl font-hand font-bold text-brand-heading">Types of Cubes</h2>
            </div>

            <div className="max-w-7xl mx-auto">
                <Swiper
                    modules={[Autoplay, Navigation]}
                    spaceBetween={30}
                    slidesPerView={1}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 4 },
                    }}
                    autoplay={{ delay: 2500, disableOnInteraction: false }}
                    loop={true}
                    navigation={true}
                    className="py-10"
                >
                    {cubeTypes.map((cube, idx) => (
                        <SwiperSlide key={idx} className="pb-10">
                            <motion.div
                                whileHover={{ y: -10 }}
                                className="bg-white rounded-3xl p-4 shadow-lg border border-gray-100 text-center mx-2"
                            >
                                <div className="h-48 w-full flex items-center justify-center bg-gray-50 rounded-2xl mb-4 p-4">
                                    <img src={cube.img} alt={cube.name} className="max-h-full max-w-full object-contain drop-shadow-md" />
                                </div>
                                <h3 className="text-xl font-bold font-hand text-gray-800">{cube.name}</h3>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default CubeCarousel;
