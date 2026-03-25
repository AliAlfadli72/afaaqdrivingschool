import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";

const faqKeys = ["q1", "q2", "q3", "q4", "q5"];

export default function FAQSection() {
  const { t } = useTranslation();
  const [openIdx, setOpenIdx] = useState(null);

  return (
    <section className="section-padding bg-soft-gradient">
      <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-primaryUltraLight text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            FAQ
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-dark mb-4">
            {t("faq.title")}
          </h2>
          <p className="text-gray-500 text-lg">{t("faq.subtitle")}</p>
        </motion.div>

        {/* FAQ Items */}
        <div className="flex flex-col gap-3">
          {faqKeys.map((key, i) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                openIdx === i ? "border-primary/30 shadow-card-hover" : "border-gray-100 shadow-card"
              }`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-start"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
              >
                <span className="font-bold text-dark text-base">{t(`faq.${key}`)}</span>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ms-4 ${
                    openIdx === i
                      ? "bg-primary text-white rotate-45"
                      : "bg-grayLight text-gray-500"
                  }`}
                >
                  <Icon icon="mdi:plus" width={18} />
                </div>
              </button>

              <AnimatePresence>
                {openIdx === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="px-6 pb-5 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-4">
                      {t(`faq.${key.replace("q", "a")}`)}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
