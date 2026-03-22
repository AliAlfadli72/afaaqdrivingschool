import { motion } from "framer-motion";
import { CarFront, Truck, Bus } from "lucide-react";

export default function LicenseCategoriesSection() {
    const categories = [
        {
            icon: <CarFront size={48} />,
            title: "الفئة ج (خصوصي)",
            description: "تدريب شامل لقيادة السيارات الخاصة بكفاءة وأمان في كافة الظروف المرورية.",
            features: ["سيارات حديثة", "مدربين معتمدين", "حصص مرنة"],
            color: "from-blue-500 to-blue-700",
            delay: 0,
        },
        {
            icon: <Bus size={48} />,
            title: "الفئة د1 (عمومي صغير)",
            description: "برنامج مكثف لقيادة المركبات العمومية الصغيرة لنقل الركاب باحترافية.",
            features: ["تدريب نظري وعملي", "تركيز على السلامة", "إعداد للاختبار"],
            color: "from-primary to-primaryDark",
            delay: 0.2,
            featured: true,
        },
        {
            icon: <Truck size={48} />,
            title: "الفئة د2 (عمومي كبير)",
            description: "التأهيل التام لقيادة المركبات الثقيلة والمعدات الضخمة وتلبية احتياجات السوق.",
            features: ["مناهج متخصصة", "مدربين ذوي خبرة", "شهادات معتمدة"],
            color: "from-amber-500 to-amber-700",
            delay: 0.4,
        },
    ];

    return (
        <section id="categories" className="py-24 bg-white relative">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-primary font-bold tracking-wider uppercase bg-primary/10 px-4 py-2 rounded-full text-sm inline-block mb-4"
                    >
                        مسارات التدريب
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl lg:text-5xl font-black text-dark"
                    >
                        فئات <span className="text-gradient">الرخص المتاحة</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 mt-6 text-lg"
                    >
                        اختر الفئة التي تناسب احتياجاتك وابدأ رحلتك التدريبية معنا اليوم.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    {categories.map((cat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: cat.delay }}
                            className={`relative bg-white rounded-3xl p-8 transition-transform hover:-translate-y-4 ${cat.featured
                                    ? "shadow-2xl border-2 border-primary transform md:-translate-y-4 z-10"
                                    : "shadow-xl border border-gray-100 opacity-90 hover:opacity-100"
                                }`}
                        >
                            {cat.featured && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-primaryDark text-white px-6 py-1 rounded-full text-sm font-bold shadow-md">
                                    الأكثر طلباً
                                </div>
                            )}

                            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br ${cat.color} shadow-lg mb-8 mx-auto`}>
                                {cat.icon}
                            </div>

                            <h3 className="text-2xl font-bold text-center text-dark mb-4 group-hover:text-primary transition-colors">
                                {cat.title}
                            </h3>

                            <p className="text-gray-600 text-center mb-8 h-20">
                                {cat.description}
                            </p>

                            <ul className="space-y-3 mb-8">
                                {cat.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2 text-dark font-medium justify-center">
                                        <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="text-center">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`w-full py-4 rounded-xl font-bold transition-all shadow-md ${cat.featured
                                            ? "bg-primary text-white hover:bg-primaryDark hover:shadow-premium-hover"
                                            : "bg-gray-100 text-dark hover:bg-gray-200"
                                        }`}
                                >
                                    اختيار الفئة
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
