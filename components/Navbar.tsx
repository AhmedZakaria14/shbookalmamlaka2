'use client';

import { useState, useEffect } from 'react';
import Image from '@/components/SiteImage';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, PhoneCall } from 'lucide-react';
import { PHONE_NUMBER, LOGO_URL } from '@/lib/constants';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <nav className={`sticky top-0 z-50 border-b border-sand-alt transition-all duration-400 ${isScrolled ? 'bg-white/95 backdrop-blur-lg shadow-sm py-3' : 'bg-sand-light/95 backdrop-blur-sm py-4 lg:py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-12 h-12 lg:w-16 lg:h-16 overflow-hidden rounded-xl">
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
              <span className="font-tajawal font-black text-xl lg:text-2xl tracking-tight text-green-dark leading-none">شبوك <span className="text-gold-base">المملكة</span></span>
              <span className="text-[#888] text-[8px] lg:text-[10px] font-tajawal font-bold tracking-wider uppercase mt-1">شبوك - مظلات - سواتر - حدادة</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1 lg:gap-3">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className={`rounded-lg px-2.5 py-2 text-[15px] font-bold transition-colors ${isActive(link.href) ? 'bg-sand-alt text-green-dark' : 'text-charcoal/80 hover:bg-sand-alt hover:text-green-dark'}`}
              >
                {link.name}
              </Link>
            ))}
            <a href={`tel:${PHONE_NUMBER}`} className="font-tajawal px-6 py-2.5 bg-green-saudi hover:bg-green-dark text-white font-bold flex items-center gap-2 rounded-xl transition-all duration-300 shadow-[0_4px_14px_0_rgba(0,108,53,0.2)]">
              <PhoneCall className="w-4 h-4 text-gold-base" />
              <span>اتصل بنا</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-green-dark p-2 rounded-md hover:bg-sand-alt transition-colors" aria-label={isMobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'} aria-expanded={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-sand-alt shadow-xl py-6 flex flex-col items-center gap-5 z-50">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`text-lg font-bold ${isActive(link.href) ? 'text-green-saudi' : 'text-charcoal'}`}
            >
              {link.name}
            </Link>
          ))}
          <a href={`tel:${PHONE_NUMBER}`} className="font-tajawal mt-3 px-8 py-3 bg-green-saudi text-white font-bold flex items-center gap-2 rounded-full w-4/5 justify-center">
            <PhoneCall className="w-5 h-5 text-gold-base" />
            <span>اتصل بنا</span>
          </a>
        </div>
      )}
    </nav>
  );
}

