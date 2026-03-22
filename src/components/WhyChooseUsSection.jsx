import { motion } from "framer-motion";
import { ShieldCheck, Car, Calendar, Zap, GraduationCap } from "lucide-react";

export default function WhyChooseUsSection() {
    const features = [
        {
            icon: <ShieldCheck size={40} />,
            title: "تدريب عملي مباشر",
            description: "نحرص على بناء مهاراتك من خلال التدريب المباشر على القيادة في ظروف حقيقية.",
        },
        {
            icon: <Car size={40} />,
            title: "سيارات تدريب مجهزة",
            description: "نمتلك أسطولاً من السيارات الحديثة والمجهزة بأحدث وسائل الأمان.",
        },
        {
            icon: <Calendar size={40} />,
            title: "مواعيد مرنة",
            description: "اختر الأوقات التي تناسب جدولك بكل راحة ومرونة.",
        },
        {
            icon: <Zap size={40} />,
            title: "تسجيل سريع",
            description: "إجراءات تسجيل سهلة وسريعة دون أي تعقيدات.",
        },
        {
            icon: <GraduationCap size={40} />,
            title: "متابعة حتى اكتساب الثقة",
            description: "نرافقك خطوة بخطوة حتى تصبح قادراً على القيادة بثقة تامة.",
        },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
    };

    return (
        <section id="features" className="py-24 bg-grayLight relative">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-primary font-bold tracking-wider uppercase bg-primary/10 px-4 py-2 rounded-full text-sm inline-block mb-4"
                    >
                        مزايا المدرسة
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl lg:text-5xl font-black text-dark"
                    >
                        لماذا نحن <span className="text-gradient">الخيار الأفضل؟</span>
                    </motion.h2>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center"
                >
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-premium-hover transition-all group flex flex-col items-center text-center"
                        >
                            <div className="w-20 h-20 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 mb-6">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-dark mb-4 group-hover:text-primary transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
