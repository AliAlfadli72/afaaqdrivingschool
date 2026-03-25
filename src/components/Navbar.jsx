import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { useTranslation } from "react-i18next";
import clsx from "clsx";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const isAr = i18n.language === "ar";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleLang = () => {
    const newLang = isAr ? "en" : "ar";
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.courses"), path: "/courses" },
    { name: t("nav.contact"), path: "/contact" },
  ];

  return (
    <nav
      className={clsx(
        "fixed top-0 w-full z-50 transition-all duration-500",
        scrolled
          ? "bg-white/95 backdrop-blur-xl shadow-premium py-3 border-b border-gray-100"
          : "bg-white/80 backdrop-blur-md py-5"
      )}
    >
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative bg-green-gradient p-2.5 rounded-xl shadow-glow group-hover:scale-110 transition-transform duration-300">
            <Icon icon="mdi:car-key" className="text-white" width={26} />
            <div className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-bold text-dark">
              مدرسة <span className="text-gradient">آفاق</span>
            </span>
            <span className="text-[10px] text-gray-400 font-medium tracking-wide">
              {isAr ? "لتعليم القيادة" : "Driving School"}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={clsx(
                  "font-semibold text-sm transition-all duration-200 relative group",
                  location.pathname === link.path
                    ? "text-primary"
                    : "text-dark hover:text-primary"
                )}
              >
                {link.name}
                <span
                  className={clsx(
                    "absolute -bottom-1 h-0.5 bg-green-gradient transition-all duration-300 rounded-full",
                    isAr ? "right-0" : "left-0",
                    location.pathname === link.path
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            ))}
          </div>

          {/* Language Switcher */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 text-sm font-semibold text-gray-600 hover:text-primary border border-gray-200 hover:border-primary rounded-full px-3 py-1.5 transition-all duration-200"
          >
            <Icon icon="mdi:translate" width={16} />
            {t("nav.lang")}
          </button>

          {/* CTA Button */}
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
            <Link
              to="/contact"
              className="bg-green-gradient text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-premium hover:shadow-premium-hover transition-all duration-300"
            >
              {t("nav.register")}
            </Link>
          </motion.div>
        </div>

        {/* Mobile: lang + hamburger */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggleLang}
            className="text-gray-600 hover:text-primary transition-colors"
          >
            <Icon icon="mdi:translate" width={22} />
          </button>
          <button
            className="text-dark hover:text-primary transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            <Icon icon={isOpen ? "mdi:close" : "mdi:menu"} width={28} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white border-t border-gray-100 shadow-xl overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={clsx(
                    "font-semibold text-base py-2 border-b border-gray-50 transition-colors",
                    location.pathname === link.path
                      ? "text-primary"
                      : "text-dark hover:text-primary"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                className="bg-green-gradient text-white text-center px-6 py-3 rounded-full font-bold shadow-md mt-2"
              >
                {t("nav.register")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
