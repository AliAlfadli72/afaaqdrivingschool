import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Icon } from "@iconify/react";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-gray-400">
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="bg-green-gradient p-2.5 rounded-xl">
                <Icon icon="mdi:car-key" className="text-white" width={24} />
              </div>
              <div>
                <div className="text-white font-black text-lg">مدرسة <span className="text-primary">آفاق</span></div>
                <div className="text-xs text-gray-500">لتعليم القيادة</div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed">{t("footer.desc")}</p>
            <div className="flex gap-3 mt-2">
              {[
                { icon: "mdi:whatsapp", href: "https://wa.me/96512345678" },
                { icon: "mdi:instagram", href: "#" },
                { icon: "mdi:twitter", href: "#" },
              ].map((social) => (
                <a
                  key={social.icon}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/5 hover:bg-primary rounded-xl flex items-center justify-center transition-colors duration-300"
                >
                  <Icon icon={social.icon} className="text-gray-300 hover:text-white" width={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">{t("footer.links")}</h3>
            <ul className="flex flex-col gap-2.5">
              {[
                { name: t("nav.home"), path: "/" },
                { name: t("nav.about"), path: "/about" },
                { name: t("nav.courses"), path: "/courses" },
                { name: t("nav.contact"), path: "/contact" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <Icon icon="mdi:chevron-left" width={14} />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">{t("footer.contact")}</h3>
            <div className="flex flex-col gap-3">
              {[
                { icon: "mdi:phone", value: "+965 1234 5678" },
                { icon: "mdi:email", value: "info@afaqschool.com" },
                { icon: "mdi:map-marker", value: "الكويت، شارع الخليج العربي" },
              ].map((item) => (
                <div key={item.value} className="flex items-center gap-3 text-sm">
                  <Icon icon={item.icon} className="text-primary shrink-0" width={16} />
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-600">
            © {year} مدرسة آفاق. {t("footer.rights")}
          </p>
          <div className="flex items-center gap-1 text-xs text-gray-600">
            <span>صُنع بـ</span>
            <Icon icon="mdi:heart" className="text-red-500" width={14} />
            <span>في الكويت</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
