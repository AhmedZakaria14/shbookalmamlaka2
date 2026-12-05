import { Grid as GridIcon, Hammer, Warehouse, ShieldCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ServicesGrid({ limit }: { limit?: number }) {
  const services = [
    { title: 'تركيب الشبوك', icon: GridIcon, desc: 'توريد وتركيب الشبوك الحديدية والمجلفنة وفق المواصفات القياسية. مثالية لحماية المزارع والأراضي.', link: '/services' },
    { title: 'المظلات والسواتر', icon: ShieldCheck, desc: 'تصميم وتنفيذ مظلات عصرية للسيارات والساحات التجارية باستخدام أقمشة عازلة عالية الجودة.', link: '/services' },
    { title: 'أعمال الحدادة', icon: Hammer, desc: 'تشكيلات حديدية متينة تشمل البوابات والأسوار الأمنية والدرابزين بدقة في التصنيع.', link: '/hadada-saudi' },
    { title: 'بناء المستودعات', icon: Warehouse, desc: 'حلول متكاملة لبناء وتجهيز المستودعات التجارية والصناعية والهناجر من البداية للنهاية.', link: '/services' }
  ];

  const displayedServices = limit ? services.slice(0, limit) : services;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {displayedServices.map((service) => (
        <Link key={service.title} href={service.link} className="group flex flex-col rounded-2xl border border-sand-alt bg-white p-5 transition-colors hover:border-gold-base lg:p-6">
          <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-sand-light text-gold-dark">
            <service.icon size={24} aria-hidden="true" />
          </div>
          <h3 className="mb-2 font-tajawal text-xl font-black text-green-dark">{service.title}</h3>
          <p className="mb-5 flex-1 leading-relaxed text-iron">{service.desc}</p>
          <span className="flex items-center justify-between gap-2 border-t border-sand-alt pt-4 font-bold text-green-saudi">
            عرض التفاصيل <ArrowLeft size={17} aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
