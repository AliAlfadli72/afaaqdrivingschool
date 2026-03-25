import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

export default function CTASection() {
  const { t } = useTranslation();

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-green-gradient" />
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      {/* Blobs */}
      <div className="absolute top-0 start-0 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 end-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-8 backdrop-blur-sm">
              <Icon icon="mdi:car-key" className="text-white" width={40} />
            </div>

            <h2 className="text-3xl lg:text-5xl font-black text-white mb-6 leading-tight">
              {t("cta.title")}
            </h2>
            <p className="text-white/80 text-lg mb-10 leading-relaxed">
              {t("cta.subtitle")}
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-white text-primary font-bold px-10 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 text-base"
                >
                  <Icon icon="mdi:pencil-outline" width={20} />
                  {t("cta.btn")}
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <a
                  href="tel:+96512345678"
                  className="inline-flex items-center gap-2 border-2 border-white/60 text-white font-bold px-10 py-4 rounded-2xl hover:bg-white/10 transition-all duration-300 text-base"
                >
                  <Icon icon="mdi:phone-outline" width={20} />
                  {t("cta.btn2")}
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
