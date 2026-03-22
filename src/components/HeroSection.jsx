import { motion } from "framer-motion";
import { ShieldCheck, Award, CarFront } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background Image & Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1599839619722-eecda3d4e8b0?q=80&w=2070&auto=format&fit=crop')" }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-dark/90 to-primary/40 lg:from-dark/95 lg:to-primary/20"></div>
            </div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-start pt-20">
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl text-white"
                >
                    <h1 className="text-5xl lg:text-7xl font-black mb-6 leading-tight">
                        تعلم القيادة بثقة مع <span className="text-primary block mt-2">مدرسة آفاق</span>
                    </h1>
                    <p className="text-lg lg:text-xl text-gray-200 mb-10 leading-relaxed max-w-xl">
                        برامج تدريب عملية ومكثفة تساعدك على اكتساب مهارات القيادة بسرعة وثقة تحت إشراف أمهر المدربين.
                    </p>

                    <div className="flex flex-wrap gap-4 mb-12">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="/#steps"
                            className="bg-primary text-white px-8 py-4 rounded-full font-bold text-lg shadow-premium hover:shadow-premium-hover hover:bg-primaryDark transition-all"
                        >
                            سجل الآن
                        </motion.a>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="/contact"
                            className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
                        >
                            تواصل معنا
                        </motion.a>
                    </div>

                    {/* Trust Badges */}
                    <div className="flex flex-wrap gap-6 border-t border-white/20 pt-8">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/20 p-2 rounded-full">
                                <Award className="text-primary" size={24} />
                            </div>
                            <span className="font-semibold text-gray-200">تدريب عملي مباشر</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/20 p-2 rounded-full">
                                <ShieldCheck className="text-primary" size={24} />
                            </div>
                            <span className="font-semibold text-gray-200">سيارات مجهزة</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="bg-primary/20 p-2 rounded-full">
                                <CarFront className="text-primary" size={24} />
                            </div>
                            <span className="font-semibold text-gray-200">الخيار الأول</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
