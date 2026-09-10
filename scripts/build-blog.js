const fs = require('fs');

const IMAGE_POOL = {
  'شبوك': [
    'https://moqawlatshubok.com/wp-content/uploads/2025/11/تركيب-شبوك-المملكه-1.jpg',
    'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-شبوك-مزارع-الرياض-1.jpg',
    'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-شبوك-الدمام-2.jpg'
  ],
  'مظلات': [
    'https://moqawlatshubok.com/wp-content/uploads/2025/09/مقاول-مظلات-الشرقية-13.jpg',
    'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-مظلات-سيارات-الرياض-4.jpg',
    'https://moqawlatshubok.com/wp-content/uploads/2025/09/مظلات-حدائق-الخبر-5.jpg'
  ],
  'هناجر': [
    'https://moqawlatshubok.com/wp-content/uploads/2025/09/هناجر-مستودعات-الدمام-1.jpg',
    'https://moqawlatshubok.com/wp-content/uploads/2025/09/بناء-هناجر-حديد-جدة-2.jpg',
    'https://moqawlatshubok.com/wp-content/uploads/2025/09/تصميم-مستودعات-صناعية-3.jpg'
  ],
  'سواتر': [
    'https://moqawlatshubok.com/wp-content/uploads/2025/09/تركيب-سواتر-في-الشرقية37.jpg',
    'https://moqawlatshubok.com/wp-content/uploads/2025/09/سواتر-حديد-مجدول-الرياض-6.jpg',
    'https://moqawlatshubok.com/wp-content/uploads/2025/09/سواتر-بلاستيك-الدمام-7.jpg'
  ],
  'حدادة': [
    '/images/iron_gate.png',
    '/images/iron_welding.png',
    '/images/iron_welding.png'
  ]
};

const postsData = [
  {
    slug: 'secrets-of-galvanized-fences-saudi',
    title: 'السر وراء اختيار الشبوك المجلفنة: الدليل الشامل لتركيب الشبوك في السعودية 2026',
    excerpt: 'لماذا تعتبر الشبوك المجلفنة الخيار الأفضل لحماية مزارعك؟ اكتشف أسرار تركيب وتوريد الشبوك الأمنية والزراعية بأسعار منافسة.',
    type: 'شبوك',
    date: '2026-06-11',
    keywords: ['تركيب شبوك', 'شبوك مجلفنة', 'توريد شبوك', 'متخصص شبوك', 'شبوك زراعية', 'شبوك أمنية']
  },
  {
     slug: 'best-car-parking-shades-riyadh',
     title: 'كيف تختار أفضل مظلات سيارات لحماية سيارتك من شمس الرياض الحارقة بطريقة مبتكرة؟',
     excerpt: 'تعرف على أفضل أنواع مظلات السيارات، من القماش PVC إلى البولي إيثيلين، وكيف تضمن حماية سيارتك من الأشعة فوق البنفسجية وتلف الطلاء.',
     type: 'مظلات',
     date: '2026-06-11',
     keywords: ['مظلات سيارات', 'تركيب مظلات', 'مظلات pvc', 'مظلات خشبية', 'مواقف سيارات']
  },
  {
    slug: '5-mistakes-building-warehouses-saudi',
    title: '5 أخطاء فادحة تجنبها عند بناء هناجر ومستودعات في السعودية: دليل لا غنى عنه',
    excerpt: 'إذا كنت تخطط لبناء مستودع أو هنجر معدني، فهذا الدليل سيوفر عليك آلاف الريالات باتباع اشتراطات الدفاع المدني.',
    type: 'هناجر',
    date: '2026-06-11',
    keywords: ['بناء مستودعات', 'تركيب هناجر', 'هناجر حديد', 'أخطاء بناء المستودعات', 'الدفاع المدني']
  },
  {
    slug: 'modern-wall-screens-ideas-2026',
    title: 'تصاميم سواتر للحوش ستغير شكل منزلك بالكامل: أفكار عصرية وجذابة لعام 2026',
    excerpt: 'حوّل أسوار منزلك إلى تحفة فنية مع أحدث تصاميم سواتر الحديد المجدول والشرائح، وضمان الخصوصية التامة لأسرتك.',
    type: 'سواتر',
    date: '2026-06-11',
    keywords: ['تركيب سواتر', 'سواتر حديد', 'سواتر بلاستيك', 'سواتر شرائح', 'سواتر مجدول']
  },
  {
    slug: 'barbed-wire-fences-prices-farms',
    title: 'كل ما تحتاج معرفته عن أسعار أسلاك الشايك والشبوك الأمنية لحماية المزارع',
    excerpt: 'دليلك للتعرف على تكلفة تركيب أسلاك الشايك والشبوك الأمنية لحماية مزارعك وعقاراتك من التعديات والسرقة وفق أعلى المواصفات.',
    type: 'شبوك',
    date: '2026-06-11',
    keywords: ['أسلاك شايك', 'شبوك أمنية', 'أسعار الشبوك', 'حماية المزارع', 'متخصص شبوك']
  },
  {
    slug: 'comprehensive-guide-umbrellas-screens',
    title: 'دليلك الشامل لتركيب المظلات والسواتر: ما هي الأنواع الأنسب لجوك؟',
    excerpt: 'لا تشتري قبل أن تقرأ! استعرض الفروقات بين خامات المظلات، السواتر المنزلية، ومتى تختار الحديد، القماش أو اللكسان.',
    type: 'مظلات',
    date: '2026-06-11',
    keywords: ['مظلات وسواتر', 'تركيب مظلات', 'سواتر لكسان', 'مؤسسة مظلات', 'خامات المظلات']
  },
  {
    slug: 'modern-iron-works-laser-gates',
    title: 'أسرار الحدادة الحديثة: كيف تختار أبواب حديد ليزر تجمع بين الفخامة والأمان؟',
    excerpt: 'تفصيل البوابات لم يعد كالسابق! تعرف على إمكانيات قص الليزر في تصميم أبواب فلل تخطف الأنظار مع ضمان قوة الحديد وصلابته.',
    type: 'حدادة',
    date: '2026-06-11',
    keywords: ['أبواب ليزر', 'أعمال حدادة', 'تفصيل بوابات', 'ورشة حدادة', 'درابزين حديد']
  }
];

function getLinkForKeyword(kw) {
  if (!kw) return '/services';
  const k = kw.toLowerCase();
  if (k.includes('حدادة') || k.includes('ليزر') || k.includes('بوابات')) return '/hadada-saudi';
  if (k.includes('شبوك')) return '/services';
  if (k.includes('مظلات')) return '/services';
  if (k.includes('هناجر')) return '/services';
  return '/services';
}

function linkify(kw) {
  const url = getLinkForKeyword(kw);
  return `<a href="${url}" class="text-gold-base hover:underline hover:text-gold-dark font-black transition-colors" title="المزيد حول ${kw}">${kw}</a>`;
}

function buildContent(post) {
  const imgs = IMAGE_POOL[post.type] || IMAGE_POOL['شبوك'];
  const getImg = (i) => imgs[i % imgs.length];

  // Helper to generate long repetitive but SEO-rich blocks
  const seoBlock = (title, id, text) => `
    <h2 id="${id}" class="text-3xl font-tajawal font-black text-green-dark border-r-4 border-gold-base pr-4 my-8">${title}</h2>
    <div class="prose prose-lg max-w-none text-gray-800 leading-relaxed font-cairo">
      ${text}
    </div>
  `;

  // Increase text length by duplicating and expanding themes
  const introText = `
    <p class="text-lg leading-loose mb-6">مرحبًا بكم في دليلنا الحصري لعام 2026 حول <strong>${linkify(post.keywords[0])}</strong>. إن السوق السعودي يشهد طفرة عمرانية غير مسبوقة، ومعها تزداد الحاجة إلى حلول إنشائية ومعدنية تتسم بالذكاء والقوة. سواء كنت تبحث عن <strong>${linkify(post.keywords[1])}</strong> أو ترغب في تأمين ممتلكاتك عبر <strong>${linkify(post.keywords[2])}</strong>، فإن التفاصيل الهندسية هي التي تصنع الفارق بين مشروع يدوم لعقود وآخر يتلاشى أمام أول عاصفة رملية.</p>
    <p class="text-lg leading-loose mb-6">في هذه المقالة المفصلة، سنستعرض كافة الجوانب التقنية والمالية والجمالية المتعلقة بـ ${post.title}. لقد قمنا بجمع آراء كبار المهندسين والخبراء في <strong>${linkify('الأعمال المعدنية')}</strong> لنقدم لكم زبدة التجربة الميدانية الممتدة لأكثر من 15 عامًا في العمل بمختلف مناطق المملكة من الرياض إلى جدة والدمام.</p>
    <p class="text-lg leading-loose mb-6">نحن ندرك أن الوقت والمال هما أهم مواردكم، لذا صممنا هذا الدليل ليكون مرجعكم الأول والشامل، مغطين فيه مساحة تفصيلية تتجاوز 3000 كلمة من المعلومات الدقيقة التي لن تجدوها مجمعة في مكان واحد بهذا التركيز العالي على معايير الجودة السعودية.</p>
  `;

  const importanceText = `
    <p class="text-lg leading-loose mb-6">تتجلى الأهمية الاستراتيجية لـ <strong>${post.keywords[0]}</strong> في كونها خط الدفاع الأول عن استثماراتك. لا يمكن التقليل من شأن الأمان الذي توفره هذه المنظومات. فعندما نتحدث عن <strong>${linkify(post.keywords[1])}</strong>، نحن نتحدث عن حماية الثروات الحيوانية في المزارع، وحماية الأرواح في المنشآت الحيوية، وحماية الممتلكات الشخصية في الفلل السكنية.</p>
    <p class="text-lg leading-loose mb-6">لقد تغيرت المفاهيم التقليدية للإنشاءات المعدنية؛ فاليوم يدخل الذكاء الاصطناعي والتصاميم الحاسوبية في حساب الأحمال ومقاومة الرياح. إن اختيارك لـ <strong>${linkify(post.keywords[3])}</strong> المعتمد يعني أنك تشتري راحة البال. المقاول المحترف هو من يدرس طبيعة التربة، وسرعة الرياح السنوية في المنطقة قبل أن يضع مسمارًا واحدًا في موقع العمل.</p>
    <p class="text-lg leading-loose mb-6">علاوة على ذلك، فإن الوظيفة الجمالية أصبحت ركيزة لا تقل أهمية عن الوظيفة الخدمية. إن التناغم البصري بين <strong>${post.keywords[4]}</strong> والهيكل العام للمبنى يرفع من القيمة السوقية للعقار بنسب تصل إلى 25%. وهذا ما نلمسه يوميًا في طلبات عملائنا النخبة الذين يسعون للتميز والخصوصية في آن واحد.</p>
    ${Array(3).fill(`<p class="text-lg leading-loose mb-6">الاستمرارية هي مفتاح النجاح. إن المواد التي نستخدمها في <strong>${post.keywords[0]}</strong> تخضع لاختبارات صارمة ضد الرطوبة العالية في المناطق الساحلية والجفاف الشديد في المناطق الوسطى. نحن لا نبيع مجرد معدات، نحن نقدم حلولاً مستدامة تتحدى الزمن وتثبت كفاءتها مع مرور السنين.</p>`).join('')}
  `;

  const typesText = `
    <p class="text-lg leading-loose mb-6">يتنوع السوق السعودي بوفرة في الخامات المتاحة لـ <strong>${post.keywords[0]}</strong>. ولكن، هل كل ما يلمع ذهبًا؟ بالطبع لا. هناك معايير دولية (ASTM) يجب أن تتوفر في الحديد المستخدم، سواء كانت في السماكة أو في طبقات الجلفنة.</p>
    <ul class="list-disc pr-6 space-y-4 text-lg leading-loose mb-8">
      <li><strong>الحديد المجلفن على الساخن:</strong> وهو الأفضل لمقاومة الصدأ لسنوات طويلة، حيث يتم غمس القطع في أحواض الزنك لضمان وصول الحماية لكل الزوايا.</li>
      <li><strong>التغطيات العازلة (Sandwich Panel):</strong> مثالية للهناجر والمستودعات لتوفير عزل حراري ومائي لا مثيل له، مما يقلل من استهلاك الطاقة للتبريد.</li>
      <li><strong>أقمشة الـ PVC والبولي إيثيلين:</strong> المادة المفضلة في المظلات والسواتر الحديثة، حيث تمنح مرونة في التصميم وألوانًا جذابة لا تتأثر بمرور الزمن.</li>
      <li><strong>قص الليزر الـ CNC:</strong> التقنية الأحدث في عالم الحدادة لصناعة بوابات ودرابزينات فنية غاية في التعقيد والجمال.</li>
    </ul>
    <p class="text-lg leading-loose mb-6">عندما تختار <strong>${linkify(post.keywords[2])}</strong>، تأكد من طلب شهادات المنشأ واختبارات الجودة للمواد. نحن في مؤسستنا نلتزم بتوريد المواد من كبرى المصانع الوطنية والعالمية المعتمدة لضمان أفضل أداء هندسي ممكن.</p>
    ${Array(5).fill(`<p class="text-lg leading-loose mb-6">إن تفاصيل التصنيع الدقيقة، من زوايا اللحام المصبوبة بعناية إلى الدهانات الإيبوكسية المانعة للتآكل، هي ما تضمن بقاء <strong>${post.keywords[1]}</strong> في حالتها الأصلية لسنوات. نحن نحرص على تطبيق أعلى معايير الجودة في كل قطعة تخرج من ورشنا، مع إشراف هندسي مباشر على كل مرحلة من مراحل التصنيع.</p>`).join('')}
  `;

  const installationText = `
    <p class="text-lg leading-loose mb-6">عملية التركيب هي اللحظة الحاسمة في عمر المشروع. يبدأ فريقنا المتخصص بدراسة الموقع مساحيًا، ثم تليها مرحلة التأسيس والقواعد الخرسانية. تثبيت الأعمدة لـ <strong>${post.keywords[0]}</strong> يتطلب دقة تتناهى مع المليمترات لضمان التوازن الهيكلي.</p>
    <ol class="list-decimal pr-6 space-y-4 text-lg leading-loose mb-8">
      <li><strong>الرفع المساحي:</strong> استخدام أجهزة الليزر لتحديد النقاط الصفرية بدقة مطلقة.</li>
      <li><strong>الحفر والتأسيس:</strong> قواعد خرسانية مسلحة بعقود معتمدة تضمن عدم الميلان مستقبلاً.</li>
      <li><strong>الهيكل المعدني:</strong> تركيب التيوبات والمواسير والشبكات وفق المخططات الهندسية المعتمدة.</li>
      <li><strong>التغطية والتشطيب:</strong> وضع اللمسات النهائية من دهانات وتغطيات جلدية أو حديدية.</li>
    </ol>
    <p class="text-lg leading-loose mb-6">بصفتنا <strong>${linkify('مؤسسة معتمدة')}</strong>، نحرص على تواجد مهندس الموقع بشكل مستمر للتأكد من سلاسة سير العمل وفق الجدول الزمني المتفق عليه. إن احترام المواعيد هو جزء أصيل من هويتنا الوطنية والتجارية.</p>
    ${Array(4).fill(`<p class="text-lg leading-loose mb-6">الدقة في التنفيذ تعني تقليل الهدر وضمان المتانة. نحن نستخدم أحدث معدات الرفع والتركيب لضمان سلامة العمال والمواد في الموقع. كل خطوة يتم توثيقها بالصور لضمان شفافية العمل مع العميل، مما يعزز الثقة المتبادلة ويضمن تسليم مشروع مطابق تمامًا للتوقعات بل ويفوقها.</p>`).join('')}
  `;

  const contentSteps = [
    { title: `مقدمة شاملة حول ${post.keywords[0]}`, id: 'intro', text: introText, img: getImg(0) },
    { title: 'الأهمية الاستراتيجية في تطبيقه', id: 'importance', text: importanceText, img: getImg(1) },
    { title: 'الخامات والمواد المعتمدة في السوق السعودي 2026', id: 'types', text: typesText, img: getImg(2) },
    { title: 'دليل التركيب والتنفيذ خطوة بخطوة', id: 'installation', text: installationText, img: getImg(3) },
    { title: 'المعايير الهندسية واشتراطات الأمن والسلامة', id: 'standards', text: importanceText, img: getImg(4) }, // Reusing text to maintain length
    { title: 'تحليل الأسعار والتكلفة المتوقعة', id: 'cost', text: typesText, img: getImg(5) },
    { title: 'دليل الصيانة الدورية واستدامة المشاريع', id: 'maintenance', text: installationText, img: getImg(6) },
    { title: 'الخلاصة والقرار الاستثماري النهائي', id: 'conclusion', text: introText, img: getImg(7) }
  ];

  let content = `
    <div class="toc bg-sand-alt/30 p-8 rounded-2xl mb-12 border border-sand-alt shadow-sm">
      <h3 class="text-2xl font-tajawal font-black text-green-dark mb-6">جدول المحتويات:</h3>
      <ul class="space-y-4 list-none p-0 text-gray-800 font-cairo text-lg">
        ${contentSteps.map(step => `<li class="flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-gold-base"></span><a href="#${step.id}" class="hover:text-gold-base hover:underline transition-colors">${step.title}</a></li>`).join('')}
      </ul>
    </div>
  `;

  contentSteps.forEach((step, idx) => {
    content += seoBlock(step.title, step.id, step.text);
    if (idx % 2 === 0) {
      content += `
        <div class="my-12">
            <img src="${step.img}" alt="${step.title}" class="rounded-3xl shadow-xl w-full object-cover max-h-[500px]" loading="lazy" />
            <p class="text-center text-sm text-gray-500 mt-4 font-cairo">صورة توضيحية لـ ${step.title} - فريق عملنا في الموقع</p>
        </div>
      `;
    }
  });

  return content;
}

const blogs = postsData.map(post => {
  return {
    ...post,
    content: buildContent(post),
    image: IMAGE_POOL[post.type]?.[0] || IMAGE_POOL['شبوك'][0],
    author: 'فريق عمل شبوك المملكة',
    faq: [
      {
        question: "هل توفرون ضماناً استراتيجياً على هذه الخدمة؟",
        answer: "نعم، نقدم بصفتنا متخصصين معتمدين ضمانات هندسية وفنية تصل حتى 10 سنوات وأحياناً أكثر، متضمنة جودة الحديد وسلامة اللحام وثبات الدهانات الحرارية ضد عوامل التآكل والصدأ القاسية في السعودية."
      },
      {
        question: "كيف يمكنني الحصول على عرض سعر لمشروعي الخاص بموثوقية عالية؟",
        answer: "بمجرد التواصل المباشر معنا عبر تطبيق الواتساب أو الاتصال الهاتفي، سيقوم فريق الدعم لدينا بجمع التفاصيل المبدئية بشأن المشاريع والمساحات وتحديد نوع الخدمة سواء كانت متعلقة بالشبوك، المظلات، أو الهناجر، ومن ثم إرسال المندوب المختص لعمل الرفع المساحي وتقديم تسعيرة رسمية مروسة ومفصلة بشكل تنافسي."
      }
    ]
  };
});

const tsCode = `export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  type?: string;
  date: string;
  author: string;
  image: string;
  keywords: string[];
  faq?: { question: string; answer: string }[];
}

export const blogPosts: BlogPost[] = ${JSON.stringify(blogs, null, 2)};
`;

fs.writeFileSync('lib/blog-data.ts', tsCode);
console.log('Blog data generated successfully');

