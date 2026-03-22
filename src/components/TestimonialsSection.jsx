import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function TestimonialsSection() {
    const testimonials = [
        {
            name: "أحمد ياسين",
            role: "متدرب فئة ج",
            review: "تجربة رائعة بكل المقاييس. المدربون محترفون والسيارات حديثة جدًا. تمكنت من القيادة بثقة بعد فترة قصيرة.",
            rating: 5,
        },
        {
            name: "محمود الخطيب",
            role: "متدرب فئة د1",
            review: "أفضل مدرسة قيادة في دمشق. التدريب العملي دقيق وشامل، والمعاملة راقية جداً من كافة الكوادر.",
            rating: 5,
        },
        {
            name: "سارة خليل",
            role: "متدربة جديدة",
            review: "كنت أخاف جداً من القيادة، لكن أسلوب التدريب هنا ساعدني على التخلص من الخوف واجتياز الفحص من المرة الأولى.",
            rating: 5,
        },
    ];

    return (
        <section id="testimonials" className="py-24 bg-grayLight relative">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-primary font-bold tracking-wider uppercase bg-primary/10 px-4 py-2 rounded-full text-sm inline-block mb-4"
                    >
                        آراء المتدربين
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl lg:text-5xl font-black text-dark"
                    >
                        ماذا يقولون <span className="text-gradient">عنا</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-premium-hover transition-all group relative"
                        >
                            <Quote className="absolute top-6 right-6 text-primary/10" size={48} />

                            <div className="flex gap-1 text-amber-400 mb-6">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} size={20} fill="currentColor" />
                                ))}
                            </div>

                            <p className="text-gray-600 text-lg italic mb-6 leading-relaxed relative z-10">
                                "{testimonial.review}"
                            </p>

                            <div className="flex items-center gap-4 mt-auto">
                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
                                    {testimonial.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-dark">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
