import { PHONE_NUMBER } from '@/lib/constants';
import { Metadata } from 'next';
import dynamic from 'next/dynamic';
import Image from '@/components/SiteImage';
import { ShieldCheck, Grid as GridIcon, Factory, Ruler, Building2, ChevronLeft } from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/constants';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: `خدمات تركيب الشبوك والمظلات والمستودعات | ${PHONE_NUMBER}`,
  description: 'اكتشف خدماتنا الشاملة في تركيب الشبوك وتوريدها، تنفيذ المظلات والسواتر، أعمال الحدادة، وبناء المستودعات. نوفر لك الجودة العالية بتغطية تشمل 13 منطقة.',
  alternates: {
    canonical: 'https://www.shbookalmamlaka.com/services',
  },
  openGraph: {
    title: 'خدمات تركيب الشبوك، المظلات والمستودعات',
    description: 'خبراء في توريد وتركيب الشبوك، المظلات، السواتر، الحدادة، المستودعات. تنفيذ أعمالنا بـ 13 منطقة بالمملكة.',
    url: 'https://www.shbookalmamlaka.com/services',
  }
}

// Dynamically import the carousel slide gallery to split the slide handlers
const ServiceGallery = dynamic(() => import('@/components/ServiceGallery'), {
  ssr: true,
  loading: () => <div className="aspect-video lg:aspect-[4/3] rounded-[2.5rem] bg-sand-alt animate-pulse w-full h-full" />
});

export default function ServicesPage() {
  const services = [
    { 
      title: 'تركيب الشبوك', 
      icon: GridIcon, 
      desc: 'نحن نعتبر الرواد في توريد وتركيب الشبوك الحديدية والمجلفنة وفق المواصفات القياسية والهندسية. نقوم بتنفيذ شبوك المزارع، شبوك الأراضي البيضاء، شبوك الملاعب، وشبوك المنشآت الصناعية. تتميز خدماتنا باستخدام شبوك مقاومة للصدأ وعوامل التعرية مع أعمدة متينة مثبتة بدقة.',
      images: [
        'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-1.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-2.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-3.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-4.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-5.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-6.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-7.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-8.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-9.jpg'
      ],
      features: ['شبوك مجلفنة', 'مقاومة عالية للصدأ', 'تركيب سريع واحترافي', 'أسعار تنافسية']
    },
    { 
      title: 'تركيب المظلات', 
      icon: GridIcon, 
      desc: 'تصميم وتنفيذ كافة أنواع المظلات (مظلات سيارات، مظلات مواقف، مظلات مسابح، مظلات مدارس) باستخدام أفضل أنواع الأقمشة (PVC, PVDF) واللكسان. نوفر تصاميم عصرية تناسب الفلل والقصور والهيئات الحكومية مع ضمان الحماية التامة من الشمس والمطر.',
      images: [
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-13.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-14.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-15.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-16.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-17.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-18.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-19.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-20.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-21.jpg'
      ],
      features: ['تظليل 100%', 'أقمشة كورية وألمانية', 'هياكل حديدية قوية', 'تصاميم مبتكرة']
    },
    { 
      title: 'تركيب السواتر', 
      icon: ShieldCheck, 
      desc: 'تركيب جميع أنواع السواتر للحوش والأسوار والأسطح لتوفير الخصوصية التامة والحماية. نوفر سواتر حديد المجدول والشرائح، سواتر قماشية، وسواتر خشبية (بلاستيك)، بتصاميم عصرية وألوان تتناسب مع دهانات وديكورات الفلل.',
      images: [
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية37.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية38.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية39.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية40.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية41.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية42.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية46.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية47.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية57.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية58.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية60.jpg'
      ],
      features: ['خصوصية 100%', 'مقاومة للرياح الشديدة', 'ألوان متعددة', 'تصاميم عصرية']
    },
    { 
      title: 'أعمال الحدادة', 
      icon: Factory, 
      desc: 'نقدم خدمات حدادة احترافية تشمل تصنيع وتركيب البوابات (بوابات ليزر، بوابات عادية، بوابات سحابة)، الأسوار الحديدية، الدرابزين، والشبابيك الأمنية. نجمع بين الفن في التصميم والقوة في التنفيذ لضمان الأمان والجمال.',
      images: [
        '/images/iron_gate.png',
        '/images/iron_welding.png'
      ],
      features: ['بوابات ذكية', 'قص ليزر دقيق', 'لحام متين', 'دهانات مقاومة للصدأ']
    },
    { 
      title: 'بناء المستودعات والهناجر', 
      icon: Ruler, 
      desc: 'متخصصون في تصميم وإنشاء المستودعات والهناجر الكبرى للمصانع والمخازن. نقوم بكافة المراحل من الحفر والقواعد وتوريد الحديد والزنك وحتى التشطيب النهائي. نلتزم بكود البناء السعودي واشتراطات السلامة (الدفاع المدني).',
      images: [
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-1.jpeg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-1.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-1.png',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-1.webp',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-2.jpeg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-2.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-2.png',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-2.webp',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-3.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-4.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-5.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-6.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-7.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-8.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-9.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-10.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-11.jpg',
        'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-12.jpg'
      ],
      features: ['مساحات شاسعة', 'عزل حراري متميز', 'مطابقة لاشتراطات الدفاع المدني', 'تجهيز متكامل']
    }
  ];

  return (
    <div className="pt-8 bg-sand-light">
      <script
        key="breadcrumb-services"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "الرئيسية",
                "item": "https://www.shbookalmamlaka.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "الخدمات",
                "item": "https://www.shbookalmamlaka.com/services"
              }
            ]
          })
        }}
      />
      {/* Page Header */}
      <section className="inner-page-hero bg-green-dark py-20 text-white relative overflow-hidden">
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
            <div id={idx === 0 ? "fencing" : `service-${idx}`} key={idx} className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-16`}>
              <script
                key={`service-schema-${idx}`}
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "Service",
                    "name": service.title,
                    "description": service.desc,
                    "provider": {
                      "@type": "LocalBusiness",
                      "name": "شبوك المملكة"
                    },
                    "areaServed": "Saudi Arabia"
                  })
                }}
              />
              <div className="flex-1 w-full relative">
                 <div className={`absolute -inset-4 bg-gradient-to-tr ${idx % 2 === 0 ? 'from-gold-base/30 to-green-saudi/10' : 'from-green-saudi/30 to-gold-base/10'} rounded-[3rem] transform ${idx % 2 === 0 ? 'rotate-2' : '-rotate-2'}`}></div>
                 <ServiceGallery images={service.images} title={service.title} />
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

