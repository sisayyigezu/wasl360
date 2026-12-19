import type { Locale, SectionId } from "@/lib/content";
import type {
  ConnectionStatus,
  OpportunityKind,
  AvailabilityType,
  OutcomeStatus,
  SignalKind,
} from "@/lib/opportunities/types";

export type OpportunityCopy = {
  feed: {
    eyebrow: string;
    title: string;
    description: string;
    empty: string;
    notConfigured: string;
    migrationMissing: string;
    verified: string;
    source: string;
    location: string;
    deadline: string;
    save: string;
    saved: string;
    remove: string;
    connect: string;
    signIn: string;
    signInToAct: string;
    requestSent: string;
    details: string;
    externalResource: string;
    communityOpportunity: string;
    visitSource: string;
    availability: Record<AvailabilityType, string>;
  };
  submission: {
    eyebrow: string;
    title: string;
    description: string;
    kind: string;
    signalKind: string;
    titleLabel: string;
    summary: string;
    body: string;
    topics: string;
    sourceUrl: string;
    sourceLabel: string;
    consent: string;
    submitOpportunity: string;
    submitSignal: string;
    pending: string;
    submitted: string;
    signIn: string;
    note: string;
  };
  workspace: {
    saved: string;
    recommendations: string;
    demands: string;
    opportunityPosts: string;
    connections: string;
    outcomes: string;
    sharedPatterns: string;
    noSaved: string;
    noRecommendations: string;
    noDemands: string;
    noOpportunityPosts: string;
    noConnections: string;
    noOutcomes: string;
    noSharedPatterns: string;
    sharedCount: string;
    status: string;
    publicationStatus: string;
    submitted: string;
    requested: string;
    respond: string;
    accept: string;
    decline: string;
    cancel: string;
    proposeOutcome: string;
    start: string;
    awaitConfirmation: string;
    confirm: string;
    dispute: string;
    outcomeSummary: string;
    completionNotes: string;
    reason: string;
    activity: string;
    resourceSuggestion: string;
    discoverySuggestion: string;
    communityOpportunity: string;
    resources: string;
    nextStep: string;
    externalNextStep: string;
    communityNextStep: string;
  };
  status: {
    notConfigured: string;
    signInRequired: string;
    migrationMissing: string;
    invalid: string;
    generic: string;
    saved: string;
    removed: string;
    connectionSent: string;
    externalConnection: string;
    connectionUpdated: string;
    outcomeUpdated: string;
    submitted: string;
    moderatorRequired: string;
    published: string;
    archived: string;
  };
  labels: {
    opportunityKinds: Record<OpportunityKind, string>;
    signalKinds: Record<SignalKind, string>;
    connectionStatuses: Record<ConnectionStatus, string>;
    outcomeStatuses: Record<OutcomeStatus, string>;
  };
};

const english: OpportunityCopy = {
  feed: {
    eyebrow: "Verified opportunity intelligence",
    title: "Useful records, with their source in view.",
    description:
      "Browse published opportunities and resources that have a clear owner, source and verification trail.",
    empty: "No verified opportunities are published for this path yet.",
    notConfigured: "Connect Supabase to load verified opportunities from the shared database.",
    migrationMissing: "The opportunity migration is not available yet. Apply the database migrations before browsing live records.",
    verified: "Verified",
    source: "Source",
    location: "Location",
    deadline: "Deadline",
    save: "Save",
    saved: "Saved",
    remove: "Remove save",
    connect: "Request a connection",
    signIn: "Sign in to save or connect",
    signInToAct: "Sign in to take this next step.",
    requestSent: "Connection requested.",
    details: "Read details",
    externalResource: "External resource",
    communityOpportunity: "Community opportunity",
    visitSource: "Visit source",
    availability: {
      ongoing: "Ongoing",
      seasonal: "Seasonal",
      historical: "Historical",
      time_bounded: "Currently time-bound",
    },
  },
  submission: {
    eyebrow: "Share something useful",
    title: "What would you like to add?",
    description: "Choose a way to contribute. A moderator reviews submissions before they appear publicly.",
    kind: "What kind of opportunity is this?",
    signalKind: "What are you sharing?",
    titleLabel: "Give it a short title",
    summary: "One-line summary",
    body: "Tell people what matters",
    topics: "Related topics",
    sourceUrl: "Source URL (optional)",
    sourceLabel: "Source name (optional)",
    consent: "I consent to a relevant person contacting me about this submission.",
    submitOpportunity: "Post opportunity",
    submitSignal: "Share interest or idea",
    pending: "Submitting…",
    submitted: "Submitted for review.",
    signIn: "Sign in to share",
    note: "A moderator reviews this before it appears publicly.",
  },
  workspace: {
    saved: "Saved opportunities",
    recommendations: "Grounded recommendations",
    demands: "Your submissions",
    opportunityPosts: "Your opportunity posts",
    connections: "Your connections",
    outcomes: "Outcome tracking",
    sharedPatterns: "Shared demand patterns",
    noSaved: "You have not saved a verified opportunity yet.",
    noRecommendations: "No matching opportunities are available yet. Browse the four sections for more regional resources.",
    noDemands: "Your submitted needs, offers and experiences will appear here.",
    noOpportunityPosts: "Your opportunity posts will appear here after you submit them.",
    noConnections: "Connection requests and responses will appear here.",
    noOutcomes: "Confirmed outcomes begin after an accepted connection has a bounded next step.",
    noSharedPatterns: "No recurring published signal has reached the privacy threshold yet.",
    sharedCount: "published signals",
    status: "Status",
    publicationStatus: "Publication status",
    submitted: "Submitted",
    requested: "Requested",
    respond: "Respond",
    accept: "Accept",
    decline: "Decline",
    cancel: "Cancel",
    proposeOutcome: "Propose an outcome",
    start: "Mark in progress",
    awaitConfirmation: "Ask for confirmation",
    confirm: "Confirm outcome",
    dispute: "Dispute outcome",
    outcomeSummary: "What should happen",
    completionNotes: "Completion notes",
    reason: "Why this is here",
    activity: "My activity",
    resourceSuggestion: "Resource-based suggestion",
    discoverySuggestion: "Discovery suggestion",
    communityOpportunity: "Community opportunity",
    resources: "Resources to explore",
    nextStep: "Next step",
    externalNextStep: "Visit the official source to explore this resource.",
    communityNextStep: "Review the details and request a connection with the listed participant.",
  },
  status: {
    notConfigured: "Connect Supabase before using this workspace action.",
    signInRequired: "Sign in to use this action.",
    migrationMissing: "The shared opportunity schema is not available yet. Apply the migrations, then try again.",
    invalid: "Check the highlighted information and try again.",
    generic: "That request could not be completed. Please try again.",
    saved: "Saved to your workspace.",
    removed: "Removed from your workspace.",
    connectionSent: "Connection request sent.",
    externalConnection: "External resources must be contacted through their source.",
    connectionUpdated: "Connection status updated.",
    outcomeUpdated: "Outcome status updated.",
    submitted: "Submitted for review.",
    moderatorRequired: "Only an authorized moderator can perform that action.",
    published: "Published after verification.",
    archived: "Archived.",
  },
  labels: {
    opportunityKinds: {
      listing: "Listing",
      resource: "Resource",
      activity: "Activity",
      collaboration: "Collaboration",
    },
    signalKinds: {
      interest: "Interest",
      need: "Need",
      offer: "Offer",
      experience: "Experience",
      feedback: "Feedback",
    },
    connectionStatuses: {
      pending: "Pending",
      accepted: "Accepted",
      declined: "Declined",
      cancelled: "Cancelled",
    },
    outcomeStatuses: {
      proposed: "Proposed",
      in_progress: "In progress",
      awaiting_confirmation: "Awaiting confirmation",
      confirmed: "Confirmed",
      disputed: "Disputed",
      cancelled: "Cancelled",
    },
  },
};

const arabic: OpportunityCopy = {
  feed: {
    eyebrow: "معلومات موثقة عن الفرص",
    title: "سجلات مفيدة مع مصدرها واضحاً.",
    description: "تصفّح الفرص والموارد المنشورة التي تملك مصدراً ومالكاً ومسار تحقق واضحاً.",
    empty: "لا توجد فرص موثقة منشورة لهذا المسار بعد.",
    notConfigured: "اربط Supabase لتحميل الفرص الموثقة من قاعدة البيانات المشتركة.",
    migrationMissing: "مخطط الفرص غير متاح بعد. طبّق ترحيلات قاعدة البيانات قبل تصفّح السجلات الحية.",
    verified: "موثّق",
    source: "المصدر",
    location: "الموقع",
    deadline: "الموعد النهائي",
    save: "حفظ",
    saved: "محفوظ",
    remove: "إزالة الحفظ",
    connect: "طلب تواصل",
    signIn: "سجّل الدخول للحفظ أو التواصل",
    signInToAct: "سجّل الدخول لاتخاذ هذه الخطوة.",
    requestSent: "تم إرسال طلب التواصل.",
    details: "اقرأ التفاصيل",
    externalResource: "مورد خارجي",
    communityOpportunity: "فرصة مجتمعية",
    visitSource: "زيارة المصدر",
    availability: {
      ongoing: "مستمر",
      seasonal: "موسمي",
      historical: "سجل تاريخي",
      time_bounded: "متاح لفترة محددة",
    },
  },
  submission: {
    eyebrow: "اترك أثراً مفيداً",
    title: "شارك حاجة أو عرضاً أو تجربة حقيقية.",
    description: "تبقى المشاركات قيد المراجعة حتى يتحقق منها مشرف مخوّل. لا يتم اعتبار أي مشاركة موثقة تلقائياً.",
    kind: "نوع السجل",
    signalKind: "ماذا تشارك؟",
    titleLabel: "عنوان مختصر",
    summary: "ملخص",
    body: "التفاصيل",
    topics: "المواضيع",
    sourceUrl: "رابط المصدر (اختياري)",
    sourceLabel: "اسم المصدر (اختياري)",
    consent: "أوافق على أن يتواصل معي شخص مناسب بخصوص هذه المشاركة.",
    submitOpportunity: "إرسال فرصة",
    submitSignal: "مشاركة إشارة",
    pending: "جارٍ الإرسال…",
    submitted: "تم الإرسال للمراجعة.",
    signIn: "سجّل الدخول للمشاركة",
    note: "استخدم كلماتك الخاصة. أضف مصدراً عاماً عند وجوده؛ وسيتحقق المشرفون منه قبل النشر.",
  },
  workspace: {
    saved: "الفرص المحفوظة",
    recommendations: "توصيات مستندة إلى بيانات",
    demands: "مشاركاتك",
    opportunityPosts: "فرصك المنشورة",
    connections: "اتصالاتك",
    outcomes: "تتبع النتائج",
    sharedPatterns: "أنماط الاهتمام المشتركة",
    noSaved: "لم تحفظ فرصة موثقة بعد.",
    noRecommendations: "لا توجد فرص مطابقة حالياً. تصفح الأقسام الأربعة لمزيد من الموارد الإقليمية.",
    noDemands: "ستظهر حاجاتك وعروضك وتجاربك المرسلة هنا.",
    noOpportunityPosts: "ستظهر فرصك هنا بعد إرسالها للمراجعة.",
    noConnections: "ستظهر طلبات التواصل والردود هنا.",
    noOutcomes: "تبدأ النتائج المؤكدة بعد قبول التواصل وتحديد خطوة تالية واضحة.",
    noSharedPatterns: "لم تصل أي إشارة منشورة متكررة إلى حد الخصوصية بعد.",
    sharedCount: "إشارات منشورة",
    status: "الحالة",
    publicationStatus: "حالة النشر",
    submitted: "تم الإرسال",
    requested: "تم الطلب",
    respond: "الرد",
    accept: "قبول",
    decline: "رفض",
    cancel: "إلغاء",
    proposeOutcome: "اقتراح نتيجة",
    start: "تحديد قيد التنفيذ",
    awaitConfirmation: "طلب التأكيد",
    confirm: "تأكيد النتيجة",
    dispute: "الاعتراض على النتيجة",
    outcomeSummary: "ما الذي ينبغي أن يحدث؟",
    completionNotes: "ملاحظات الإنجاز",
    reason: "سبب ظهورها",
    activity: "نشاطي",
    resourceSuggestion: "اقتراح مستند إلى مورد",
    discoverySuggestion: "اقتراح للاستكشاف",
    communityOpportunity: "فرصة مجتمعية",
    resources: "موارد للاستكشاف",
    nextStep: "الخطوة التالية",
    externalNextStep: "زر المصدر الرسمي لاستكشاف هذا المورد.",
    communityNextStep: "راجع التفاصيل واطلب التواصل مع المشارك المذكور.",
  },
  status: {
    notConfigured: "اربط Supabase قبل استخدام هذا الإجراء.",
    signInRequired: "سجّل الدخول لاستخدام هذا الإجراء.",
    migrationMissing: "مخطط الفرص المشترك غير متاح بعد. طبّق الترحيلات ثم حاول مرة أخرى.",
    invalid: "راجع المعلومات وحاول مرة أخرى.",
    generic: "تعذر إكمال الطلب. يرجى المحاولة مرة أخرى.",
    saved: "تم الحفظ في مساحتك.",
    removed: "تمت الإزالة من مساحتك.",
    connectionSent: "تم إرسال طلب التواصل.",
    externalConnection: "يجب التواصل مع الموارد الخارجية عبر مصدرها.",
    connectionUpdated: "تم تحديث حالة التواصل.",
    outcomeUpdated: "تم تحديث حالة النتيجة.",
    submitted: "تم الإرسال للمراجعة.",
    moderatorRequired: "لا يمكن تنفيذ هذا الإجراء إلا لمشرف مخوّل.",
    published: "تم النشر بعد التحقق.",
    archived: "تمت الأرشفة.",
  },
  labels: {
    opportunityKinds: {
      listing: "دليل",
      resource: "مورد",
      activity: "نشاط",
      collaboration: "تعاون",
    },
    signalKinds: {
      interest: "اهتمام",
      need: "حاجة",
      offer: "عرض",
      experience: "تجربة",
      feedback: "ملاحظات",
    },
    connectionStatuses: {
      pending: "قيد الانتظار",
      accepted: "مقبول",
      declined: "مرفوض",
      cancelled: "ملغى",
    },
    outcomeStatuses: {
      proposed: "مقترحة",
      in_progress: "قيد التنفيذ",
      awaiting_confirmation: "بانتظار التأكيد",
      confirmed: "مؤكدة",
      disputed: "متنازع عليها",
      cancelled: "ملغاة",
    },
  },
};

export function getOpportunityCopy(locale: Locale): OpportunityCopy {
  return locale === "ar" ? arabic : english;
}

export function getSectionSubmissionDefaults(section: SectionId): {
  opportunityKind: OpportunityKind;
  signalKind: SignalKind;
} {
  switch (section) {
    case "shop-explore":
      return { opportunityKind: "listing", signalKind: "need" };
    case "learn-share":
      return { opportunityKind: "resource", signalKind: "experience" };
    case "culture-community":
      return { opportunityKind: "activity", signalKind: "interest" };
    case "build-collaborate":
      return { opportunityKind: "collaboration", signalKind: "offer" };
  }
}

export type SectionSubmissionCopy = {
  signalTitle: string;
  signalDescription: string;
  signalExample: string;
  opportunityTitle: string;
  opportunityDescription: string;
  opportunityExample: string;
};

const sectionSubmissionCopy: Record<Locale, Record<SectionId, SectionSubmissionCopy>> = {
  en: {
    "shop-explore": {
      signalTitle: "Share an interest or idea",
      signalDescription: "Tell us what you would like to buy, try or see made locally.",
      signalExample: "Example: I would buy locally made date gift boxes after the festival.",
      opportunityTitle: "Post an opportunity",
      opportunityDescription: "Share a product, service or producer that visitors could discover.",
      opportunityExample: "Example: A family farm offering pre-booked date-palm visits.",
    },
    "learn-share": {
      signalTitle: "Share an interest or idea",
      signalDescription: "Share a question, experience or skill that could help someone learn.",
      signalExample: "Example: I want a practical workshop on pricing handmade products.",
      opportunityTitle: "Post an opportunity",
      opportunityDescription: "Recommend a useful learning resource, workshop or knowledge exchange.",
      opportunityExample: "Example: A business mentor offering a short market-readiness session.",
    },
    "culture-community": {
      signalTitle: "Share an interest or idea",
      signalDescription: "Tell us about a story, tradition or community activity you would value.",
      signalExample: "Example: I would join a small group learning about local palm crafts.",
      opportunityTitle: "Post an opportunity",
      opportunityDescription: "Share a cultural activity, heritage resource or community invitation.",
      opportunityExample: "Example: A heritage demonstration with a clear public source.",
    },
    "build-collaborate": {
      signalTitle: "Share an interest or idea",
      signalDescription: "Describe a need, resource or practical skill that could lead to collaboration.",
      signalExample: "Example: I can help a local producer photograph products for an online shop.",
      opportunityTitle: "Post an opportunity",
      opportunityDescription: "Share a bounded project, partnership route or volunteer opportunity.",
      opportunityExample: "Example: A two-day visitor-hosting role with confirmed dates and duties.",
    },
  },
  ar: {
    "shop-explore": {
      signalTitle: "شارك اهتماماً أو فكرة",
      signalDescription: "أخبرنا بما ترغب في شرائه أو تجربته أو رؤيته مصنوعاً محلياً.",
      signalExample: "مثال: سأشتري علب هدايا من التمور المحلية بعد المهرجان.",
      opportunityTitle: "انشر فرصة",
      opportunityDescription: "شارك منتجاً أو خدمة أو منتجاً محلياً يمكن للزوار اكتشافه.",
      opportunityExample: "مثال: مزرعة عائلية تقدم زيارات محجوزة للنخيل.",
    },
    "learn-share": {
      signalTitle: "شارك اهتماماً أو فكرة",
      signalDescription: "شارك سؤالاً أو تجربة أو مهارة قد تساعد شخصاً آخر على التعلم.",
      signalExample: "مثال: أبحث عن ورشة عملية حول تسعير المنتجات اليدوية.",
      opportunityTitle: "انشر فرصة",
      opportunityDescription: "شارك مورداً تعليمياً أو ورشة أو مساحة لتبادل المعرفة.",
      opportunityExample: "مثال: مرشد أعمال يقدم جلسة قصيرة حول جاهزية السوق.",
    },
    "culture-community": {
      signalTitle: "شارك اهتماماً أو فكرة",
      signalDescription: "أخبرنا عن قصة أو تقليد أو نشاط مجتمعي يهمك.",
      signalExample: "مثال: أرغب في تعلم حرفة من سعف النخيل مع مجموعة صغيرة.",
      opportunityTitle: "انشر فرصة",
      opportunityDescription: "شارك نشاطاً ثقافياً أو مورداً تراثياً أو دعوة مجتمعية.",
      opportunityExample: "مثال: عرض تراثي له مصدر عام واضح.",
    },
    "build-collaborate": {
      signalTitle: "شارك اهتماماً أو فكرة",
      signalDescription: "صف حاجة أو مورداً أو مهارة عملية يمكن أن تقود إلى تعاون.",
      signalExample: "مثال: أستطيع مساعدة منتج محلي في تصوير منتجاته لمتجر إلكتروني.",
      opportunityTitle: "انشر فرصة",
      opportunityDescription: "شارك مشروعاً محدداً أو مسار شراكة أو فرصة تطوع.",
      opportunityExample: "مثال: دور لاستقبال الزوار ليومين مع مواعيد ومهام مؤكدة.",
    },
  },
};

export function getSectionSubmissionCopy(locale: Locale, section: SectionId): SectionSubmissionCopy {
  return sectionSubmissionCopy[locale][section];
}
