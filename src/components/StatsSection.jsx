import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";

const stats = [
  { icon: "mdi:account-group", key: "s1", color: "text-primary bg-primaryUltraLight" },
  { icon: "mdi:check-decagram", key: "s2", color: "text-blue-500 bg-blue-50" },
  { icon: "mdi:briefcase-clock", key: "s3", color: "text-amber-500 bg-amber-50" },
  { icon: "mdi:human-male-board", key: "s4", color: "text-purple-500 bg-purple-50" },
];

export default function StatsSection() {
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
          className="text-center mb-14"
        >
          <h2 className="text-3xl lg:text-4xl font-black text-dark mb-4">
            {t("stats.title")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="relative rounded-3xl p-8 bg-white border border-gray-100 shadow-card text-center card-hover overflow-hidden"
            >
              {/* Decorative circle */}
              <div className="absolute -top-6 -end-6 w-20 h-20 rounded-full bg-primaryUltraLight opacity-50" />
              
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 ${stat.color}`}
              >
                <Icon icon={stat.icon} width={28} />
              </div>
              <div className="text-4xl font-black text-dark mb-1">
                {t(`stats.${stat.key}`)}
              </div>
              <div className="text-gray-500 text-sm font-medium">
                {t(`stats.${stat.key}Label`)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
