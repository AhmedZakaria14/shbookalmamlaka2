'use client';

import { useState } from 'react';
import Image from '@/components/SiteImage';
import { ChevronLeft, Grid as GridIcon, Layers, ShieldCheck, Warehouse } from 'lucide-react';
import { WHATSAPP_LINK } from '@/lib/constants';

export default function DynamicGallery() {
  const [activeTab, setActiveTab] = useState<'الكل' | 'شبوك' | 'مظلات' | 'سواتر' | 'مستودعات'>('الكل');

  const categories = [
    { id: 'الكل', label: 'كافة الأعمال', icon: Layers },
    { id: 'شبوك', label: 'تركيب شبوك', icon: GridIcon },
    { id: 'مظلات', label: 'تركيب مظلات', icon: ShieldCheck },
    { id: 'سواتر', label: 'تركيب سواتر', icon: ShieldCheck },
    { id: 'مستودعات', label: 'هناجر ومستودعات', icon: Warehouse },
  ] as const;

  const projects = [
    // 1. تركيب الشبوك (9)
    { 
      title: 'شبوك حماية الأراضي زراعية كبرى', 
      category: 'شبوك', 
      location: 'الرياض', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-1.jpg' 
    },
    { 
      title: 'تسوير الأراضي الفضاء وتأمين الحدود', 
      category: 'شبوك', 
      location: 'المدينة المنورة', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-2.jpg' 
    },
    { 
      title: 'شبوك تسوير مزارع نموذجية حديثة', 
      category: 'شبوك', 
      location: 'جدة', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-3.jpg' 
    },
    { 
      title: 'تركيب شبوك مجلفنة مقاومة لعوامل التعرية', 
      category: 'شبوك', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-4.jpg' 
    },
    { 
      title: 'شبوك حماية وحراسة منشآت حيوية', 
      category: 'شبوك', 
      location: 'القصيم', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-5.jpg' 
    },
    { 
      title: 'تسوير مزارع نخيل بمواصفات عالية', 
      category: 'شبوك', 
      location: 'الأحساء', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-6.jpg' 
    },
    { 
      title: 'شبوك تسوير عقارات وأبراج سكنية', 
      category: 'شبوك', 
      location: 'مكة المكرمة', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-7.jpg' 
    },
    { 
      title: 'شبوك حماية أمنية للملاعب والمرافق', 
      category: 'شبوك', 
      location: 'الجبيل', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-8.jpg' 
    },
    { 
      title: 'حماية طرق ومشاريع البنية التحتية', 
      category: 'شبوك', 
      location: 'حائل', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-9.jpg' 
    },

    // 2. تركيب المظلات (9)
    { 
      title: 'مظلات مواقف سيارات للهيئات التجارية', 
      category: 'مظلات', 
      location: 'جدة', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-13.jpg' 
    },
    { 
      title: 'مظلات سيارات سكنية للفلل والقصور', 
      category: 'مظلات', 
      location: 'الخبر', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-14.jpg' 
    },
    { 
      title: 'مظلات بولي إثيلين عازل للحرارة', 
      category: 'مظلات', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-15.jpg' 
    },
    { 
      title: 'تظليل ذكي لمواقف منشآت حكومية', 
      category: 'مظلات', 
      location: 'القطيف', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-16.jpg' 
    },
    { 
      title: 'هياكل مظلات حديدية عالية المتانة', 
      category: 'مظلات', 
      location: 'الأحساء', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-17.jpg' 
    },
    { 
      title: 'تصميم وتنفيذ مظلات هرمية وعصرية', 
      category: 'مظلات', 
      location: 'الظهران', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-18.jpg' 
    },
    { 
      title: 'مظلات مواقف سيارات معلقة شينكو', 
      category: 'مظلات', 
      location: 'الجبيل', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-19.jpg' 
    },
    { 
      title: 'مظلات قماشية بي في سي فاخرة', 
      category: 'مظلات', 
      location: 'الخبر', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-20.jpg' 
    },
    { 
      title: 'تغطية ساحات ومداخل السيارات الكبرى', 
      category: 'مظلات', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-21.jpg' 
    },

    // 3. تركيب السواتر (11)
    { 
      title: 'سواتر حديد شرائح معاصرة لحماية الأسوار', 
      category: 'سواتر', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية37.jpg' 
    },
    { 
      title: 'سواتر قماش للخصوصية وحجب الرؤية للفلل', 
      category: 'سواتر', 
      location: 'الخبر', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية38.jpg' 
    },
    { 
      title: 'سواتر حديد مجدول لتوفير تهوية وحماية', 
      category: 'سواتر', 
      location: 'الجبيل', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية39.jpg' 
    },
    { 
      title: 'تركيبسواتر جدارية بارتفاعات مخصصة', 
      category: 'سواتر', 
      location: 'القطيف', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية40.jpg' 
    },
    { 
      title: 'سواتر لكسان حديثة وشفافة ذات متانة عالية', 
      category: 'سواتر', 
      location: 'الظهران', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية41.jpg' 
    },
    { 
      title: 'سواتر بلاستيك معالج مقاومة للشمس وعازلة', 
      category: 'سواتر', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية42.jpg' 
    },
    { 
      title: 'سواتر عريضة من الشرائح والمقاطع الفنية', 
      category: 'سواتر', 
      location: 'الخبر', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية46.jpg' 
    },
    { 
      title: 'حماية الأسوار الخارجية للقصور السكنية', 
      category: 'سواتر', 
      location: 'الأحساء', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية47.jpg' 
    },
    { 
      title: 'تركيب سواتر آمنة ومقاومة للرياح النشطة', 
      category: 'سواتر', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية57.jpg' 
    },
    { 
      title: 'سواتر ومقاطع معدنية للأحواش بجمال متميز', 
      category: 'سواتر', 
      location: 'القطيف', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية58.jpg' 
    },
    { 
      title: 'سواتر خشبية معالجة بتشطيب راقي وبراق', 
      category: 'سواتر', 
      location: 'الخبر', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية60.jpg' 
    },

    // 4. بناء المستودعات والهناجر (18)
    { 
      title: 'هناجر حديدية صناعية عملاقة', 
      category: 'مستودعات', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-1.jpeg' 
    },
    { 
      title: 'مستودع متكامل وقواعد متينة ومقاومة للتربة', 
      category: 'مستودعات', 
      location: 'القصيم', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-1.jpg' 
    },
    { 
      title: 'هناجر تخزين وحظائر بمقاييس عالية المتانة', 
      category: 'مستودعات', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-1.png' 
    },
    { 
      title: 'بناء مستودعات جمركية وتجارية واسعة', 
      category: 'مستودعات', 
      location: 'حائل', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-1.webp' 
    },
    { 
      title: 'تصميم هيكلي حديدي مقاوم لعوامل الرطوبة', 
      category: 'مستودعات', 
      location: 'الجبيل', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-2.jpeg' 
    },
    { 
      title: 'هناجر شركات ومجمعات تجارية كبرى', 
      category: 'مستودعات', 
      location: 'الرياض', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-2.jpg' 
    },
    { 
      title: 'مشروع بناء هناجر شينكو معزولة تماماً', 
      category: 'مستودعات', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-2.png' 
    },
    { 
      title: 'تنفيذ مستودعات كبرى لشحن وتخزين البضائع', 
      category: 'مستودعات', 
      location: 'جدة', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-2.webp' 
    },
    { 
      title: 'بنية تحتية فولاذية لمستودعات الهناجر', 
      category: 'مستودعات', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-3.jpg' 
    },
    { 
      title: 'هناجر ومخازن لوجستية للشركات الصناعية', 
      category: 'مستودعات', 
      location: 'الخبر', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-4.jpg' 
    },
    { 
      title: 'تسوير وإنشاء مستودعات الأجهزة والمعدات', 
      category: 'مستودعات', 
      location: 'الجبيل', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-5.jpg' 
    },
    { 
      title: 'أعمدة وهياكل حديد مقاوم لعوامل التعرية والضغط', 
      category: 'مستودعات', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-6.jpg' 
    },
    { 
      title: 'مشاريع هناجر معتمدة ومتوافقة مع الدفاع المدني', 
      category: 'مستودعات', 
      location: 'جدة', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-7.jpg' 
    },
    { 
      title: 'تنفيذ هناجر حديد صب لساحات المصانع', 
      category: 'مستودعات', 
      location: 'الخبر', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-8.jpg' 
    },
    { 
      title: 'بناء سقف ومظلات هناجر عازلة ومقاومة للأحمال', 
      category: 'مستودعات', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-9.jpg' 
    },
    { 
      title: 'مستودع تبريد مجهز بأحدث اشتراطات السلامة', 
      category: 'مستودعات', 
      location: 'الرياض', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-10.jpg' 
    },
    { 
      title: 'هناجر وقواعد فولاذية بأبعاد قياسية', 
      category: 'مستودعات', 
      location: 'الدمام', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-11.jpg' 
    },
    { 
      title: 'مشروع مستودعات النقل والسلاسل اللوجستية', 
      category: 'مستودعات', 
      location: 'جدة', 
      image: 'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-12.jpg' 
    }
  ];

  const filteredProjects = activeTab === 'الكل'
    ? projects
    : projects.filter(p => p.category === activeTab);

  return (
    <>
      {/* Tabs Filter Section */}
      <section className="py-12 bg-white border-b border-sand-alt sticky top-[80px] z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto scrollbar-none">
          <div className="flex md:justify-center items-center gap-3 min-w-max pb-2 md:pb-0">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center gap-2.5 px-6 py-3.5 rounded-full font-tajawal font-black transition-all duration-300 relative text-lg ${
                    isSelected
                      ? 'bg-green-saudi text-white shadow-md'
                      : 'bg-sand-light text-green-dark hover:bg-sand-alt'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-gold-base' : 'text-green-saudi'}`} />
                  <span>{cat.label}</span>
                  {isSelected && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-green-saudi rotate-45 rounded-sm"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-right mb-10 border-r-4 border-gold-base pr-4">
          <h2 className="font-tajawal text-3xl font-black text-green-dark">
            أعمال فئة ({categories.find(c => c.id === activeTab)?.label})
          </h2>
          <p className="text-iron font-cairo mt-2 text-md">
            تم عرض {filteredProjects.length} مشروعاً موثقاً من أرض الواقع مباشرة
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((item, idx) => (
            <div 
              key={idx} 
              className="group relative bg-white rounded-[2rem] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-sand-alt"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-sand-light">
                <Image 
                  src={item.image} 
                  alt={item.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  priority={idx < 6}
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-dark/95 via-green-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-8 text-right">
                <div className="flex justify-between items-center mb-4">
                  <span className="px-4 py-1 bg-gold-base/10 text-gold-dark text-xs font-tajawal font-black rounded-full border border-gold-base/20">
                    {categories.find(c => c.id === item.category)?.label || item.category}
                  </span>
                  <span className="text-iron text-sm font-cairo font-bold">{item.location}</span>
                </div>
                <h3 className="font-tajawal text-xl font-black text-green-dark group-hover:text-gold-base transition-colors duration-300 line-clamp-2 min-h-[3.5rem] leading-snug">
                  {item.title}
                </h3>
              </div>
              <div className="absolute bottom-8 left-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a 
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent(`أرغب بالطلب والاستفسار عن مشروع مماثل لـ: ${item.title} في ${item.location}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white hover:bg-gold-base text-green-dark hover:text-white rounded-full flex items-center justify-center shadow-lg transition-all duration-300"
                >
                  <ChevronLeft className="w-6 h-6" />
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-20 text-center bg-white rounded-3xl p-10 md:p-16 border border-sand-alt shadow-sm">
          <p className="text-green-dark font-tajawal font-black text-2xl lg:text-3xl mb-4">هل ترغب بتنفيذ مشروع يطابق هذه المواصفات القياسية؟</p>
          <p className="text-iron font-cairo text-lg mb-8 max-w-2xl mx-auto">فريقنا يسعده خدمتك أينما كنت في المملكة ويوفر لك خطة تسعير متكاملة ومجانية بالكامل.</p>
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-3 px-10 py-5 bg-green-saudi text-white rounded-full font-tajawal font-black text-xl hover:bg-green-dark transition-all shadow-xl hover:shadow-2xl"
          >
            اطلب استفسار أو تسعير مشروعك عبر واتساب
          </a>
        </div>
      </section>
    </>
  );
}

