import { MessageCircle, Phone } from 'lucide-react';
import { PHONE_NUMBER, WHATSAPP_LINK } from '@/lib/constants';

export default function CTASection() {
  return (
    <section className="bg-sand-light px-4 py-12 lg:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 rounded-2xl bg-green-dark p-6 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="mb-3 font-tajawal text-2xl font-black sm:text-3xl">اطلب عرض سعر لمشروعك</h2>
          <p className="text-white/80">أرسل موقع المشروع والمقاسات المطلوبة عبر واتساب أو اتصل بنا لمناقشة التفاصيل.</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a href={WHATSAPP_LINK} className="site-button site-button-primary">
            <MessageCircle size={19} aria-hidden="true" /> واتساب
          </a>
          <a href={`tel:${PHONE_NUMBER}`} className="site-button site-button-outline">
            <Phone size={18} aria-hidden="true" /> <span dir="ltr">{PHONE_NUMBER}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
