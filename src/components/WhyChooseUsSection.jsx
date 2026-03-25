import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";

const features = [
  { icon: "mdi:shield-star", colorClass: "bg-green-50 text-primary", key: "feat1" },
  { icon: "mdi:steering", colorClass: "bg-blue-50 text-blue-500", key: "feat2" },
  { icon: "mdi:car-multiple", colorClass: "bg-amber-50 text-amber-500", key: "feat3" },
  { icon: "mdi:calendar-check", colorClass: "bg-purple-50 text-purple-500", key: "feat4" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function WhyChooseUsSection() {
  const { t } = useTranslation();

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-primaryUltraLight text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            مميزاتنا
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-dark mb-4">
            {t("why.title")}
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            {t("why.subtitle")}
          </p>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={feat.key}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-white rounded-3xl p-8 shadow-card hover:shadow-card-hover border border-gray-100 hover:border-primary/20 transition-all duration-300 card-hover text-center"
            >
              {/* Icon */}
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${feat.colorClass} mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <Icon icon={feat.icon} width={32} />
              </div>

              <h3 className="text-lg font-bold text-dark mb-3">
                {t(`why.${feat.key}`)}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {t(`why.${feat.key}Desc`)}
              </p>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-green-gradient rounded-t-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
