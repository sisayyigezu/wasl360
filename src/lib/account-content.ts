import type { Locale } from "@/lib/content";

export type AccountCopy = {
  signIn: {
    eyebrow: string;
    title: string;
    lede: string;
    email: string;
    password: string;
    submit: string;
    pending: string;
    alternate: string;
    alternateLink: string;
  };
  createAccount: {
    eyebrow: string;
    title: string;
    lede: string;
    displayName: string;
    email: string;
    password: string;
    submit: string;
    pending: string;
    alternate: string;
    alternateLink: string;
  };
  profile: {
    eyebrow: string;
    title: string;
    lede: string;
    displayName: string;
    locale: string;
    english: string;
    arabic: string;
    categories: string;
    categoriesHint: string;
    interests: string;
    interestsHint: string;
    submit: string;
    pending: string;
    workspaceLink: string;
  };
  workspace: {
    eyebrow: string;
    title: string;
    lede: string;
    profile: string;
    email: string;
    categories: string;
    interests: string;
    setup: string;
    explore: string;
    signOut: string;
  };
  status: {
    notConfigured: string;
    migrationMissing: string;
    signedOut: string;
    confirmationSent: string;
    genericError: string;
    invalidCredentials: string;
    accountExists: string;
    saved: string;
  };
  backHome: string;
};

const accountCopy: Record<Locale, AccountCopy> = {
  en: {
    signIn: {
      eyebrow: "WASL360 account",
      title: "Sign in",
      lede: "Keep useful discoveries, interests and next steps close to you.",
      email: "Email address",
      password: "Password",
      submit: "Sign in",
      pending: "Signing in…",
      alternate: "New to WASL360?",
      alternateLink: "Create an account",
    },
    createAccount: {
      eyebrow: "WASL360 account",
      title: "Create an account",
      lede: "Start with a simple profile. You can browse freely before deciding what to keep close.",
      displayName: "Display name",
      email: "Email address",
      password: "Password",
      submit: "Create account",
      pending: "Creating account…",
      alternate: "Already have an account?",
      alternateLink: "Sign in",
    },
    profile: {
      eyebrow: "Set up your profile",
      title: "Give your interests somewhere to go.",
      lede: "Choose any categories that describe how you may use WASL360. They help personalize your experience and never grant permissions.",
      displayName: "Display name",
      locale: "Preferred language",
      english: "English",
      arabic: "Arabic",
      categories: "What brings you here?",
      categoriesHint: "Choose one or more.",
      interests: "Interests",
      interestsHint: "Add up to 12 comma-separated interests, such as heritage, local food or learning.",
      submit: "Save profile",
      pending: "Saving profile…",
      workspaceLink: "Back to workspace",
    },
    workspace: {
      eyebrow: "Your WASL360 space",
      title: "Keep the useful next step close.",
      lede: "Your account is ready for the next layer of discovery, sharing and collaboration.",
      profile: "Profile",
      email: "Signed in as",
      categories: "Profile categories",
      interests: "Saved interests",
      setup: "Complete profile",
      explore: "Continue exploring",
      signOut: "Sign out",
    },
    status: {
      notConfigured: "Connect the Supabase project and add local environment variables before using account actions.",
      migrationMissing: "Your account is connected, but the profile migration is not available yet. Apply the migration, then try again.",
      signedOut: "You have been signed out.",
      confirmationSent: "Check your email to confirm your account, then return here to finish your profile.",
      genericError: "That request could not be completed. Please try again.",
      invalidCredentials: "The email or password is not correct.",
      accountExists: "An account with that email may already exist. Try signing in.",
      saved: "Your profile is saved.",
    },
    backHome: "Back to homepage",
  },
  ar: {
    signIn: {
      eyebrow: "حساب WASL360",
      title: "تسجيل الدخول",
      lede: "احتفظ باكتشافاتك واهتماماتك وخطواتك التالية المفيدة بالقرب منك.",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      submit: "تسجيل الدخول",
      pending: "جارٍ تسجيل الدخول…",
      alternate: "جديد على WASL360؟",
      alternateLink: "إنشاء حساب",
    },
    createAccount: {
      eyebrow: "حساب WASL360",
      title: "إنشاء حساب",
      lede: "ابدأ بملف شخصي بسيط. يمكنك التصفح بحرية قبل اختيار ما تريد الاحتفاظ به.",
      displayName: "الاسم الظاهر",
      email: "البريد الإلكتروني",
      password: "كلمة المرور",
      submit: "إنشاء حساب",
      pending: "جارٍ إنشاء الحساب…",
      alternate: "لديك حساب بالفعل؟",
      alternateLink: "تسجيل الدخول",
    },
    profile: {
      eyebrow: "إعداد ملفك الشخصي",
      title: "امنح اهتماماتك مساحة للنمو.",
      lede: "اختر الفئات التي تصف طريقة استخدامك المحتملة لـ WASL360. تساعد على تخصيص تجربتك ولا تمنح أي صلاحيات.",
      displayName: "الاسم الظاهر",
      locale: "اللغة المفضلة",
      english: "English",
      arabic: "العربية",
      categories: "ما الذي أتى بك إلى هنا؟",
      categoriesHint: "اختر فئة واحدة أو أكثر.",
      interests: "الاهتمامات",
      interestsHint: "أضف ما يصل إلى 12 اهتماماً مفصولاً بفواصل، مثل التراث أو الطعام المحلي أو التعلم.",
      submit: "حفظ الملف الشخصي",
      pending: "جارٍ حفظ الملف…",
      workspaceLink: "العودة إلى المساحة الشخصية",
    },
    workspace: {
      eyebrow: "مساحتك في WASL360",
      title: "احتفظ بالخطوة التالية المفيدة بالقرب منك.",
      lede: "حسابك جاهز للطبقة التالية من الاكتشاف والمشاركة والتعاون.",
      profile: "الملف الشخصي",
      email: "مسجل الدخول باسم",
      categories: "فئات الملف الشخصي",
      interests: "الاهتمامات المحفوظة",
      setup: "إكمال الملف الشخصي",
      explore: "متابعة الاستكشاف",
      signOut: "تسجيل الخروج",
    },
    status: {
      notConfigured: "اربط مشروع Supabase وأضف متغيرات البيئة المحلية قبل استخدام إجراءات الحساب.",
      migrationMissing: "حسابك متصل، لكن ترحيل الملف الشخصي غير متاح بعد. طبّق الترحيل ثم حاول مرة أخرى.",
      signedOut: "تم تسجيل خروجك.",
      confirmationSent: "تحقق من بريدك الإلكتروني لتأكيد الحساب، ثم عد إلى هنا لإكمال ملفك الشخصي.",
      genericError: "تعذر إكمال الطلب. يرجى المحاولة مرة أخرى.",
      invalidCredentials: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      accountExists: "قد يكون هناك حساب بهذا البريد الإلكتروني. جرب تسجيل الدخول.",
      saved: "تم حفظ ملفك الشخصي.",
    },
    backHome: "العودة إلى الصفحة الرئيسية",
  },
};

export function getAccountCopy(locale: Locale): AccountCopy {
  return accountCopy[locale];
}
