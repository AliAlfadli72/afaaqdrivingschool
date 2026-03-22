import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function CTASection() {
    return (
        <section className="py-24 relative overflow-hidden bg-primary">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}></div>

            <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto"
                >
                    <h2 className="text-4xl lg:text-6xl font-black text-white mb-6 leading-tight">
                        هل أنت مستعد لقيادة سيارتك الخاصة؟
                    </h2>
                    <p className="text-xl text-white/80 mb-10">
                        سجل الآن وابدأ فورًا رحلة التعليم والتدريب لنيل شهادتك وقيادة سيارتك بكل ثقة ومسؤولية.
                    </p>

                    <motion.a
                        href="/#contact"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center gap-3 bg-white text-primary px-10 py-5 rounded-full font-bold text-xl shadow-premium hover:shadow-xl transition-all"
                    >
                        سجل الآن
                        <ArrowLeft size={24} />
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
