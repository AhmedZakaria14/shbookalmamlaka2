import { PHONE_NUMBER } from '@/lib/constants';
import { Metadata } from 'next';
import Image from '@/components/SiteImage';
import { Shield, Factory, CheckCircle2, ChevronLeft, Hammer, Wrench } from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/constants';
import CTASection from '@/components/CTASection';

export const metadata: Metadata = {
  title: `أعمال حدادة في السعودية | بوابات وشبابيك حماية | ${PHONE_NUMBER}`,
  description: 'أفضل ورشة حدادة متخصصة في السعودية. تقديم أعمال الحدادة الفولاذية، تفصيل بوابات قص ليزر، تصميم درابزين، وتجهيز أسوار بكفاءة عالية وأسعار منافسة.',
  alternates: {
    canonical: 'https://www.shbookalmamlaka.com/hadada-saudi',
  },
  openGraph: {
    title: 'ورشة أعمال الحدادة المتكاملة في السعودية',
    description: 'نمتلك أحدث ورش الحدادة لتنفيذ المشاريع الكبرى والسكنية. حدادة أبواب، شبابيك، درابزين، ومظلات في جميع مناطق المملكة.',
    url: 'https://www.shbookalmamlaka.com/hadada-saudi',
  }
};

export default function HadadaPage() {
  return (
    <div className="bg-sand-light min-h-screen">
      <script
        key="breadcrumb-hadada"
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
                "name": "أعمال حدادة",
                "item": "https://www.shbookalmamlaka.com/hadada-saudi"
              }
            ]
          })
        }}
      />
      <script
        key="service-hadada"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "أعمال حدادة شاملة",
            "provider": {
              "@type": "LocalBusiness",
              "name": "شبوك المملكة"
            },
            "areaServed": {
              "@type": "Country",
              "name": "Saudi Arabia"
            },
            "description": "تفصيل كافة أعمال الحدادة من بوابات حديد ليزر، سواتر، مظلات، وحماية الشبابيك في السعودية. فريق مهني محترف لتنفيذ مشاريع الهناجر والمنشآت."
          })
        }}
      />

      {/* Hero Section */}
      <section className="bg-green-dark py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 h-full">
             {[...Array(48)].map((_, i) => (
              <div key={i} className="border-[0.5px] border-white/20"></div>
            ))}
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-3 mb-6 bg-white/10 px-6 py-2 rounded-full border border-white/20">
            <Factory className="w-5 h-5 text-gold-base" />
            <span className="font-tajawal font-bold text-gold-base font-black">أكبر ورش الحدادة في المملكة</span>
          </div>
          <h1 className="font-tajawal text-4xl lg:text-6xl font-black mb-8 leading-tight">
            أعمال الحدادة الاحترافية <br/> 
            <span className="text-gold-base">جودة ومتانة تدوم طويلاً</span>
          </h1>
          <p className="text-xl font-cairo text-sand-light max-w-3xl mx-auto leading-relaxed">
            من بوابات قص الليزر الفاخرة للقصور والفلل، إلى شبابيك الحماية والأسوار الصناعية القوية. نحن أفضل متخصص لأعمال الحدادة في المملكة نُقدم تصاميم هندسية دقيقة تجمع بين الأمان المطلق واللمسة الجمالية الفائقة.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="font-tajawal text-3xl lg:text-4xl font-black text-green-dark leading-tight">
              لماذا نختار ورشتنا لأعمال الحديد؟
            </h2>
            <div className="w-20 h-1.5 bg-gold-base rounded-full"></div>
            <p className="text-lg text-iron font-cairo leading-relaxed">
              نحن نعتمد في ورشنا على أحدث تقنيات قص الحديد باستخدام الليزر، مع تقنيات لحام دقيقة ومتقنة لضمان عدم وجود أي تشوهات. كما نهتم بجودة ألوان الحدادة باستخدام أفران معالجة حرارية ودهانات نارية تقاوم الصدأ والرطوبة في مختلف مناطق المملكة، سواء كانت الأجواء رطبة في جدة أو الشرقية، أو جافة وحارة في الرياض.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              <div className="bg-white p-6 rounded-2xl border border-sand-alt shadow-sm">
                <Shield className="w-10 h-10 text-gold-base mb-4" />
                <h3 className="font-tajawal text-xl font-bold text-green-dark mb-2">صلابة وأمان</h3>
                <p className="text-iron font-cairo text-sm">نستخدمحديد بسماكات مطابقة للمواصفات السعودية لتوفير بوابات وشبابيك منيعة للحماية.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-sand-alt shadow-sm">
                <Hammer className="w-10 h-10 text-gold-base mb-4" />
                <h3 className="font-tajawal text-xl font-bold text-green-dark mb-2">تشطيب فاخر</h3>
                <p className="text-iron font-cairo text-sm">دهانات بالفرن ومقاومة للتأكسد والصدأ، تعطي الحديد مظهراً أنيقاً وتزيد من عمره الافتراضي.</p>
              </div>
            </div>
          </div>
          <div className="relative aspect-square lg:aspect-auto lg:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl">
            <Image 
              src="/images/iron_welding.png" 
              alt="ورشة أعمال حدادة احترافية في السعودية" 
              fill 
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green-dark via-transparent to-transparent opacity-80"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-white font-tajawal font-black text-2xl mb-2">أحدث ورش تصنيع الحديد</p>
              <p className="text-sand-light font-cairo text-sm">تجهيز بوابات ضخمة، درابزين، وهياكل هندسية متطورة.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Sub-list */}
      <section className="bg-white py-20 border-y border-sand-alt">
        <div className="max-w-7xl mx-auto px-4">
           <div className="text-center mb-16">
             <h2 className="font-tajawal text-4xl font-black text-green-dark mb-4">خدمات الحدادة المتاحة</h2>
             <div className="h-1.5 w-24 bg-gold-base mx-auto rounded-full mb-6"></div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             <div className="relative aspect-square md:aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-xl mb-8 md:mb-0">
               <Image 
                 src="/images/iron_gate.png" 
                 alt="تفصيل بوابات ليزر للفلل" 
                 fill 
                 className="object-cover"
                 sizes="(max-width: 768px) 100vw, 50vw"
               />
             </div>
             <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sand-light rounded-xl mt-1">
                    <CheckCircle2 className="w-6 h-6 text-gold-base" />
                  </div>
                  <div>
                    <h3 className="font-tajawal text-2xl font-bold text-green-dark mb-2">تفصيل بوابات ليزر للفلل والقصور</h3>
                    <p className="font-cairo text-iron leading-relaxed">بوابات بتصاميم هندسية ونقشات إسلامية أو مودرن، مع تجهيزها بمحركات إيطالية ذكية للفتح والإغلاق.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sand-light rounded-xl mt-1">
                    <CheckCircle2 className="w-6 h-6 text-gold-base" />
                  </div>
                  <div>
                    <h3 className="font-tajawal text-2xl font-bold text-green-dark mb-2">شبابيك الحماية والدرابزين</h3>
                    <p className="font-cairo text-iron leading-relaxed">تصميم درابزين للسلالم الداخليه والخارجية، وشبابيك حماية منيعة ضد السطو مع لمسة وتشكيلات فنية.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sand-light rounded-xl mt-1">
                    <CheckCircle2 className="w-6 h-6 text-gold-base" />
                  </div>
                  <div>
                    <h3 className="font-tajawal text-2xl font-bold text-green-dark mb-2">السواتر والمظلات الحديدية</h3>
                    <p className="font-cairo text-iron leading-relaxed">بناء هياكل حديدية جبارة للمظلات الكبيرة للمواقف، وتفصيل سواتر حديد مجدول و شرائح لأسوار المنازل والمرافق.</p>
                  </div>
                </div>
             </div>
           </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

