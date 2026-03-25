import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";

export default function ContactSection() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-primaryUltraLight text-primary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            تواصل معنا
          </span>
          <h2 className="text-3xl lg:text-5xl font-black text-dark mb-4">
            {t("contact.title")}
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 shadow-card border border-gray-100 flex flex-col gap-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-dark">{t("contact.name")}</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t("contact.name")}
                    className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-dark">{t("contact.phone")}</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+965 XXXX XXXX"
                    className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-dark">{t("contact.email")}</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="email@example.com"
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-dark">{t("contact.message")}</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={t("contact.message")}
                  className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all resize-none"
                />
              </div>

              {submitted && (
                <div className="bg-green-50 text-primary text-sm font-semibold px-4 py-3 rounded-xl flex items-center gap-2">
                  <Icon icon="mdi:check-circle" width={18} />
                  تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.
                </div>
              )}

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="bg-green-gradient text-white font-bold py-3.5 rounded-xl text-base shadow-premium hover:shadow-premium-hover transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Icon icon="mdi:send" width={20} />
                {t("contact.send")}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            {/* Info cards */}
            {[
              { icon: "mdi:phone", label: t("contact.phone_label"), value: "+965 1234 5678", href: "tel:+96512345678" },
              { icon: "mdi:email", label: t("contact.email_label"), value: "info@afaqschool.com", href: "mailto:info@afaqschool.com" },
              { icon: "mdi:map-marker", label: "العنوان", value: "الكويت، شارع الخليج العربي", href: "#" },
            ].map((info) => (
              <a
                key={info.label}
                href={info.href}
                className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-card border border-gray-100 hover:border-primary/20 hover:shadow-card-hover transition-all duration-300 group"
              >
                <div className="bg-primaryUltraLight w-12 h-12 rounded-xl flex items-center justify-center group-hover:bg-primary transition-colors duration-300">
                  <Icon icon={info.icon} className="text-primary group-hover:text-white transition-colors" width={22} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-0.5">{info.label}</div>
                  <div className="font-bold text-dark text-sm">{info.value}</div>
                </div>
              </a>
            ))}

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/96512345678"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold py-4 rounded-2xl shadow-card hover:shadow-lg transition-all duration-300"
            >
              <Icon icon="mdi:whatsapp" width={24} />
              {t("contact.whatsapp")}
            </a>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-card border border-gray-100 h-48">
              <iframe
                title="موقع مدرسة آفاق"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115044.24297065827!2d47.899323!3d29.311166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3fcf9b0a0d5d4151%3A0x26da21c2b8cdc59b!2sKuwait%20City!5e0!3m2!1sar!2skw!4v1680000000000!5m2!1sar!2skw"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
