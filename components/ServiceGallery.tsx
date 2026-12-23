'use client';

import { useState, useEffect } from 'react';
import Image from '@/components/SiteImage';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export default function ServiceGallery({ images, title }: { images: string[], title: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative aspect-video lg:aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white group">
      {images.map((img, idx) => (
        <Image
          key={idx}
          src={img}
          alt={`${title} - صورة ${idx + 1}`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className={`object-cover transition-opacity duration-1000 ${
            idx === currentIndex ? 'opacity-100 relative' : 'opacity-0 absolute inset-0'
          }`}
          priority={idx === 0}
          referrerPolicy="no-referrer"
        />
      ))}

      {images.length > 1 && (
        <>
          {/* Navigation Buttons */}
          <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)}
              className="w-10 h-10 bg-white/80 hover:bg-white text-green-dark rounded-full flex items-center justify-center backdrop-blur-sm transition-all"
              aria-label="السابق"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
              className="w-10 h-10 bg-white/80 hover:bg-white text-green-dark rounded-full flex items-center justify-center backdrop-blur-sm transition-all"
              aria-label="التالي"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          </div>

          {/* Indicators */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  idx === currentIndex ? 'bg-gold-base w-6' : 'bg-white/60 hover:bg-white'
                }`}
                aria-label={`انتقل للصورة ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

