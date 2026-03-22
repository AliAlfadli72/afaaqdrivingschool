import { motion } from "framer-motion";
import { MapPin, Phone, Mail, MessageSquare } from "lucide-react";

export default function ContactSection() {
    const contactInfo = [
        {
            icon: <MapPin size={24} />,
            title: "العنوان",
            details: "دمشق – شارع ابن عساكر – مقابل كازية مدخل شارع الأمين",
        },
        {
            icon: <Phone size={24} />,
            title: "رقم الهاتف",
            details: "+963 020 854 968",
        },
        {
            icon: <Mail size={24} />,
            title: "البريد الإلكتروني",
            details: "ayazanalali@gmail.com",
        },
    ];

    return (
        <section id="contact" className="py-24 bg-white relative">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Info Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary font-bold tracking-wider uppercase bg-primary/10 px-4 py-2 rounded-full text-sm inline-block mb-4">
                            معلومات التواصل
                        </span>
                        <h2 className="text-4xl lg:text-5xl font-black text-dark mb-6 leading-tight">
                            لا تتردد في <span className="text-gradient">التواصل معنا</span>
                        </h2>
                        <p className="text-gray-600 text-lg mb-10 leading-relaxed">
                            فريقنا جاهز للإجابة على كافة استفساراتكم ومساعدتكم في اختيار البرنامج التدريبي الأنسب لكم.
                        </p>

                        <div className="space-y-8 mb-10">
                            {contactInfo.map((info, idx) => (
                                <div key={idx} className="flex items-center gap-6 group">
                                    <div className="w-16 h-16 rounded-full bg-grayLight flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm group-hover:shadow-md">
                                        {info.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-dark group-hover:text-primary transition-colors">
                                            {info.title}
                                        </h4>
                                        <p className="text-gray-500">{info.details}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="https://wa.me/963020854968" // Placeholder
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-lg shadow-premium hover:shadow-[#25D366]/40 transition-all w-full md:w-auto justify-center"
                        >
                            <MessageSquare size={24} />
                            تواصل عبر واتساب
                        </motion.a>
                    </motion.div>

                    {/* Form / Map Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                        className="bg-grayLight p-8 lg:p-12 rounded-3xl shadow-lg border border-gray-100"
                    >
                        <h3 className="text-2xl font-bold text-dark mb-8">أرسل لنا رسالة</h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">الاسم الكامل</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all bg-white"
                                        placeholder="الاسم"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">رقم الهاتف</label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all bg-white direction-ltr"
                                        placeholder="09xx xxx xxx"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">الرسالة</label>
                                <textarea
                                    rows="4"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all bg-white resize-none"
                                    placeholder="كيف يمكننا مساعدتك؟"
                                ></textarea>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="button"
                                className="w-full bg-dark text-white py-4 rounded-xl font-bold text-lg hover:bg-black shadow-md hover:shadow-premium-hover transition-all"
                            >
                                إرسال الرسالة
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
