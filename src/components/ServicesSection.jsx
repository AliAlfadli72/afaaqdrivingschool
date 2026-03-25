import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const courses = [
  {
    icon: "mdi:school-outline",
    key: "beginner",
    duration: "6",
    price: "150",
    includes: ["20 ساعة عملية", "10 ساعات نظرية", "محاكاة الاختبار", "مدرب خاص"],
    popular: false,
    color: "from-blue-500 to-blue-600",
    lightColor: "bg-blue-50",
    textColor: "text-blue-500",
  },
  {
    icon: "mdi:steering",
    key: "advanced",
    duration: "4",
    price: "120",
    includes: ["15 ساعة عملية", "5 ساعات مراجعة", "تقييم مهاري", "شهادة متقدم"],
    popular: false,
    color: "from-purple-500 to-purple-600",
    lightColor: "bg-purple-50",
    textColor: "text-purple-500",
  },
  {
    icon: "mdi:account-star",
    key: "private",
    duration: "3",
    price: "200",
    includes: ["جلسات فردية", "جدول مرن", "تقرير تقدم أسبوعي", "أولوية الحجز"],
    popular: true,
    color: "from-primary to-primaryDark",
    lightColor: "bg-primaryUltraLight",
    textColor: "text-primary",
  },
  {
    icon: "mdi:book-open-variant",
    key: "theory",
    duration: "2",
    price: "80",
    includes: ["كتاب نظري كامل", "اختبارات تدريبية", "فيديوهات تعليمية", "توجيه مستمر"],
    popular: false,
    color: "from-amber-500 to-orange-500",
    lightColor: "bg-amber-50",
    textColor: "text-amber-500",
  },
];

export default function ServicesSection() {
  const { t } = useTranslation();

  return (
    <section id="services" className="section-padding bg-soft-gradient">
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
            برامجنا
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-dark mb-4">
            {t("courses.title")}
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            {t("courses.subtitle")}
          </p>
        </motion.div>

        {/* Course Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, i) => (
            <motion.div
              key={course.key}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative bg-white rounded-3xl p-6 shadow-card hover:shadow-card-hover border transition-all duration-300 card-hover flex flex-col ${
                course.popular ? "border-primary/30" : "border-gray-100"
              }`}
            >
              {/* Popular Badge */}
              {course.popular && (
                <div className="absolute -top-3 start-1/2 -translate-x-1/2 bg-green-gradient text-white text-xs font-bold px-4 py-1 rounded-full shadow-glow flex items-center gap-1">
                  <Icon icon="mdi:star" width={12} />
                  الأكثر طلباً
                </div>
              )}

              {/* Icon & Title */}
              <div className={`${course.lightColor} w-14 h-14 rounded-2xl flex items-center justify-center mb-4`}>
                <Icon icon={course.icon} className={course.textColor} width={28} />
              </div>

              <h3 className="text-lg font-bold text-dark mb-2">
                {t(`courses.${course.key}`)}
              </h3>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed flex-grow">
                {t(`courses.${course.key}Desc`)}
              </p>

              {/* Price & Duration */}
              <div className="flex items-center justify-between mb-4 py-3 border-y border-gray-100">
                <div>
                  <span className="text-2xl font-black text-dark">{course.price}</span>
                  <span className="text-sm text-gray-400 ms-1">{t("courses.kwd")}</span>
                </div>
                <div className="text-end">
                  <span className="text-sm text-gray-500">{course.duration} {t("courses.weeks")}</span>
                </div>
              </div>

              {/* Includes */}
              <ul className="flex flex-col gap-1.5 mb-6">
                {course.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                    <Icon icon="mdi:check-circle" className="text-primary shrink-0" width={16} />
                    {item}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                to="/contact"
                className={`w-full text-center py-3 rounded-2xl font-bold text-sm transition-all duration-300 ${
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
  );
}
