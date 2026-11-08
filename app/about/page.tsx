import { PHONE_NUMBER } from '@/lib/constants';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `عن شبوك المملكة | التسوير والأعمال المعدنية | ${PHONE_NUMBER}`,
  description: "تعرف على شبوك المملكة لخدمات توريد وتركيب الشبوك والمظلات والسواتر وأعمال الحدادة والمستودعات، ونطاق خدمة المشاريع في مناطق السعودية.",
  alternates: { canonical: "https://www.shbookalmamlaka.com/about" },
  openGraph: { url: "https://www.shbookalmamlaka.com/about", title: "عن شبوك المملكة" },
};

import Image from '@/components/SiteImage';
import { ShieldCheck, Map, Users, Star, Target, Zap } from 'lucide-react';
import CTASection from '@/components/CTASection';

export default function AboutPage() {
  const regions = [
    "منطقة الرياض", "منطقة مكة المكرمة", "المنطقة الشرقية",
    "منطقة المدينة المنورة", "منطقة القصيم", "منطقة عسير",
    "منطقة تبوك", "منطقة حائل", "الحدود الشمالية",
    "منطقة جازان", "منطقة نجران", "منطقة الباحة", "منطقة الجوف"
  ];

  return (
    <div className="bg-sand-light overflow-hidden">
      {/* Hero */}
      <section className="relative py-24 bg-white border-b border-sand-alt">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-right">
            <h1 className="font-tajawal text-5xl lg:text-7xl font-black text-green-dark mb-8">عقد من التميز والاحترافية</h1>
            <p className="text-xl font-cairo text-iron leading-relaxed mb-10">
              بدأت رحلتنا في &quot;شبوك المملكة&quot; برؤية واضحة: تقديم حلول حماية وإنشاءات معدنية تليق بمكانة المملكة وطموحاتنا العمرانية. اليوم، نفخر بكوننا شريك النجاح لمئات المشاريع الحكومية والخاصة.
            </p>
            <div className="grid grid-cols-2 gap-8 border-t border-sand-alt pt-10">
              <div>
                <span className="block font-tajawal text-4xl font-black text-gold-base underline decoration-green-saudi underline-offset-8">+10</span>
                <span className="font-cairo font-bold text-green-dark text-lg">سنوات خبرة</span>
              </div>
              <div>
                <span className="block font-tajawal text-4xl font-black text-gold-base underline decoration-green-saudi underline-offset-8">+500</span>
                <span className="font-cairo font-bold text-green-dark text-lg">مشروع منجز</span>
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -inset-10 bg-green-saudi/5 rounded-full blur-[100px]"></div>
            <div className="relative aspect-square max-w-md mx-auto">
                <Image 
                    src="https://images.unsplash.com/photo-1504313393581-812738e624c1?q=80&w=800&auto=format&fit=crop"
                    alt="فريق شبوك المملكة"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                    className="object-cover rounded-[4rem] shadow-2xl border-8 border-white"
                    referrerPolicy="no-referrer"
                />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
           {[
             { title: 'رؤيتنا', icon: Target, text: 'أن نكون المؤسسة الرائدة والأكثر ثقة في قطاع الشبوك والمظلات المعدنية والحماية على مستوى المملكة العربية السعودية.' },
             { title: 'رسالتنا', icon: Zap, text: 'تقديم منتجات إنشائية عالية الجودة تجمع بين المتانة الفائقة والتنفيذ الدقيق بأسعار تنافسية تناسب كافة الشرائح.' },
             { title: 'قيمنا', icon: Users, text: 'الصدق، الأمانة، الالتزام بالمواعيد، والابتكار المستمر في أساليب التنفيذ لضمان رضا عملائنا الدائم.' }
           ].map((val, idx) => (
             <div key={idx} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-sand-alt hover:shadow-xl transition-all text-right group">
               <div className="w-16 h-16 bg-green-saudi/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-green-saudi group-hover:scale-110 transition-all">
                 <val.icon className="w-8 h-8 text-green-saudi group-hover:text-white" />
               </div>
               <h2 className="font-tajawal text-2xl font-black text-green-dark mb-6">{val.title}</h2>
               <p className="font-cairo text-iron leading-loose">{val.text}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Regions Map Placeholder Style */}
      <section className="py-24 bg-green-superdark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gold-base/5 skew-x-12 transform origin-top"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl mb-16">
            <h2 className="font-tajawal text-4xl lg:text-6xl font-black mb-8">نخدم المملكة شبراً بشبر</h2>
            <p className="text-xl font-cairo text-sand-alt/80">لم تكن المسافات عائقاً يوماً؛ بفضل أسطولنا ومجموعتنا الفنية، نصل إليكم في أي بقعة من أراضي المملكة الغالية.</p>
          </div>

          <div className="flex flex-wrap gap-4">
            {regions.map((region, idx) => (
              <div key={idx} className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl font-tajawal font-bold text-lg hover:bg-gold-base hover:text-white transition-all cursor-default">
                {region}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

