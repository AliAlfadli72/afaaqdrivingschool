import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Icon } from "@iconify/react";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 end-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="bg-white rounded-2xl px-4 py-3 shadow-card border border-gray-100 text-sm font-semibold text-dark whitespace-nowrap"
          >
            تواصل معنا عبر واتساب 👋
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href="https://wa.me/96512345678"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl animate-pulse-green"
        whileHover={{ scale: 1.12 }}
        whileTap={{ scale: 0.95 }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <Icon icon="mdi:whatsapp" width={30} />
      </motion.a>
    </div>
  );
}
