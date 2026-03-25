import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import CTASection from "../components/CTASection";

const courseData = [
  {
    icon: "mdi:school-outline",
    key: "beginner",
    duration: "6",
    price: "150",
    lightColor: "bg-blue-50",
    textColor: "text-blue-500",
    incKeys: ["beginnerInc1", "beginnerInc2", "beginnerInc3", "beginnerInc4", "beginnerInc5", "beginnerInc6"],
    popular: false,
  },
  {
    icon: "mdi:steering",
    key: "advanced",
    duration: "4",
    price: "120",
    lightColor: "bg-purple-50",
    textColor: "text-purple-500",
    incKeys: ["advancedInc1", "advancedInc2", "advancedInc3", "advancedInc4", "advancedInc5", "advancedInc6"],
    popular: false,
  },
  {
    icon: "mdi:account-star",
    key: "private",
    duration: "3",
    price: "200",
    lightColor: "bg-primaryUltraLight",
    textColor: "text-primary",
    incKeys: ["privateInc1", "privateInc2", "privateInc3", "privateInc4", "privateInc5", "privateInc6"],
    popular: true,
  },
  {
    icon: "mdi:book-open-variant",
    key: "theory",
    duration: "2",
    price: "80",
    lightColor: "bg-amber-50",
    textColor: "text-amber-500",
    incKeys: ["theoryInc1", "theoryInc2", "theoryInc3", "theoryInc4", "theoryInc5", "theoryInc6"],
    popular: false,
  },
];

export default function Courses() {
  const { t } = useTranslation();

  return (
    <div className="pt-24">
      {/* Page Header */}
      <section className="section-padding bg-hero-gradient relative overflow-hidden">
        <div className="hero-blob bg-primary w-80 h-80 -top-10 -end-10" />
        <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block bg-primaryUltraLight text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              {t("courses.badge")}
            </span>
            <h1 className="text-4xl lg:text-6xl font-black text-dark mb-6">
              {t("courses.title")}
            </h1>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto leading-relaxed">
              {t("courses.subtitle")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="section-padding bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {courseData.map((course, i) => (
              <motion.div
                key={course.key}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`relative bg-white rounded-3xl p-8 shadow-card border transition-all duration-300 card-hover ${
                  course.popular ? "border-primary/30 ring-1 ring-primary/10" : "border-gray-100"
                }`}
              >
                {course.popular && (
                  <div className="absolute -top-3 start-6 bg-green-gradient text-white text-xs font-bold px-4 py-1 rounded-full shadow-glow flex items-center gap-1">
                    <Icon icon="mdi:star" width={12} />
                    {t("courses.popular")}
                  </div>
                )}

                <div className="flex items-start gap-5 mb-6">
                  <div className={`${course.lightColor} w-16 h-16 rounded-2xl flex items-center justify-center shrink-0`}>
                    <Icon icon={course.icon} className={course.textColor} width={30} />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-dark mb-1">
                      {t(`courses.${course.key}`)}
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {t(`courses.${course.key}Desc`)}
                    </p>
                  </div>
                </div>

                {/* Price & Duration */}
                <div className="flex items-center justify-between mb-6 p-4 bg-gray-50 rounded-2xl">
                  <div>
                    <div className="text-xs text-gray-400 mb-1">{t("courses.price")}</div>
                    <div className="flex items-end gap-1">
                      <span className="text-3xl font-black text-dark">{course.price}</span>
                      <span className="text-sm text-gray-400 mb-1">{t("courses.kwd")}</span>
                    </div>
                  </div>
                  <div className="text-end">
                    <div className="text-xs text-gray-400 mb-1">{t("courses.duration")}</div>
                    <div className="font-bold text-dark">{course.duration} {t("courses.weeks")}</div>
                  </div>
                </div>

                {/* Includes */}
                <div className="mb-6">
                  <div className="text-sm font-bold text-dark mb-3">{t("courses.includes")}:</div>
                  <ul className="grid grid-cols-2 gap-2">
                    {course.incKeys.map((incKey) => (
                      <li key={incKey} className="flex items-center gap-2 text-sm text-gray-600">
                        <Icon icon="mdi:check-circle" className="text-primary shrink-0" width={15} />
                        <span className="text-xs">{t(`courses.${incKey}`)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <Link
                  to="/contact"
                  className={`w-full block text-center py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 ${
                    course.popular
                      ? "bg-green-gradient text-white shadow-premium hover:shadow-premium-hover"
                      : "border-2 border-gray-200 text-dark hover:border-primary hover:text-primary"
                  }`}
                >
                  {t("courses.bookNow")}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Note */}
      <section className="section-padding bg-soft-gradient">
        <div className="container mx-auto px-6 lg:px-12 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-3xl p-10 shadow-card border border-gray-100">
              <Icon icon="mdi:help-circle" className="text-primary mx-auto mb-4" width={40} />
              <h3 className="text-2xl font-black text-dark mb-4">{t("courses.notSureTitle")}</h3>
              <p className="text-gray-500 leading-relaxed mb-6">{t("courses.notSureDesc")}</p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-green-gradient text-white font-bold px-8 py-3.5 rounded-2xl shadow-premium hover:shadow-premium-hover transition-all duration-300"
              >
                <Icon icon="mdi:chat-outline" width={20} />
                {t("courses.freeConsult")}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
