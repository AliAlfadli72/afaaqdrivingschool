import { motion } from "framer-motion";
import { PhoneCall, CalendarPlus } from "lucide-react";

export default function StepsSection() {
    const steps = [
        {
            id: "01",
            icon: <PhoneCall size={32} />,
            title: "تواصل معنا",
            description: "تواصل عبر الهاتف أو واتساب للتعرف على المدرسة.",
        },
        {
            id: "02",
            icon: <CalendarPlus size={32} />,
            title: "تحديد الموعد",
            description: "اختر الموعد الذي يناسبك لزيارتنا وإتمام التسجيل.",
        },
        // {
        //     id: "03",
        //     icon: <ListSelect size={32} />,
        //     title: "اختيار البرنامج",
        //     description: "أخبرنا بمستواك لنحدد لك البرنامج أو الفئة المناسبة.",
        // },
        // {
        //     id: "04",
        //     icon: <SteeringWheel size={32} />,
        //     title: "بدء التدريب",
        //     description: "انطلق بسياراتنا المجهزة وابدأ رحلة القيادة بثقة.",
        // },
    ];

    return (
        <section id="steps" className="py-24 bg-dark text-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl -mx-32 -my-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mx-32 -my-32"></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-primary font-bold tracking-wider uppercase bg-primary/20 px-4 py-2 rounded-full text-sm inline-block mb-4"
                    >
                        مسار الحصول على الرخصة
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl lg:text-5xl font-black"
                    >
                        خطوات <span className="text-primary">التسجيل</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
                    {/* Connecting Line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent -translate-y-1/2 z-0"></div>

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.2, type: "spring", stiffness: 100 }}
                            className="relative z-10 flex flex-col items-center text-center group"
                        >
                            <div className="relative w-24 h-24 rounded-full bg-dark border-4 border-gray-800 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white group-hover:border-primaryDark transition-all duration-300 shadow-premium">
                                {step.icon}
                                <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primaryDark flex items-center justify-center text-white text-xs font-bold shadow-md">
                                    {step.id}
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                                {step.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                {step.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
