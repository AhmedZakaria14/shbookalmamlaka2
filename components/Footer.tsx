import Image from '@/components/SiteImage';
import Link from 'next/link';
import { Phone, MapPin, Mail, ShieldCheck } from 'lucide-react';
import { PHONE_NUMBER, EMAIL, ADDRESS, LOGO_URL, VISION_2030_LOGO_URL } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-green-superdark pt-16 pb-8 border-t border-gold-base/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12 text-right" dir="rtl">
          <div className="md:col-span-1 border-r border-white/5 pr-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-12 h-12 overflow-hidden rounded-lg">
                <Image 
                  src={LOGO_URL} 
                  alt="شبوك المملكة" 
                  fill 
                  sizes="48px"
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-tajawal font-black text-2xl text-white tracking-wide">شبوك <span className="text-gold-base">المملكة</span></span>
            </div>
            <p className="text-sand-alt/60 font-cairo text-sm leading-loose mb-8">
              شريكك الموثوق في المملكة العربية السعودية لكافة أعمال الشبوك والمظلات وبناء المستودعات بجودة تدوم طويلاً.
            </p>
            <div className="relative w-32 h-16 opacity-70 hover:opacity-100 transition-opacity">
              <Image 
                src={VISION_2030_LOGO_URL} 
                alt="Saudi Vision 2030" 
                fill 
                sizes="128px"
                className="object-contain object-right"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          
          <div>
            <h3 className="font-tajawal font-bold text-white text-lg mb-6 flex items-center gap-2">
              <div className="w-1.5 h-4 bg-gold-base rounded-full"></div>
              روابط سريعة
            </h3>
            <ul className="space-y-4 font-cairo text-sand-alt/70">
              <li><Link href="/" className="hover:text-gold-base hover:-translate-x-1 inline-block transition-all underline-offset-4 hover:underline">الرئيسية</Link></li>
              <li><Link href="/services" className="hover:text-gold-base hover:-translate-x-1 inline-block transition-all underline-offset-4 hover:underline">خدماتنا</Link></li>
              <li><Link href="/gallery" className="hover:text-gold-base hover:-translate-x-1 inline-block transition-all underline-offset-4 hover:underline">مشاريعنا</Link></li>
              <li><Link href="/hadada-saudi" className="hover:text-gold-base hover:-translate-x-1 inline-block transition-all underline-offset-4 hover:underline">ورشة أعمال الحدادة</Link></li>
              <li><Link href="/blog" className="hover:text-gold-base hover:-translate-x-1 inline-block transition-all underline-offset-4 hover:underline">المدونة والمقالات</Link></li>
              <li><Link href="/about" className="hover:text-gold-base hover:-translate-x-1 inline-block transition-all underline-offset-4 hover:underline">من نحن</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-tajawal font-bold text-white text-lg mb-6 flex items-center gap-2">
              <div className="w-1.5 h-4 bg-gold-base rounded-full"></div>
              حضورنا
            </h3>
            <ul className="space-y-4 font-cairo text-sand-alt/70">
              <li><Link href="/services#fencing" className="hover:text-gold-base hover:-translate-x-1 inline-block transition-all underline-offset-4 hover:underline">شبوك الرياض والوسطى</Link></li>
              <li><span className="hover:text-gold-base hover:-translate-x-1 inline-block transition-all">شبوك وتظليل بجدة ومكة</span></li>
              <li><span className="hover:text-gold-base hover:-translate-x-1 inline-block transition-all">مظلات وسواتر الشرقية والدمام</span></li>
              <li><span className="hover:text-gold-base hover:-translate-x-1 inline-block transition-all">خدماتنا في كافة مناطق المملكة</span></li>
            </ul>
          </div>

          <div>
            <h3 className="font-tajawal font-bold text-white text-lg mb-6 flex items-center gap-2">
              <div className="w-1.5 h-4 bg-gold-base rounded-full"></div>
              قنوات الاتصال
            </h3>
            <ul className="space-y-5 font-cairo text-sand-alt/70">
              <li className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 hover:border-gold-base/30 transition-colors">
                <Phone className="w-5 h-5 text-gold-base shrink-0" />
                <a href={`tel:${PHONE_NUMBER}`} dir="ltr" className="hover:text-white font-bold transition-colors">{PHONE_NUMBER}</a>
              </li>
              <li className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 hover:border-gold-base/30 transition-colors">
                <Mail className="w-5 h-5 text-gold-base shrink-0" />
                <a href={`mailto:${EMAIL}`} className="hover:text-white font-bold transition-colors text-xs overflow-hidden text-ellipsis">{EMAIL}</a>
              </li>
              <li className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 hover:border-gold-base/30 transition-colors">
                <MapPin className="w-5 h-5 text-gold-base shrink-0" />
                <span className="text-xs">{ADDRESS}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-8 flex flex-col md:flex-row items-center justify-center gap-6 text-white" dir="rtl">
          <div className="flex items-center gap-3">
             <ShieldCheck className="w-8 h-8 text-gold-base" />
             <span className="font-tajawal font-bold text-lg">تم التنفيذ وفق كود البناء السعودي</span>
          </div>
          <div className="w-px h-8 bg-white/10 hidden md:block"></div>
          <p className="font-cairo text-sand-alt/70 text-sm">نلتزم بأعلى معايير الجودة والأمان في جميع مشاريعنا</p>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 order-2 md:order-1">
            <p className="text-sand-alt/40 text-sm font-cairo">
              © {new Date().getFullYear()} شبوك المملكة. جميع الحقوق محفوظة.
            </p>
            <div className="w-1 h-1 rounded-full bg-white/10 hidden md:block"></div>
            <p className="text-sand-alt/40 text-[10px] md:text-sm font-cairo" dir="rtl">
              تم تصميم وتطوير الموقع بواسطة <a href="https://nasharhub.com" target="_blank" rel="noopener noreferrer" className="text-gold-base/60 hover:text-gold-base hover:underline transition-all">NasharHub.com</a>
            </p>
          </div>
          <p className="text-sand-alt/40 text-sm font-cairo tracking-wider order-1 md:order-2" dir="ltr">
            shbookalmamlaka.com
          </p>
        </div>
      </div>
    </footer>
  );
}

