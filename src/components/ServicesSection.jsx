import { motion } from "framer-motion";
import { Car, Clock, Map, BookOpen, Activity } from "lucide-react";

export default function ServicesSection() {
    const services = [
        {
            icon: <Car size={48} />,
            title: "تعليم قيادة للمبتدئين",
            description: "برنامج شامل ينقلك من الصفر إلى إتقان القيادة بأمان وثقة تامة.",
            features: ["أساسيات القيادة", "التدريب على المواقف", "التحكم بالسيارة"],
            color: "from-primary to-primaryDark",
            delay: 0,
            featured: true,
        },
        {
            icon: <Clock size={48} />,
            title: "دروس قيادة مكثفة",
            description: "برنامج سريع لأصحاب الوقت الضيق للوصول إلى الجاهزية بأسرع وقت.",
            features: ["حصص يومية", "تركيز عالٍ", "تقييم مستمر"],
            color: "from-emerald-400 to-emerald-600",
            delay: 0.2,
        },
        {
            icon: <Map size={48} />,
            title: "تدريب عملي داخل المدينة",
            description: "التأهيل التام للقيادة في الازدحام المروري والتقاطعات المعقدة.",
            features: ["التعامل مع الازدحام", "الإشارات المرورية", "الركن الموازي"],
            color: "from-emerald-400 to-emerald-600",
            delay: 0.4,
        },
        {
            icon: <BookOpen size={48} />,
            title: "تعليم أساسيات القيادة",
            description: "تعلم قوانين السير، الإشارات المروية، والفحص الميكانيكي البسيط.",
            features: ["قوانين السير", "الأسعافات الأولية", "المعرفة الميكانيكية"],
            color: "from-emerald-400 to-emerald-600",
            delay: 0.6,
        },
        {
            icon: <Activity size={48} />,
            title: "جلسات تقوية المهارات",
            description: "جلسات مخصصة لحاملي الرخص الذين يرغبون باستعادة ثقتهم ومهاراتهم.",
            features: ["كسر حاجز الخوف", "القيادة الليلية", "الطرق السريعة"],
            color: "from-emerald-400 to-emerald-600",
            delay: 0.8,
        },
    ];

    return (
        <section id="services" className="py-24 bg-white relative">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-primary font-bold tracking-wider uppercase bg-primary/10 px-4 py-2 rounded-full text-sm inline-block mb-4"
                    >
                        خدماتنا
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl lg:text-5xl font-black text-dark"
                    >
                        برامج <span className="text-gradient">التدريب المتاحة</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-600 mt-6 text-lg"
                    >
                        نحن نقدم مجموعة متكاملة من الخدمات التي تلبي كافة احتياجاتك لتصبح سائقاً محترفاً.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch justify-center">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: service.delay }}
                            className={`relative bg-white rounded-3xl p-8 flex flex-col transition-transform hover:-translate-y-4 ${service.featured
                                ? "shadow-2xl border-2 border-primary transform md:-translate-y-4 z-10"
                                : "shadow-xl border border-gray-100 opacity-90 hover:opacity-100"
                                }`}
                        >
                            {service.featured && (
                                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-primaryDark text-white px-6 py-1 rounded-full text-sm font-bold shadow-md">
                                    الأكثر طلباً
                                </div>
                            )}

                            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center text-white bg-gradient-to-br ${service.color} shadow-lg mb-8 mx-auto shrink-0`}>
                                {service.icon}
                            </div>

                            <h3 className="text-2xl font-bold text-center text-dark mb-4 group-hover:text-primary transition-colors">
                                {service.title}
                            </h3>

                            <p className="text-gray-600 text-center mb-8 flex-grow">
                                {service.description}
                            </p>

                            <ul className="space-y-3 mb-8">
                                {service.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2 text-dark font-medium justify-center">
                                        <span className="w-2 h-2 rounded-full bg-primary inline-block"></span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <div className="text-center mt-auto">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={`w-full py-4 rounded-xl font-bold transition-all shadow-md ${service.featured
                                        ? "bg-primary text-white hover:bg-primaryDark hover:shadow-premium-hover"
                                        : "bg-gray-100 text-dark hover:bg-gray-200"
                                        }`}
                                >
                                    سجل في البرنامج
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
