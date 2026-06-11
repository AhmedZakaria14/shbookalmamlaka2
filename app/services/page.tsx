import Image from 'next/image';
import { ShieldCheck, Grid as GridIcon, Factory, Ruler, Building2, ChevronLeft } from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/constants';
import CTASection from '@/components/CTASection';

export default function ServicesPage() {
  const services = [
    { 
      title: 'تركيب الشبوك', 
      icon: GridIcon, 
      desc: 'نحن نعتبر الرواد في توريد وتركيب الشبوك الحديدية والمجلفنة وفق المواصفات القياسية والهندسية. نقوم بتنفيذ شبوك المزارع، شبوك الأراضي البيضاء، شبوك الملاعب، وشبوك المنشآت الصناعية. تتميز خدماتنا باستخدام شبوك مقاومة للصدأ وعوامل التعرية مع أعمدة متينة مثبتة بدقة.',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop',
      features: ['شبوك مجلفنة', 'مقاومة عالية للصدأ', 'تركيب سريع واحترافي', 'أسعار تنافسية']
    },
    { 
      title: 'المظلات والسواتر', 
      icon: GridIcon, 
      desc: 'تصميم وتنفيذ كافة أنواع المظلات (مظلات سيارات، مظلات مواقف، مظلات مسابح، مظلات مدارس) باستخدام أفضل أنواع الأقمشة (PVC, PVDF) واللكسان. نوفر تصاميم عصرية تناسب الفلل والقصور والهيئات الحكومية مع ضمان الحماية التامة من الشمس والمطر.',
      image: 'https://images.unsplash.com/photo-1594904351111-a072f80b1a71?q=80&w=1200&auto=format&fit=crop',
      features: ['تظليل 100%', 'أقمشة كورية وألمانية', 'هياكل حديدية قوية', 'تصاميم مبتكرة']
    },
    { 
      title: 'أعمال الحدادة', 
      icon: Factory, 
      desc: 'نقدم خدمات حدادة احترافية تشمل تصنيع وتركيب البوابات (بوابات ليزر، بوابات عادية، بوابات سحابة)، الأسوار الحديدية، الدرابزين، والشبابيك الأمنية. نجمع بين الفن في التصميم والقوة في التنفيذ لضمان الأمان والجمال.',
      image: 'https://images.unsplash.com/photo-1513467655676-561b7d489a88?q=80&w=1200&auto=format&fit=crop',
      features: ['بوابات ذكية', 'قص ليزر دقيق', 'لحام متين', 'دهانات مقاومة للصدأ']
    },
    { 
      title: 'بناء المستودعات والهناجر', 
      icon: Ruler, 
      desc: 'متخصصون في تصميم وإنشاء المستودعات والهناجر الكبرى للمصانع والمخازن. نقوم بكافة المراحل من الحفر والقواعد وتوريد الحديد والزنك وحتى التشطيب النهائي. نلتزم بكود البناء السعودي واشتراطات السلامة (الدفاع المدني).',
      image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?q=80&w=1200&auto=format&fit=crop',
      features: ['مساحات شاسعة', 'عزل حراري متميز', 'مطابقة لاشتراطات الدفاع المدني', 'تجهيز متكامل']
    }
  ];

  return (
    <div className="pt-8 bg-sand-light">
      {/* Page Header */}
      <section className="bg-green-dark py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 h-full">
            {[...Array(48)].map((_, i) => (
              <div key={i} className="border-[0.5px] border-white/20"></div>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="font-tajawal text-5xl lg:text-6xl font-black mb-6">خدماتنا المتكاملة</h1>
          <p className="text-xl font-cairo text-sand-light max-w-2xl mx-auto">نقدم حلولاً إنشائية ومعدنية احترافية نغطي بها كافة احتياجات حماية وتطوير مشاريعكم في المملكة.</p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
          {services.map((service, idx) => (
            <div key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16`}>
              <div className="flex-1 w-full relative">
                 <div className={`absolute -inset-4 bg-gradient-to-tr ${idx % 2 === 0 ? 'from-gold-base/30 to-green-saudi/10' : 'from-green-saudi/30 to-gold-base/10'} rounded-[3rem] transform ${idx % 2 === 0 ? 'rotate-2' : '-rotate-2'}`}></div>
                 <div className="relative aspect-video lg:aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                  <Image 
                    src={service.image} 
                    alt={service.title} 
                    fill 
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority={idx === 0}
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                 </div>
              </div>
              <div className="flex-1 text-right">
                <div className="inline-flex items-center gap-2 mb-6 text-gold-dark bg-gold-base/10 px-4 py-2 rounded-full">
                  <service.icon className="w-5 h-5" />
                  <span className="font-tajawal font-bold">خدمة معتمدة</span>
                </div>
                <h2 className="font-tajawal text-4xl font-black text-green-dark mb-6">{service.title}</h2>
                <p className="text-lg text-iron font-cairo leading-relaxed mb-8">
                  {service.desc}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-10">
                  {service.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-green-dark font-cairo font-bold">
                      <ShieldCheck className="w-5 h-5 text-gold-base shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <a 
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`أرغب في الاستفسار عن خدمة: ${service.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-green-saudi hover:bg-green-dark text-white rounded-full font-tajawal font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  <span className="text-lg">اطلب الخدمة الآن</span>
                  <ChevronLeft className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
