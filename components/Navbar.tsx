'use client';

import { useState } from 'react';
import Image from '@/components/SiteImage';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, PhoneCall } from 'lucide-react';
import { PHONE_NUMBER, LOGO_URL } from '@/lib/constants';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'الرئيسية', href: '/' },
    { name: 'الخدمات', href: '/services' },
    { name: 'مشاريعنا', href: '/gallery' },
    { name: 'المدونة', href: '/blog' },
    { name: 'لماذا نحن', href: '/about' },
    { name: 'اتصل بنا', href: '/contact' },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav aria-label="القائمة الرئيسية" className="sticky top-0 z-50 border-b border-sand-alt bg-white/95 py-3 backdrop-blur-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-11 h-11 lg:w-12 lg:h-12 overflow-hidden rounded-xl">
              <Image 
                src={LOGO_URL} 
                alt="شبوك المملكة" 
                fill 
                sizes="64px"
                priority
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-tajawal font-black text-xl lg:text-2xl tracking-tight text-green-dark leading-none">شبوك <span className="text-gold-dark">المملكة</span></span>
              <span className="text-iron text-[8px] lg:text-[10px] font-tajawal font-bold tracking-wider uppercase mt-1">شبوك - مظلات - سواتر - حدادة</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-1 lg:gap-3">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`rounded-lg px-2.5 py-2 text-[15px] font-bold transition-colors ${isActive(link.href) ? 'bg-sand-light text-green-dark underline decoration-gold-base decoration-2 underline-offset-8' : 'text-charcoal/80 hover:bg-sand-alt hover:text-green-dark'}`}
              >
                {link.name}
              </Link>
            ))}
            <a href={`tel:${PHONE_NUMBER}`} className="font-tajawal px-6 py-2.5 bg-green-saudi hover:bg-green-dark text-white font-bold flex items-center gap-2 rounded-xl transition-all duration-300 ">
              <PhoneCall className="w-4 h-4 text-gold-base" />
              <span dir="ltr">{PHONE_NUMBER}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button type="button" className="lg:hidden text-green-dark p-2.5 rounded-lg border border-sand-alt hover:bg-sand-light transition-colors" aria-label={isMobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen((open) => !open)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-sand-alt shadow-xl p-4 grid grid-cols-2 gap-2 z-50">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`rounded-lg px-4 py-3 font-bold ${isActive(link.href) ? 'bg-sand-light text-green-saudi' : 'text-charcoal'}`}
            >
              {link.name}
            </Link>
          ))}
          <a href={`tel:${PHONE_NUMBER}`} className="font-tajawal col-span-2 mt-2 px-4 py-3 bg-green-saudi text-white font-bold flex items-center gap-2 rounded-lg justify-center">
            <PhoneCall className="w-5 h-5 text-gold-base" />
            <span>اتصل بنا</span>
          </a>
        </div>
      )}
    </nav>
  );
}

