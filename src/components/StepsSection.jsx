import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";

const steps = [
  { num: "01", icon: "mdi:clipboard-text-outline", key: "s1" },
  { num: "02", icon: "mdi:book-open-page-variant", key: "s2" },
  { num: "03", icon: "mdi:car-side", key: "s3" },
  { num: "04", icon: "mdi:card-account-details", key: "s4" },
];

export default function StepsSection() {
  const { t } = useTranslation();

  return (
    <section id="steps" className="section-padding bg-white">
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
            خطواتنا
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-dark mb-4">
            {t("steps.title")}
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            {t("steps.subtitle")}
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="absolute top-10 start-[12.5%] end-[12.5%] h-0.5 bg-gradient-to-r from-primaryLight via-primary to-primaryLight hidden lg:block" />

          {steps.map((step, i) => (
            <motion.div
              key={step.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="flex flex-col items-center text-center relative"
            >
              {/* Step circle */}
              <div className="relative z-10 mb-6">
                <div className="w-20 h-20 bg-green-gradient rounded-full flex items-center justify-center shadow-glow animate-pulse-green">
                  <Icon icon={step.icon} className="text-white" width={32} />
                </div>
                {/* Step number badge */}
                <div className="absolute -top-2 -end-2 bg-white text-primary border-2 border-primary rounded-full w-7 h-7 flex items-center justify-center text-xs font-black shadow-sm">
                  {step.num}
                </div>
              </div>

              <h3 className="text-xl font-bold text-dark mb-2">
                {t(`steps.${step.key}`)}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[180px]">
                {t(`steps.${step.key}Desc`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
