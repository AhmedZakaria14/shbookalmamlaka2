'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';

const images = [
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1781179083/%D8%B4%D8%A8%D9%88%D9%83_mlvsmm.png",
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1781180995/%D9%85%D8%B8%D9%84%D8%A7%D8%AA_wyqdg3.png",
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1781181600/%D9%87%D9%86%D8%A7%D8%AC%D8%B1_%D8%B5%D9%86%D8%A7%D8%B9%D9%8A%D8%A9_rhwudu.png",
  "https://res.cloudinary.com/dxvjqrb9l/image/upload/v1781183909/%D8%A7%D9%84%D8%B3%D9%88%D8%A7%D8%AA%D8%B1_hppzt5.png"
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
