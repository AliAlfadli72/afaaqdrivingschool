import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";
import CTASection from "../components/CTASection";

const stats = [
  { icon: "mdi:briefcase-clock", key: "years", value: "+10", color: "text-primary bg-primaryUltraLight" },
  { icon: "mdi:account-group", key: "students", value: "+500", color: "text-blue-500 bg-blue-50" },
  { icon: "mdi:check-decagram", key: "rate", value: "98%", color: "text-amber-500 bg-amber-50" },
  { icon: "mdi:human-male-board", key: "instructors", value: "+20", color: "text-purple-500 bg-purple-50" },
];

export default function About() {
  const { t } = useTranslation();

  const values = [
    { icon: "mdi:shield-star", titleKey: "val1", descKey: "val1Desc" },
    { icon: "mdi:heart-outline", titleKey: "val2", descKey: "val2Desc" },
    { icon: "mdi:safety-goggles", titleKey: "val3", descKey: "val3Desc" },
  ];

  const teamFeats = ["teamFeat1", "teamFeat2", "teamFeat3", "teamFeat4"];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="section-padding bg-hero-gradient relative overflow-hidden">
        <div className="hero-blob bg-primary w-80 h-80 -top-20 -start-20" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block bg-primaryUltraLight text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
                {t("about.badge")}
              </span>
              <h1 className="text-4xl lg:text-6xl font-black text-dark mb-6 leading-tight">
                {t("about.title")}
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                {t("about.desc")}
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: "mdi:target", titleKey: "mission", descKey: "missionDesc" },
                  { icon: "mdi:eye-outline", titleKey: "vision", descKey: "visionDesc" },
                ].map((item) => (
                  <div key={item.titleKey} className="bg-white rounded-2xl p-5 shadow-card border border-gray-100">
                    <div className="bg-primaryUltraLight w-10 h-10 rounded-xl flex items-center justify-center mb-3">
                      <Icon icon={item.icon} className="text-primary" width={20} />
                    </div>
                    <h3 className="font-bold text-dark mb-1 text-sm">{t(`about.${item.titleKey}`)}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed">{t(`about.${item.descKey}`)}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-premium-hover">
                <img src="/classroom.png" alt={t("about.title")} className="w-full h-[420px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/20 to-transparent rounded-3xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white rounded-3xl p-7 border border-gray-100 shadow-card text-center card-hover"
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 ${stat.color}`}>
                  <Icon icon={stat.icon} width={28} />
                </div>
                <div className="text-4xl font-black text-dark mb-1">{stat.value}</div>
                <div className="text-gray-500 text-sm">{t(`about.${stat.key}`)}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-soft-gradient">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl lg:text-4xl font-black text-dark mb-4">{t("about.valuesTitle")}</h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {values.map((val, i) => (
              <motion.div
                key={val.titleKey}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-8 shadow-card border border-gray-100 text-center card-hover"
              >
                <div className="bg-primaryUltraLight w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5">
                  <Icon icon={val.icon} className="text-primary" width={30} />
                </div>
                <h3 className="font-bold text-dark text-xl mb-3">{t(`about.${val.titleKey}`)}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t(`about.${val.descKey}`)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Instructors */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl overflow-hidden shadow-premium-hover"
            >
              <img src="/hero.png" alt={t("about.teamTitle")} className="w-full h-[360px] object-cover" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <span className="inline-block bg-primaryUltraLight text-primary text-sm font-semibold px-4 py-1.5 rounded-full">
                {t("about.teamBadge")}
              </span>
              <h2 className="text-3xl font-black text-dark">{t("about.teamTitle")}</h2>
              <p className="text-gray-500 leading-relaxed">{t("about.teamDesc")}</p>
              <ul className="flex flex-col gap-3">
                {teamFeats.map((key) => (
                  <li key={key} className="flex items-center gap-3 text-sm text-gray-600">
                    <Icon icon="mdi:check-circle" className="text-primary shrink-0" width={18} />
                    {t(`about.${key}`)}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
