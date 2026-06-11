'use client';

import { WHATSAPP_LINK, PHONE_NUMBER } from '@/lib/constants';
import { Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FloatingContactButtons() {
  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-4 pointer-events-none">
      <AnimatePresence>
        {/* WhatsApp Button */}
        <motion.a
          key="whatsapp-float"
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          whileHover={{ scale: 1.1 }}
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto w-14 h-14 flex items-center justify-center bg-[#25D366] text-white rounded-full shadow-2xl transition-colors hover:bg-[#20bd5a] group relative"
          aria-label="تواصل معنا عبر الواتساب"
        >
          {/* Official WhatsApp SVG Icon */}
          <svg 
            viewBox="0 0 24 24" 
            width="32" 
            height="32" 
            fill="currentColor"
          >
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298L10.75 10.3c.043.091.072.197.014.312-.058.116-.087.188-.173.289l-.26.306c-.087.101-.18.211-.077.387.103.176.459.758.985 1.226.677.602 1.248.789 1.427.874.18.085.284.073.391-.051s.462-.536.585-.717c.124-.18.249-.151.42-.087s1.085.512 1.272.6c.188.088.312.132.358.21.046.078.046.453-.098.859zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.435 5.176L2 22l4.957-1.3c1.465.82 3.153 1.3 4.982 1.3 5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.634 0-3.146-.473-4.415-1.29l-.317-.205-2.946.772.785-2.868-.225-.358C4.077 14.85 3.6 13.489 3.6 12c0-4.632 3.768-8.4 8.4-8.4s8.4 3.768 8.4 8.4-3.768 8.4-8.4 8.4z" />
          </svg>
          <span className="absolute right-full mr-3 bg-green-dark text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
            واتساب
          </span>
        </motion.a>

        {/* Phone Button */}
        <motion.a
          key="phone-float"
          initial={{ scale: 0, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.1 }}
          href={`tel:${PHONE_NUMBER}`}
          className="pointer-events-auto w-14 h-14 flex items-center justify-center bg-green-dark text-white rounded-full shadow-2xl transition-colors hover:bg-green-800 group relative"
          aria-label="اتصل بنا الآن"
        >
          <Phone className="w-7 h-7" />
          <span className="absolute right-full mr-3 bg-green-dark text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
            إتصل بنا
          </span>
        </motion.a>
      </AnimatePresence>
    </div>
  );
}
