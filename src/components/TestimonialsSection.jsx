import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Icon } from "@iconify/react";
import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "أحمد الكندي",
    role: "طالب - حصل على رخصته",
    text: "تجربة رائعة مع مدرسة آفاق، المدربون محترفون جداً والشرح واضح. حصلت على رخصتي من أول اختبار!",
    rating: 5,
    avatar: "/student.png",
  },
  {
    name: "سارة المطيري",
    role: "طالبة - دورة خاصة",
    text: "انصح الكل بمدرسة آفاق، الجو مريح والمدرب صبور جداً معي. الأسعار معقولة والخدمة ممتازة.",
    rating: 5,
    avatar: "/student.png",
  },
  {
    name: "محمد العجمي",
    role: "طالب - دورة مبتدئ",
    text: "من أفضل مدارس القيادة في المنطقة، التعليم منهجي وممتاز. السيارات حديثة ونظيفة جداً.",
    rating: 5,
    avatar: "/student.png",
  },
  {
    name: "نور الرشيدي",
    role: "طالبة - تحضير نظري",
    text: "المواد النظرية شاملة جداً وساعدتني أفهم كل قواعد المرور. نجحت من أول محاولة الحمد لله.",
    rating: 5,
    avatar: "/student.png",
  },
];

export default function TestimonialsSection() {
  const { t } = useTranslation();

  return (
    <section className="section-padding bg-soft-gradient">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-primaryUltraLight text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            آراء طلابنا
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-dark mb-4">
            {t("testimonials.title")}
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            {t("testimonials.subtitle")}
          </p>
        </motion.div>

        {/* Swiper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={true}
            className="pb-12"
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <div className="bg-white rounded-3xl p-7 shadow-card border border-gray-100 flex flex-col gap-4 h-full">
                  {/* Stars */}
                  <div className="flex gap-1">
                    {Array.from({ length: t.rating }).map((_, si) => (
                      <Icon key={si} icon="mdi:star" className="text-amber-400" width={18} />
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="relative">
                    <Icon
                      icon="mdi:format-quote-open"
                      className="text-primary/20 absolute -top-2 -start-1"
                      width={32}
                    />
                    <p className="text-gray-600 text-sm leading-relaxed pt-4">
                      {t.text}
                    </p>
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-100">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-primaryLight"
                    />
                    <div>
                      <div className="font-bold text-dark text-sm">{t.name}</div>
                      <div className="text-gray-400 text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
