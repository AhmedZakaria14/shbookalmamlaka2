import Image from 'next/image';
import { Camera, ChevronLeft } from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/constants';
import CTASection from '@/components/CTASection';

export default function GalleryPage() {
  const projects = [
    { title: 'تأمين مزارع كبرى', category: 'شبوك وبوابات', location: 'الرياض', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop' },
    { title: 'مواقف تجارية للهيئات', category: 'مظلات وسواتر', location: 'جدة', image: 'https://images.unsplash.com/photo-1594904351111-a072f80b1a71?q=80&w=800&auto=format&fit=crop' },
    { title: 'بوابات قص ليزر حديثة', category: 'أعمال الحدادة', location: 'الدمام', image: 'https://images.unsplash.com/photo-1513467655676-561b7d489a88?q=80&w=800&auto=format&fit=crop' },
    { title: 'مستودع لوجستي ضخم', category: 'مستودعات', location: 'القصيم', image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=800&auto=format&fit=crop' },
    { title: 'مرافق حكومية - مكة', category: 'مقاولات عامة', location: 'مكة المكرمة', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800&auto=format&fit=crop' },
    { title: 'شبوك حماية أراضي', category: 'شبوك', location: 'المدينة المنورة', image: 'https://images.unsplash.com/photo-1513467655676-561b7d489a88?q=80&w=800&auto=format&fit=crop' },
    { title: 'مظلات سيارات سكنية', category: 'مظلات', location: 'تبوك', image: 'https://images.unsplash.com/photo-1532003885409-ed84d334f6cc?q=80&w=800&auto=format&fit=crop' },
    { title: 'هناجر حديدية صناعية', category: 'مستودعات', location: 'الجبيل', image: 'https://images.unsplash.com/photo-1613545325278-f24b0cae1224?q=80&w=800&auto=format&fit=crop' },
    { title: 'أسوار أمنية عالية', category: 'حدادة', location: 'حائل', image: 'https://images.unsplash.com/photo-1503387837-b15997e19b0d?q=80&w=800&auto=format&fit=crop' },
  ];

  return (
    <div className="bg-sand-light">
      {/* Header */}
      <section className="bg-green-saudi py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-3 mb-6 bg-white/10 px-6 py-2 rounded-full border border-white/20">
            <Camera className="w-5 h-5 text-gold-base" />
            <span className="font-tajawal font-bold italic underline-offset-4 decoration-gold-base">فخورون بأعمالنا</span>
          </div>
          <h1 className="font-tajawal text-5xl lg:text-7xl font-black mb-8 leading-tight">معرض مشاريعنا المنفذة</h1>
          <p className="text-xl font-cairo text-white/80 max-w-2xl mx-auto">تصفح مجموعة مختارة من المشاريع التي تعكس التزامنا بالجودة والاحترافية في كافة مناطق المملكة.</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((item, idx) => (
            <div key={idx} className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={idx < 6}
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-dark/95 via-green-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-8 text-right">
                <div className="flex justify-between items-center mb-4">
                  <span className="px-4 py-1.5 bg-gold-base/10 text-gold-dark text-xs font-tajawal font-black rounded-full border border-gold-base/20">{item.category}</span>
                  <span className="text-iron text-sm font-cairo font-bold">{item.location}</span>
                </div>
                <h3 className="font-tajawal text-2xl font-black text-green-dark group-hover:text-gold-base transition-colors">{item.title}</h3>
              </div>
              <div className="absolute bottom-10 left-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-green-saudi shadow-lg">
                  <ChevronLeft className="w-6 h-6" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center">
            <p className="text-iron font-cairo text-lg mb-8">هل لديك مشروع مماثل؟ دعنا نساعدك في تنفيذه.</p>
            <a href={WHATSAPP_LINK} className="inline-flex items-center gap-3 px-10 py-5 bg-green-dark text-white rounded-full font-tajawal font-black text-xl hover:bg-green-saudi transition-all shadow-xl">
                اطلب استشارة مجانية لمشروعك
            </a>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
