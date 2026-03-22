import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function AboutSection() {
    return (
        <section id="about" className="py-24 bg-white relative overflow-hidden">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Image Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="absolute -inset-4 bg-primary/10 rounded-3xl transform rotate-3"></div>
                        <img
                            src="https://images.unsplash.com/photo-1549317336-206569e8475c?q=80&w=2070&auto=format&fit=crop"
                            alt="مدرب قيادة"
                            className="relative z-10 rounded-2xl shadow-premium w-full object-cover h-[500px]"
                        />

                        {/* Floating Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-gray-100 hidden md:flex"
                        >
                            <div className="bg-primary text-white p-4 rounded-full">
                                <span className="text-3xl font-black block">15+</span>
                            </div>
                            <div>
                                <span className="block font-bold text-dark text-lg">سنة من الخبرة</span>
                                <span className="text-gray-500 text-sm">في تعليم القيادة</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col gap-6"
                    >
                        <div className="inline-block">
                            <span className="bg-primary/10 text-primary font-bold px-4 py-2 rounded-full text-sm">
                                من نحن
                            </span>
                        </div>

                        <h2 className="text-4xl lg:text-5xl font-black text-dark leading-tight">
                            الخيار الأول في <span className="text-gradient">تعليم القيادة</span>
                        </h2>

                        <p className="text-lg text-gray-600 leading-relaxed">
                            مدرسة متخصصة في تعليم قيادة السيارات تقدم برامج تدريب عملية ومكثفة للمبتدئين والراغبين بتطوير مهاراتهم.
                        </p>

                        <ul className="flex flex-col gap-4 mt-4">
                            {[
                                "تدريب عملي مباشر.",
                                "سيارات تدريب مجهزة.",
                                "متابعة حتى اكتساب الثقة."
                            ].map((item, index) => (
                                <li key={index} className="flex items-center gap-3">
                                    <CheckCircle2 className="text-primary" size={24} />
                                    <span className="text-dark font-medium text-lg">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-8">
                            <motion.a
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                href="/about"
                                className="inline-block border-2 border-primary text-primary font-bold px-8 py-3 rounded-full hover:bg-primary hover:text-white transition-all shadow-md"
                            >
                                اقرأ المزيد عنا
                            </motion.a>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
