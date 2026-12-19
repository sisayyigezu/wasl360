export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

export const sectionIds = [
  "shop-explore",
  "learn-share",
  "culture-community",
  "build-collaborate",
] as const;
export type SectionId = (typeof sectionIds)[number];

type Highlight = {
  title: string;
  body: string;
};

export type SectionContent = {
  id: SectionId;
  englishTitle: string;
  title: string;
  kicker: string;
  description: string;
  intro: string;
  highlights: readonly Highlight[];
  steps: readonly Highlight[];
  closingTitle: string;
  closingBody: string;
};

export type HomeCopy = {
  nav: {
    explore: string;
    learn: string;
    community: string;
    opportunities: string;
    signIn: string;
    createAccount: string;
    account: string;
    workspace: string;
    profile: string;
    signOut: string;
    language: string;
    menu: string;
  };
  hero: {
    kicker: string;
    title: string;
    description: string;
    primaryAction: string;
    secondaryAction: string;
    note: string;
    visualLabel: string;
    visualTitle: string;
    visualBody: string;
  };
  sectionIntro: {
    kicker: string;
    title: string;
    description: string;
  };
  howItWorks: {
    kicker: string;
    title: string;
    description: string;
    steps: readonly Highlight[];
  };
  invitation: {
    kicker: string;
    title: string;
    body: string;
    primaryAction: string;
    secondaryAction: string;
  };
  footer: {
    description: string;
    explore: string;
    community: string;
    account: string;
    copyright: string;
    foundationStatus: string;
  };
  sections: Record<SectionId, SectionContent>;
};

const englishSections: Record<SectionId, SectionContent> = {
  "shop-explore": {
    id: "shop-explore",
    englishTitle: "Shop & Explore",
    title: "Shop & Explore",
    kicker: "Economic & entrepreneurial opportunities",
    description:
      "Find local businesses, products and experiences that fit the way you want to spend time in Al Dhafra.",
    intro:
      "Start with what you are curious about. A useful directory should make it easier to discover something local, express what you are looking for, and return with intent.",
    highlights: [
      {
        title: "Discover with context",
        body: "A clearer way to explore local offerings, useful links and experiences without losing the story behind them.",
      },
      {
        title: "Name a real need",
        body: "Share a product or service you would genuinely look for, so recurring demand can be understood without calling it confirmed revenue.",
      },
      {
        title: "Keep the door open",
        body: "Save the directions that matter to you and make future visits, purchases and connections easier to continue.",
      },
    ],
    steps: [
      {
        title: "Browse",
        body: "Begin with a place, product, service or experience that fits your plans.",
      },
      {
        title: "Express",
        body: "Turn a genuine interest into a clear signal a local entrepreneur can learn from.",
      },
      {
        title: "Return",
        body: "Keep useful discoveries close for the next visit, order or conversation.",
      },
    ],
    closingTitle: "Good local discovery starts with a better question.",
    closingBody:
      "What would make your next day in Al Dhafra easier, richer or more memorable?",
  },
  "learn-share": {
    id: "learn-share",
    englishTitle: "Learn & Share",
    title: "Learn & Share",
    kicker: "Knowledge, experience & human capital",
    description:
      "Exchange ideas, share lived experience and find learning resources that can travel further than a single visit.",
    intro:
      "Useful knowledge does not always come with a formal title. WASL360 makes room for ordinary opinions, practical experience, enthusiast insight and verified expertise without confusing them.",
    highlights: [
      {
        title: "Share what you noticed",
        body: "Turn feedback, questions and lived experience into something another person can use.",
      },
      {
        title: "Keep context visible",
        body: "Separate preference from experience and experience from professional qualification.",
      },
      {
        title: "Find a next resource",
        body: "Connect curiosity with relevant learning, entrepreneurial and community resources.",
      },
    ],
    steps: [
      {
        title: "Notice",
        body: "Begin with a question, a practical difficulty or something worth passing on.",
      },
      {
        title: "Share",
        body: "Describe what happened in your own words, with the right level of confidence.",
      },
      {
        title: "Use",
        body: "Let a useful insight become a better decision, resource or opportunity for someone else.",
      },
    ],
    closingTitle: "The most useful lesson may be the one someone can act on.",
    closingBody:
      "Bring an experience, a question or a resource worth sharing.",
  },
  "culture-community": {
    id: "culture-community",
    englishTitle: "Culture & Community",
    title: "Culture & Community",
    kicker: "Social, cultural & digital engagement",
    description:
      "Explore traditions, meet people and find shared interests that keep Al Dhafra part of your story.",
    intro:
      "A destination becomes meaningful through the relationships and memories people carry forward. Discover respectful ways to participate, return and stay connected.",
    highlights: [
      {
        title: "Follow a shared thread",
        body: "Find cultural activities and community interests that feel relevant to the way you want to participate.",
      },
      {
        title: "Make space for respect",
        body: "Treat stories, photographs and digital contributions with clear consent and care.",
      },
      {
        title: "Stay connected",
        body: "Keep future activities and shared interests visible beyond one festival or one day.",
      },
    ],
    steps: [
      {
        title: "Explore",
        body: "Start with a cultural interest, a local story or a community activity.",
      },
      {
        title: "Participate",
        body: "Choose a way to show up that respects the people, place and permissions involved.",
      },
      {
        title: "Stay close",
        body: "Keep the interests and future opportunities that you would like to return to.",
      },
    ],
    closingTitle: "Community grows when interest has somewhere to go.",
    closingBody:
      "Find a shared interest and let it lead to a thoughtful next step.",
  },
  "build-collaborate": {
    id: "build-collaborate",
    englishTitle: "Build & Collaborate",
    title: "Build & Collaborate",
    kicker: "Institutional, entrepreneurial & voluntary collaboration",
    description:
      "Find partners, explore opportunities and bring ideas to life with a clear next step.",
    intro:
      "Good collaboration is specific. It has an owner, a useful outcome, a bounded ask and a way to know when the work is complete.",
    highlights: [
      {
        title: "Make a clear ask",
        body: "Describe the need, resource or opportunity so the right people can understand where they fit.",
      },
      {
        title: "Keep the work bounded",
        body: "Set an outcome, deliverables, deadlines and acceptance criteria before asking for a contribution.",
      },
      {
        title: "Confirm what happened",
        body: "Separate an introduction from a completed activity and a completed activity from a confirmed outcome.",
      },
    ],
    steps: [
      {
        title: "Frame",
        body: "Give the opportunity a local owner, a clear outcome and the resources it needs.",
      },
      {
        title: "Connect",
        body: "Invite a relevant person, business or organisation through a consent-based introduction.",
      },
      {
        title: "Complete",
        body: "Track the deliverable and let an appropriate beneficiary confirm the result.",
      },
    ],
    closingTitle: "Big ideas become useful when the next step is clear.",
    closingBody:
      "Bring a need, a resource or a practical idea that deserves a thoughtful partner.",
  },
};

const arabicSections: Record<SectionId, SectionContent> = {
  "shop-explore": {
    id: "shop-explore",
    englishTitle: "Shop & Explore",
    title: "تسوّق واستكشف",
    kicker: "فرص اقتصادية وريادية",
    description:
      "اكتشف الأعمال والمنتجات والتجارب المحلية التي تناسب الطريقة التي ترغب بها في قضاء وقتك في الظفرة.",
    intro:
      "ابدأ بما يثير فضولك. يساعدك الدليل المفيد على اكتشاف شيء محلي، والتعبير عمّا تبحث عنه، والعودة باهتمام واضح.",
    highlights: [
      { title: "اكتشف مع السياق", body: "طريقة أوضح لاستكشاف العروض والتجارب والروابط المفيدة مع الحفاظ على قصتها." },
      { title: "عبّر عن حاجة حقيقية", body: "شارك منتجاً أو خدمة ستبحث عنها فعلاً، لتصبح مؤشرات الطلب المتكرر مفهومة دون اعتبارها إيراداً مؤكداً." },
      { title: "أبقِ الباب مفتوحاً", body: "احفظ ما يهمك لتجعل الزيارة أو الشراء أو التواصل المقبل أسهل في الاستمرار." },
    ],
    steps: [
      { title: "تصفّح", body: "ابدأ بمكان أو منتج أو خدمة أو تجربة تناسب خطتك." },
      { title: "عبّر", body: "حوّل اهتماماً حقيقياً إلى إشارة واضحة يمكن لرائد أعمال محلي الاستفادة منها." },
      { title: "عُد", body: "احتفظ باكتشافاتك المفيدة للزيارة أو الطلب أو الحوار المقبل." },
    ],
    closingTitle: "يبدأ الاكتشاف المحلي الجيد بسؤال أفضل.",
    closingBody: "ما الذي سيجعل يومك المقبل في الظفرة أسهل أو أغنى أو أكثر تميزاً؟",
  },
  "learn-share": {
    id: "learn-share",
    englishTitle: "Learn & Share",
    title: "تعلّم وشارك",
    kicker: "المعرفة والخبرة والقدرات البشرية",
    description:
      "تبادل الأفكار وشارك تجاربك واكتشف موارد تعليمية يمكن أن تتجاوز زيارة واحدة.",
    intro:
      "لا تأتي المعرفة المفيدة دائماً مع لقب رسمي. يتيح WASL360 مساحة للرأي والتجربة العملية وخبرة الهواة والخبرة المهنية الموثقة دون الخلط بينها.",
    highlights: [
      { title: "شارك ما لاحظته", body: "حوّل الملاحظات والأسئلة والتجارب إلى شيء يمكن لشخص آخر الاستفادة منه." },
      { title: "حافظ على السياق", body: "ميّز بين التفضيل والتجربة، وبين التجربة والتأهيل المهني." },
      { title: "اعثر على مورد تالٍ", body: "اربط الفضول بموارد تعليمية وريادية ومجتمعية مناسبة." },
    ],
    steps: [
      { title: "لاحظ", body: "ابدأ بسؤال أو صعوبة عملية أو فكرة تستحق النقل." },
      { title: "شارك", body: "صف ما حدث بكلماتك وبدرجة الثقة المناسبة." },
      { title: "استخدم", body: "دع الفكرة المفيدة تقود إلى قرار أو مورد أو فرصة أفضل." },
    ],
    closingTitle: "قد يكون الدرس الأكثر فائدة هو ما يمكن لشخص أن يعمل به.",
    closingBody: "أحضر تجربة أو سؤالاً أو مورداً يستحق المشاركة.",
  },
  "culture-community": {
    id: "culture-community",
    englishTitle: "Culture & Community",
    title: "الثقافة والمجتمع",
    kicker: "تفاعل اجتماعي وثقافي ورقمي",
    description:
      "استكشف التقاليد وتعرّف إلى الناس واعثر على اهتمامات مشتركة تجعل الظفرة جزءاً من قصتك.",
    intro:
      "يصبح المكان ذا معنى من خلال العلاقات والذكريات التي يحملها الناس معهم. اكتشف طرقاً محترمة للمشاركة والعودة والبقاء على تواصل.",
    highlights: [
      { title: "اتبع خيطاً مشتركاً", body: "اعثر على أنشطة ثقافية واهتمامات مجتمعية تناسب طريقة مشاركتك." },
      { title: "اترك مساحة للاحترام", body: "تعامل مع القصص والصور والمساهمات الرقمية بموافقة واضحة وعناية." },
      { title: "ابقَ قريباً", body: "احتفظ بالأنشطة والاهتمامات التي ترغب في العودة إليها بعد المهرجان أو الزيارة." },
    ],
    steps: [
      { title: "استكشف", body: "ابدأ باهتمام ثقافي أو قصة محلية أو نشاط مجتمعي." },
      { title: "شارك", body: "اختر طريقة للحضور تحترم الأشخاص والمكان والأذونات اللازمة." },
      { title: "ابقَ على صلة", body: "احتفظ بالاهتمامات والفرص المستقبلية التي ترغب في العودة إليها." },
    ],
    closingTitle: "ينمو المجتمع عندما يجد الاهتمام طريقاً للاستمرار.",
    closingBody: "اعثر على اهتمام مشترك ودعه يقود إلى خطوة تالية مدروسة.",
  },
  "build-collaborate": {
    id: "build-collaborate",
    englishTitle: "Build & Collaborate",
    title: "ابتكر وتعاون",
    kicker: "تعاون مؤسسي وريادي وتطوعي",
    description:
      "اعثر على شركاء واستكشف الفرص وحوّل الأفكار إلى خطوات واضحة.",
    intro:
      "يكون التعاون الجيد محدداً. له صاحب واضح ونتيجة مفيدة وطلب محدود وطريقة لمعرفة اكتمال العمل.",
    highlights: [
      { title: "قدّم طلباً واضحاً", body: "صف الحاجة أو المورد أو الفرصة حتى يفهم الأشخاص المناسبون دورهم." },
      { title: "حدّد نطاق العمل", body: "ضع نتيجة ومهام ومواعيد ومعايير قبول قبل طلب المساهمة." },
      { title: "أكّد ما حدث", body: "ميّز بين التعارف والنشاط المكتمل، وبين النشاط والنتيجة المؤكدة." },
    ],
    steps: [
      { title: "حدّد", body: "امنح الفرصة صاحباً محلياً ونتيجة واضحة والموارد اللازمة." },
      { title: "تواصل", body: "ادعُ شخصاً أو عملاً أو مؤسسة مناسبة من خلال تعريف قائم على الموافقة." },
      { title: "أنجز", body: "تابع التسليم ودع المستفيد المناسب يؤكد النتيجة." },
    ],
    closingTitle: "تصبح الأفكار الكبيرة مفيدة عندما تكون الخطوة التالية واضحة.",
    closingBody: "أحضر حاجة أو مورداً أو فكرة عملية تستحق شريكاً مناسباً.",
  },
};

const copy = {
  en: {
    nav: {
      explore: "Shop & Explore",
      learn: "Learn & Share",
      community: "Culture & Community",
      opportunities: "Build & Collaborate",
      signIn: "Sign in",
      createAccount: "Create account",
      account: "My account",
      workspace: "My workspace",
      profile: "Profile",
      signOut: "Sign out",
      language: "العربية",
      menu: "Open menu",
    },
    hero: {
      kicker: "Liwa · Al Dhafra · UAE",
      title: "Local roots. Shared opportunities.",
      description:
        "Discover local businesses, exchange ideas, connect with communities and find new opportunities across Al Dhafra.",
      primaryAction: "Start exploring",
      secondaryAction: "See how it works",
      note: "Browse freely. Keep what matters close.",
      visualLabel: "A place to begin",
      visualTitle: "Find your way in.",
      visualBody:
        "From a local discovery to a shared idea, every good next step starts with curiosity.",
    },
    sectionIntro: {
      kicker: "A shared starting point",
      title: "Four ways to find your next reason to stay a little longer.",
      description:
        "WASL360 brings discovery, knowledge, culture and collaboration into one calm place to browse, return to and build from.",
    },
    howItWorks: {
      kicker: "How it grows",
      title: "Start with interest. Leave a useful trace.",
      description:
        "You do not need a formal role to take part. A preference, an experience or a practical idea can be the beginning of something useful.",
      steps: [
        { title: "Explore", body: "Browse at your own pace and follow what feels relevant." },
        { title: "Share", body: "Offer a need, an insight or an idea when you are ready." },
        { title: "Keep going", body: "Return to useful people, places and opportunities over time." },
      ],
    },
    invitation: {
      kicker: "For people who make Al Dhafra what it is",
      title: "A better way to find the people, places and possibilities around you.",
      body:
        "Whether you are planning a visit, growing something local, carrying an idea forward or looking for a way to participate, there is room to begin here.",
      primaryAction: "Create an account",
      secondaryAction: "Browse as a guest",
    },
    footer: {
      description:
        "A shared place to discover, learn, connect and build in Al Dhafra.",
      explore: "Explore",
      community: "Community",
      account: "Account",
      copyright: "WASL360 · Al Dhafra, Abu Dhabi",
      foundationStatus: "Public foundation · 2026",
    },
    sections: englishSections,
  },
  ar: {
    nav: {
      learn: "التعلم والمشاركة",
      explore: "التسوق والاستكشاف",
      community: "الثقافة والمجتمع",
      opportunities: "البناء والتعاون",
      signIn: "تسجيل الدخول",
      createAccount: "إنشاء حساب",
      account: "حسابي",
      workspace: "مساحتي",
      profile: "الملف الشخصي",
      signOut: "تسجيل الخروج",
      language: "English",
      menu: "فتح القائمة",
    },
    hero: {
      kicker: "ليوا · الظفرة · الإمارات",
      title: "اكتشف المزيد من الظفرة.",
      description:
        "استكشف الأعمال المحلية، واكتشف تجارب جديدة، وتعرّف إلى أشخاص، واعثر على فرص تهمّك.",
      primaryAction: "ابدأ الاستكشاف",
      secondaryAction: "تعرّف على طريقة العمل",
      note: "تصفّح بحرية. واحتفظ بما يهمك.",
      visualLabel: "مكان للبدء",
      visualTitle: "اعثر على طريقك.",
      visualBody:
        "من اكتشاف محلي إلى فكرة مشتركة، تبدأ كل خطوة تالية جيدة بالفضول.",
    },
    sectionIntro: {
      kicker: "نقطة بداية مشتركة",
      title: "أربع طرق للعثور على سبب جديد للبقاء وقتاً أطول.",
      description:
        "يجمع WASL360 الاكتشاف والمعرفة والثقافة والتعاون في مكان هادئ يمكنك التصفح والعودة والبناء انطلاقاً منه.",
    },
    howItWorks: {
      kicker: "كيف يستمر الأثر",
      title: "ابدأ باهتمام. واترك أثراً مفيداً.",
      description:
        "لا تحتاج إلى دور رسمي للمشاركة. يمكن أن يكون التفضيل أو التجربة أو الفكرة العملية بداية لشيء مفيد.",
      steps: [
        { title: "استكشف", body: "تصفّح على مهل واتبع ما تشعر بأنه مناسب لك." },
        { title: "شارك", body: "قدّم حاجة أو فكرة أو ملاحظة عندما تكون مستعداً." },
        { title: "واصل", body: "عد إلى الأشخاص والأماكن والفرص المفيدة مع الوقت." },
      ],
    },
    invitation: {
      kicker: "لمن يصنعون الظفرة كما هي",
      title: "طريقة أفضل للعثور على الأشخاص والأماكن والإمكانات من حولك.",
      body:
        "سواء كنت تخطط لزيارة أو تنمّي مشروعاً محلياً أو تحمل فكرة إلى الأمام أو تبحث عن طريقة للمشاركة، هناك مساحة لتبدأ من هنا.",
      primaryAction: "إنشاء حساب",
      secondaryAction: "تصفّح كزائر",
    },
    footer: {
      description: "مساحة مشتركة لاكتشاف الظفرة والتعلّم والتواصل والبناء فيها.",
      explore: "استكشف",
      community: "المجتمع",
      account: "الحساب",
      copyright: "WASL360 · الظفرة، أبوظبي",
      foundationStatus: "الواجهة العامة · 2026",
    },
    sections: arabicSections,
  },
} satisfies Record<Locale, HomeCopy>;

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function isSectionId(value: string): value is SectionId {
  return sectionIds.includes(value as SectionId);
}

export function getHomeCopy(locale: Locale): HomeCopy {
  return copy[locale];
}

export function getSectionContent(
  locale: Locale,
  sectionId: SectionId,
): SectionContent {
  return copy[locale].sections[sectionId];
}

export function localizedPath(locale: Locale, pathname: string): string {
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;

  if (locale === "en") {
    return normalizedPath;
  }

  return normalizedPath === "/" ? "/ar" : `/ar${normalizedPath}`;
}
