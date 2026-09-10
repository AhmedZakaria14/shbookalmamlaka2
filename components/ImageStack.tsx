'use client';

import { useState, useEffect } from 'react';
import Image from '@/components/SiteImage';
import { motion, AnimatePresence } from 'motion/react';

const images = [
  "/images/fencing.webp",
  "/images/car-shades.webp",
  "/images/warehouse.webp",
  "/images/privacy-screens.webp"
];

export default function ImageStack() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={index}
          initial={{ x: 200, y: -20, rotate: 10, opacity: 0, scale: 0.95 }}
          animate={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
          exit={{ x: -200, y: 20, rotate: -10, opacity: 0, scale: 0.95, zIndex: -1 }}
          transition={{ 
            type: "spring",
            stiffness: 120,
            damping: 20,
            mass: 1.2
          }}
          className="absolute inset-0 w-full h-full"
        >
          <div className="relative w-full h-full rounded-[2rem] rounded-tl-[6rem] rounded-br-[6rem] overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src={images[index]}
              alt="شبوك المملكة لخدمات الشبوك والمظلات"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority={index === 0}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

