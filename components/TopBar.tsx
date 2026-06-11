import { MapPin } from 'lucide-react';
import { PHONE_NUMBER } from '@/lib/constants';

export default function TopBar() {
  return (
    <div className="bg-green-dark text-[11px] md:text-sm py-2.5 text-center text-white/90 font-medium z-50 relative border-b border-gold-base/20 font-cairo">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2">
        <MapPin className="w-3.5 h-3.5 text-gold-base" />
        <span>نخدم جميع مناطق المملكة العربية السعودية | للتواصل المباشر: </span>
        <a href={`tel:${PHONE_NUMBER}`} className="text-gold-base hover:text-white font-bold transition-colors shadow-sm" dir="ltr">{PHONE_NUMBER}</a>
      </div>
    </div>
  );
}
