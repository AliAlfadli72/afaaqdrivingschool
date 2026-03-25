import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";
import ContactSection from "../components/ContactSection";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="pt-24">
      {/* Page Header */}
      <section className="py-20 bg-hero-gradient relative overflow-hidden">
        <div className="hero-blob bg-primary w-80 h-80 -top-20 -start-20" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-primaryUltraLight text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              تواصل معنا
            </span>
            <h1 className="text-4xl lg:text-6xl font-black text-dark mb-4">
              {t("contact.title")}
            </h1>
            <p className="text-gray-500 text-xl max-w-xl mx-auto leading-relaxed">
              {t("contact.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Business Hours Banner */}
      <section className="bg-white border-b border-gray-100">
        <div className="container mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: "mdi:clock-outline", text: "السبت - الخميس: 8 ص - 8 م" },
              { icon: "mdi:phone", text: "+965 1234 5678" },
              { icon: "mdi:map-marker-outline", text: "الكويت، شارع الخليج العربي" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-sm text-gray-600">
                <Icon icon={item.icon} className="text-primary" width={18} />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
