import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

export default function HeroSection() {
  const { t } = useTranslation();

  const stats = [
    { value: t("hero.stat1"), label: t("hero.stat1Label"), icon: "mdi:account-group" },
    { value: t("hero.stat2"), label: t("hero.stat2Label"), icon: "mdi:check-decagram" },
    { value: t("hero.stat3"), label: t("hero.stat3Label"), icon: "mdi:star-circle" },
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-hero-gradient overflow-hidden pt-20">
      {/* Decorative blobs */}
      <div className="hero-blob bg-primary w-96 h-96 -top-20 -start-20" />
      <div className="hero-blob bg-primaryLight w-80 h-80 top-1/2 -end-20" />
      <div className="hero-blob bg-primaryDark w-64 h-64 bottom-0 start-1/3" />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#10B981 1px, transparent 1px), linear-gradient(90deg, #10B981 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[80vh] py-12">
          {/* Text Content */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 bg-primaryUltraLight text-primary font-semibold text-sm px-4 py-2 rounded-full border border-primaryLight">
                <Icon icon="mdi:check-circle" width={16} />
                مدرسة معتمدة رسمياً
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={fadeUp} className="text-4xl lg:text-6xl font-black text-dark leading-tight">
              {t("hero.title")}
              <span className="block text-gradient mt-1">
                {t("hero.titleHighlight")}
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p variants={fadeUp} className="text-lg text-gray-500 leading-relaxed max-w-xl">
              {t("hero.subtitle")}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-green-gradient text-white px-8 py-4 rounded-2xl font-bold text-base shadow-premium hover:shadow-premium-hover transition-all duration-300"
                >
                  <Icon icon="mdi:pencil-outline" width={20} />
                  {t("hero.cta1")}
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-dark border-2 border-grayMid hover:border-primary hover:text-primary px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300 bg-white"
                >
                  <Icon icon="mdi:phone-outline" width={20} />
                  {t("hero.cta2")}
                </Link>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-6 pt-4 border-t border-gray-100 mt-2"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="bg-primaryUltraLight p-2.5 rounded-xl">
                    <Icon icon={stat.icon} className="text-primary" width={22} />
                  </div>
                  <div>
                    <div className="text-xl font-black text-dark">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Hero Image + floating card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-premium-hover">
              <img
                src="/hero.png"
                alt="طالب يتعلم القيادة"
                className="w-full h-[520px] object-cover"
                loading="eager"
              />
              {/* Gradient overlay on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/20 to-transparent" />
            </div>

            {/* Floating badge - top */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -start-6 glass rounded-2xl p-4 shadow-card flex items-center gap-3"
            >
              <div className="bg-green-gradient p-2.5 rounded-xl">
                <Icon icon="mdi:shield-check" className="text-white" width={22} />
              </div>
              <div>
                <div className="font-bold text-dark text-sm">مدرب معتمد</div>
                <div className="text-xs text-gray-500">بخبرة +10 سنوات</div>
              </div>
            </motion.div>

            {/* Floating badge - bottom */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-6 -end-6 glass rounded-2xl p-4 shadow-card flex items-center gap-3"
            >
              <div className="bg-primaryUltraLight p-2.5 rounded-xl">
                <Icon icon="mdi:trophy" className="text-primary" width={22} />
              </div>
              <div>
                <div className="font-bold text-dark text-sm">98% نسبة نجاح</div>
                <div className="text-xs text-gray-500">من المستوى الأول</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
