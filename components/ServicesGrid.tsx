import { Grid as GridIcon, Factory, Ruler, ChevronLeft } from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/constants';
import Link from 'next/link';

export default function ServicesGrid({ limit }: { limit?: number }) {
  const services = [
    { title: 'تركيب الشبوك', icon: GridIcon, desc: 'توريد وتركيب الشبوك الحديدية والمجلفنة وفق المواصفات القياسية. مثالية لحماية المزارع والأراضي.', link: '/services' },
    { title: 'المظلات والسواتر', icon: GridIcon, desc: 'تصميم وتنفيذ مظلات عصرية للسيارات والساحات التجارية باستخدام أقمشة عازلة عالية الجودة.', link: '/services' },
    { title: 'أعمال الحدادة', icon: Factory, desc: 'تشكيلات حديدية متينة تشمل البوابات والأسوار الأمنية والدرابزين بدقة في التصنيع.', link: '/services' },
    { title: 'بناء المستودعات', icon: Ruler, desc: 'حلول متكاملة لبناء وتجهيز المستودعات التجارية والصناعية والهناجر من البداية للنهاية.', link: '/services' }
  ];

  const displayedServices = limit ? services.slice(0, limit) : services;

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {displayedServices.map((service, idx) => (
        <div key={idx} className="group bg-sand-light rounded-2xl p-5 sm:p-8 lg:p-10 border border-sand-alt border-t-2 border-t-gold-base/60 hover:bg-white hover:border-gold-base/60 shadow-sm hover:shadow-[0_15px_40px_rgb(0,0,0,0.06)] transition-all duration-300">
          <div className="flex items-start gap-3 sm:gap-6">
            <div className="w-10 h-10 sm:w-16 sm:h-16 shrink-0 bg-sand-alt rounded-2xl shadow-sm border border-sand-alt flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <service.icon className="w-5 h-5 sm:w-8 sm:h-8 text-gold-dark" />
            </div>
            <div>
              <h3 className="font-tajawal text-2xl font-black text-green-dark mb-3">{service.title}</h3>
              <p className="text-iron font-cairo leading-relaxed mb-6">
                {service.desc}
              </p>
              <Link href={service.link} className="inline-flex items-center gap-2 text-green-saudi font-bold hover:text-gold-dark transition-colors group/link cursor-pointer bg-white px-5 py-2 rounded-lg border border-sand-alt shadow-sm text-sm">
                <span>عرض التفاصيل</span>
                <ChevronLeft className="w-4 h-4 group-hover/link:-translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
