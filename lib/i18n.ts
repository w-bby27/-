import type { DocumentError } from "./documentDetails";
import type { AuthError, Department, DocType, Issuer, Lang, RelationKind, Status, Topic } from "./types";

export const LANGS: Lang[] = ["ar", "en"];
export const DEFAULT_LANG: Lang = "ar";
export const LANG_COOKIE = "lang";

export const isLang = (value: string): value is Lang =>
  (LANGS as string[]).includes(value);

export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");

type Dictionary = {
  siteName: string;
  siteDescription: string;
  demoNotice: string;
  skip: string;
  menu: string;
  mainNav: string;
  search: string;
  guide: string;
  footerText: string;
  heroTitle: string;
  heroText: string;
  searchLabel: string;
  searchPlaceholder: string;
  tryThese: string;
  examples: string[];
  latest: string;
  byTopic: string;
  viewAll: string;
  allTypes: string;
  type: string;
  topic: string;
  year: string;
  status: string;
  all: string;
  clear: string;
  results: string;
  noResults: string;
  noResultsHint: string;
  searchTitle: string;
  searchText: string;
  issuer: string;
  issued: string;
  effective: string;
  details: string;
  contents: string;
  fullText: string;
  related: string;
  print: string;
  openPdf: string;
  article: string;
  clause: string;
  notFoundTitle: string;
  notFoundText: string;
  backHome: string;
  errorTitle: string;
  errorText: string;
  tryAgain: string;
  repealedNotice: string;
  amendedNotice: string;
  types: Record<DocType, { plural: string; single: string; intro: string }>;
  topics: Record<Topic, string>;
  issuers: Record<Issuer, string>;
  statuses: Record<Status, string>;
  statusHelp: Record<Status, string>;
  relations: Record<RelationKind, string>;
  reverseRelations: Record<RelationKind, string>;
  auth: Record<
    | "signIn"
    | "signUp"
    | "signInText"
    | "signUpText"
    | "noAccount"
    | "haveAccount"
    | "name"
    | "email"
    | "password"
    | "department"
    | "dob"
    | "phone"
    | "choose"
    | "passwordHint"
    | "phoneHint"
    | "wait"
    | "checkEmail"
    | "profile"
    | "profileText"
    | "noProfile"
    | "logOut"
    | "deleteAccount"
    | "deleteTitle"
    | "deleteText"
    | "deleteConfirm"
    | "cancel"
    | "deleted"
    | "editProfile"
    | "editProfileText"
    | "emailFixed"
    | "save"
    | "saved",
    string
  > & { errors: Record<AuthError, string> };
  departments: Record<Department, string>;
  manage: Record<
    | "nav"
    | "title"
    | "text"
    | "add"
    | "addText"
    | "edit"
    | "editTitle"
    | "editText"
    | "draft"
    | "drafts"
    | "published"
    | "noNumber"
    | "basics"
    | "number"
    | "inArabic"
    | "inEnglish"
    | "docTitle"
    | "summary"
    | "pdf"
    | "pdfHint"
    | "choose"
    | "articles"
    | "articlesHint"
    | "articleTitle"
    | "articleText"
    | "addArticle"
    | "remove"
    | "moveUp"
    | "links"
    | "linksHint"
    | "linkKind"
    | "linkTo"
    | "addLink"
    | "draftHint"
    | "publish"
    | "saveDraft"
    | "saveChanges"
    | "unpublish"
    | "delete"
    | "deleteTitle"
    | "deleteText"
    | "deleteConfirm"
    | "donePublished"
    | "doneDraft"
    | "doneDeleted",
    string
  > & { errors: Record<DocumentError, string> };
  guideTitle: string;
  guideText: string;
  guideTypes: string;
  guideTypeText: Record<DocType, string>;
  guideStatus: string;
  guideFaq: string;
  faq: { q: string; a: string }[];
};

const ar: Dictionary = {
  siteName: "سجل التشريعات",
  siteDescription: "موقع تجريبي لتصفح القوانين والتعاميم والقرارات والبحث فيها.",
  demoNotice: "موقع تجريبي. جميع القوانين والجهات والتواريخ هنا من نسج الخيال.",
  skip: "انتقل إلى المحتوى",
  menu: "القائمة",
  mainNav: "التنقل الرئيسي",
  search: "بحث",
  guide: "الدليل",
  footerText: "لا يُعتد بأي نص في هذا الموقع كمرجع قانوني.",
  heroTitle: "ابحث في القوانين والتعاميم والقرارات",
  heroText: "اقرأ النص كاملاً، واعرف إن كان ساريًا، وما الذي عدّله أو حلّ محله.",
  searchLabel: "ابحث بالكلمة أو بالرقم",
  searchPlaceholder: "مثال: العمل عن بُعد أو 12/2024",
  tryThese: "جرّب:",
  examples: ["البيانات الشخصية", "الرسوم", "النفايات"],
  latest: "آخر ما صدر",
  byTopic: "تصفح حسب الموضوع",
  viewAll: "عرض الكل",
  allTypes: "كل الأنواع",
  type: "النوع",
  topic: "الموضوع",
  year: "السنة",
  status: "الحالة",
  all: "الكل",
  clear: "مسح التصفية",
  results: "النتائج",
  noResults: "لا توجد وثائق مطابقة",
  noResultsHint: "جرّب كلمة أقصر، أو امسح التصفية لعرض كل الوثائق.",
  searchTitle: "البحث في كل الوثائق",
  searchText: "يشمل البحث العناوين والملخصات ونصوص المواد.",
  issuer: "جهة الإصدار",
  issued: "تاريخ الإصدار",
  effective: "تاريخ السريان",
  details: "بيانات الوثيقة",
  contents: "المحتويات",
  fullText: "النص الكامل",
  related: "وثائق مرتبطة",
  print: "طباعة",
  openPdf: "ملف PDF",
  article: "مادة",
  clause: "بند",
  notFoundTitle: "الصفحة غير موجودة",
  notFoundText: "قد يكون الرابط غير صحيح. ابحث عن الوثيقة أو عد إلى الرئيسية.",
  backHome: "العودة إلى الرئيسية",
  errorTitle: "تعذّر تحميل الوثائق",
  errorText: "حدث خطأ أثناء تحميل الصفحة. حاول مرة أخرى بعد قليل.",
  tryAgain: "إعادة المحاولة",
  repealedNotice: "هذه الوثيقة ملغاة ولم تعد سارية.",
  amendedNotice: "عُدّلت هذه الوثيقة. اقرأها مع التعديل.",
  types: {
    laws: {
      plural: "القوانين",
      single: "قانون",
      intro: "القواعد العامة الملزمة للجميع، مرتبة من الأحدث إلى الأقدم.",
    },
    circulars: {
      plural: "التعاميم",
      single: "تعميم",
      intro: "توضيحات وتعليمات تشرح كيفية تطبيق القوانين والقرارات.",
    },
    decisions: {
      plural: "القرارات",
      single: "قرار",
      intro: "الأحكام التفصيلية التي تصدرها الجهات لتنفيذ القوانين.",
    },
  },
  topics: {
    labour: "العمل",
    business: "الأعمال والتراخيص",
    digital: "البيانات والخدمات الرقمية",
    environment: "البيئة",
    health: "الصحة",
  },
  issuers: {
    legislative_council: "مجلس التشريع التجريبي",
    labour_authority: "هيئة العمل التجريبية",
    licensing_authority: "هيئة التراخيص التجريبية",
    digital_authority: "هيئة الخدمات الرقمية التجريبية",
    environment_authority: "هيئة البيئة التجريبية",
    health_authority: "هيئة الصحة التجريبية",
  },
  statuses: { active: "سارٍ", amended: "معدّل", repealed: "ملغى" },
  statusHelp: {
    active: "النص مطبّق كما هو معروض.",
    amended: "النص ما زال مطبّقًا، لكن وثيقة لاحقة غيّرت جزءًا منه.",
    repealed: "النص لم يعد مطبّقًا، ويبقى هنا للرجوع إليه فقط.",
  },
  relations: {
    explains: "يوضّح",
    implements: "صدر تنفيذًا لـ",
    amends: "يعدّل",
    repeals: "يلغي",
  },
  reverseRelations: {
    explains: "يوضّحه",
    implements: "ينفّذه",
    amends: "عدّله",
    repeals: "ألغاه",
  },
  auth: {
    signIn: "تسجيل الدخول",
    signUp: "إنشاء حساب",
    signInText: "سجّل الدخول لتصفح القوانين والتعاميم والقرارات.",
    signUpText: "هذا موقع تجريبي، فاستخدم بيانات وهمية لا بياناتك الحقيقية.",
    noAccount: "ليس لديك حساب؟",
    haveAccount: "لديك حساب؟",
    name: "الاسم",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    department: "الإدارة",
    dob: "تاريخ الميلاد",
    phone: "رقم الهاتف",
    choose: "اختر الإدارة",
    passwordHint: "٨ أحرف على الأقل.",
    phoneHint: "من ٨ إلى ١٥ رقمًا.",
    wait: "يرجى الانتظار...",
    checkEmail: "أُنشئ حسابك. افتح الرابط المرسل إلى بريدك الإلكتروني، ثم سجّل الدخول.",
    profile: "الملف الشخصي",
    profileText: "بيانات حسابك في هذا الموقع.",
    noProfile: "لم نجد بيانات هذا الحساب. سجّل الخروج ثم الدخول مرة أخرى.",
    logOut: "تسجيل الخروج",
    deleteAccount: "حذف الحساب",
    deleteTitle: "هل تريد حذف حسابك؟",
    deleteText: "سيُحذف حسابك وبيانات ملفك الشخصي نهائيًا، ولا يمكن استرجاعها.",
    deleteConfirm: "نعم، احذف حسابي",
    cancel: "إلغاء",
    deleted: "حُذف حسابك.",
    editProfile: "تعديل البيانات",
    editProfileText: "عدّل بياناتك ثم احفظها.",
    emailFixed: "تسجّل الدخول بهذا البريد، ولا يمكن تغييره من هنا.",
    save: "حفظ التعديلات",
    saved: "حُفظت بياناتك.",
    errors: {
      name: "اكتب اسمك، بما لا يزيد على ١٠٠ حرف.",
      email: "اكتب بريدًا إلكترونيًا صحيحًا.",
      password: "استخدم ٨ أحرف على الأقل.",
      department: "اختر إدارة من القائمة.",
      dob: "اختر تاريخًا صحيحًا في الماضي.",
      phone: "اكتب رقمًا من ٨ إلى ١٥ خانة.",
      wrong: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
      unconfirmed: "أكّد بريدك الإلكتروني أولاً من الرابط المرسل إليك.",
      taken: "يوجد حساب بهذا البريد الإلكتروني. سجّل الدخول بدلاً من ذلك.",
      weak: "كلمة المرور سهلة التخمين. اختر كلمة أقوى.",
      tooMany: "محاولات كثيرة. انتظر قليلاً ثم حاول مرة أخرى.",
      failed: "تعذّر إكمال الطلب. حاول مرة أخرى بعد قليل.",
    },
  },
  departments: {
    legal_affairs: "الشؤون القانونية",
    human_resources: "الموارد البشرية",
    finance: "المالية",
    information_technology: "تقنية المعلومات",
    public_services: "الخدمات العامة",
    administration: "الشؤون الإدارية",
  },
  manage: {
    nav: "إدارة",
    title: "إدارة الوثائق",
    text: "أضف القوانين والتعاميم والقرارات أو عدّلها. المسودات لا يراها إلا الموظفون المحددون.",
    add: "إضافة وثيقة",
    addText: "احفظها كمسودة لتكملها لاحقًا، أو انشرها ليراها الجميع.",
    edit: "تعديل",
    editTitle: "تعديل الوثيقة",
    editText: "عدّل البيانات ثم احفظها.",
    draft: "مسودة",
    drafts: "المسودات",
    published: "الوثائق المنشورة",
    noNumber: "دون رقم",
    basics: "البيانات الأساسية",
    number: "الرقم",
    inArabic: "بالعربية",
    inEnglish: "بالإنجليزية",
    docTitle: "العنوان",
    summary: "الملخص",
    pdf: "رابط ملف PDF (اختياري)",
    pdfHint: "يبدأ بـ https://",
    choose: "اختر من القائمة",
    articles: "نص الوثيقة",
    articlesHint: "أضف كل مادة أو بند على حدة، بالترتيب الذي سيظهر به.",
    articleTitle: "العنوان",
    articleText: "النص",
    addArticle: "إضافة نص آخر",
    remove: "إزالة",
    moveUp: "نقل لأعلى",
    links: "الارتباط بوثائق أخرى (اختياري)",
    linksHint: "إذا كانت هذه الوثيقة تعدّل وثيقة أخرى أو تلغيها، فغيّر حالة تلك الوثيقة من صفحة تعديلها.",
    linkKind: "هذه الوثيقة",
    linkTo: "الوثيقة الأخرى",
    addLink: "إضافة ارتباط",
    draftHint: "تكفي المسودة عنوانًا بالعربية. أما النشر فيتطلب كل الحقول غير الاختيارية باللغتين.",
    publish: "نشر",
    saveDraft: "حفظ كمسودة",
    saveChanges: "حفظ التعديلات",
    unpublish: "إخفاء وحفظ كمسودة",
    delete: "حذف الوثيقة",
    deleteTitle: "هل تريد حذف هذه الوثيقة؟",
    deleteText: "ستُحذف الوثيقة ونصها نهائيًا، ولا يمكن استرجاعها.",
    deleteConfirm: "نعم، احذف الوثيقة",
    donePublished: "نُشرت الوثيقة.",
    doneDraft: "حُفظت المسودة.",
    doneDeleted: "حُذفت الوثيقة.",
    errors: {
      required: "هذا الحقل مطلوب.",
      number: "اكتب رقمًا صحيحًا أكبر من صفر.",
      year: "اكتب سنة ميلادية من ١٩٠٠ إلى ٢٢٠٠.",
      date: "اختر تاريخًا صحيحًا.",
      url: "اكتب رابطًا كاملاً يبدأ بـ https://",
      articles: "أضف مادة أو بندًا واحدًا على الأقل قبل النشر.",
      check: "لم تُحفظ الوثيقة. صحّح الحقول المحددة ثم حاول مرة أخرى.",
      duplicate: "توجد وثيقة من النوع نفسه لهذه الجهة بالرقم والسنة نفسيهما.",
      linked: "لا يمكن حذفها لأن وثائق أخرى مرتبطة بها. أزل تلك الارتباطات أولاً.",
      notAllowed: "لا يملك حسابك صلاحية تعديل الوثائق.",
      missing: "الوثيقة أو إحدى الوثائق المرتبطة بها لم تعد موجودة.",
      failed: "تعذّر إكمال الطلب. حاول مرة أخرى بعد قليل.",
    },
  },
  guideTitle: "دليل قراءة الوثائق",
  guideText: "ما الفرق بين القانون والتعميم والقرار، وماذا تعني حالة كل وثيقة.",
  guideTypes: "أنواع الوثائق",
  guideTypeText: {
    laws: "يضع القواعد العامة والحقوق والالتزامات. هو الأعلى مرتبة، ولا يجوز أن تخالفه القرارات أو التعاميم.",
    circulars: "يشرح للموظفين والجمهور كيفية تطبيق قاعدة قائمة. لا ينشئ عادةً التزامًا جديدًا.",
    decisions: "يحدد التفاصيل اللازمة لتنفيذ القانون، مثل الرسوم والمواعيد والنماذج.",
  },
  guideStatus: "حالة الوثيقة",
  guideFaq: "أسئلة شائعة",
  faq: [
    {
      q: "كيف أبحث برقم الوثيقة؟",
      a: "اكتب الرقم ثم السنة وبينهما شرطة مائلة، مثل 12/2024. يمكنك استخدام الأرقام العربية أو الإنجليزية.",
    },
    {
      q: "وجدت وثيقة ملغاة. ماذا أقرأ بدلاً منها؟",
      a: "افتح الوثيقة، وستجد في أعلاها رابطًا إلى الوثيقة التي ألغتها.",
    },
    {
      q: "هل يمكنني طباعة النص؟",
      a: "نعم. اضغط زر الطباعة في صفحة الوثيقة، وستُطبع دون القوائم والأزرار.",
    },
    {
      q: "هل هذه القوانين حقيقية؟",
      a: "لا. هذا موقع تجريبي وكل محتواه من نسج الخيال.",
    },
  ],
};

const en: Dictionary = {
  siteName: "Legislation Register",
  siteDescription: "A demo site for browsing and searching laws, circulars and decisions.",
  demoNotice: "Demo site. Every law, authority and date here is made up.",
  skip: "Skip to content",
  menu: "Menu",
  mainNav: "Main navigation",
  search: "Search",
  guide: "Guide",
  footerText: "Nothing on this site can be relied on as a legal reference.",
  heroTitle: "Search laws, circulars and decisions",
  heroText: "Read the full text, see if it is still in force, and find what amended or replaced it.",
  searchLabel: "Search by word or number",
  searchPlaceholder: "Example: remote work or 12/2024",
  tryThese: "Try:",
  examples: ["Personal data", "Fees", "Waste"],
  latest: "Latest issued",
  byTopic: "Browse by topic",
  viewAll: "View all",
  allTypes: "All types",
  type: "Type",
  topic: "Topic",
  year: "Year",
  status: "Status",
  all: "All",
  clear: "Clear filters",
  results: "Results",
  noResults: "No matching documents",
  noResultsHint: "Try a shorter word, or clear the filters to see every document.",
  searchTitle: "Search all documents",
  searchText: "Search covers titles, summaries and the text of each article.",
  issuer: "Issued by",
  issued: "Issue date",
  effective: "Effective date",
  details: "Document details",
  contents: "Contents",
  fullText: "Full text",
  related: "Related documents",
  print: "Print",
  openPdf: "PDF file",
  article: "Article",
  clause: "Clause",
  notFoundTitle: "Page not found",
  notFoundText: "The link may be wrong. Search for the document or go back to the home page.",
  backHome: "Back to home",
  errorTitle: "The documents could not be loaded",
  errorText: "Something went wrong while loading this page. Try again in a moment.",
  tryAgain: "Try again",
  repealedNotice: "This document has been repealed and is no longer in force.",
  amendedNotice: "This document has been amended. Read it together with the amendment.",
  types: {
    laws: {
      plural: "Laws",
      single: "Law",
      intro: "General rules that bind everyone, newest first.",
    },
    circulars: {
      plural: "Circulars",
      single: "Circular",
      intro: "Guidance that explains how to apply laws and decisions.",
    },
    decisions: {
      plural: "Decisions",
      single: "Decision",
      intro: "Detailed provisions issued by authorities to carry out the laws.",
    },
  },
  topics: {
    labour: "Labour",
    business: "Business and licensing",
    digital: "Data and digital services",
    environment: "Environment",
    health: "Health",
  },
  issuers: {
    legislative_council: "Demo Legislative Council",
    labour_authority: "Demo Labour Authority",
    licensing_authority: "Demo Licensing Authority",
    digital_authority: "Demo Digital Services Authority",
    environment_authority: "Demo Environment Authority",
    health_authority: "Demo Health Authority",
  },
  statuses: { active: "In force", amended: "Amended", repealed: "Repealed" },
  statusHelp: {
    active: "The text applies as shown.",
    amended: "The text still applies, but a later document changed part of it.",
    repealed: "The text no longer applies. It is kept here for reference only.",
  },
  relations: {
    explains: "Explains",
    implements: "Implements",
    amends: "Amends",
    repeals: "Repeals",
  },
  reverseRelations: {
    explains: "Explained by",
    implements: "Implemented by",
    amends: "Amended by",
    repeals: "Repealed by",
  },
  auth: {
    signIn: "Sign in",
    signUp: "Sign up",
    signInText: "Sign in to browse the laws, circulars and decisions.",
    signUpText: "This is a demo site, so use made-up details, not your real ones.",
    noAccount: "No account yet?",
    haveAccount: "Already have an account?",
    name: "Name",
    email: "Email",
    password: "Password",
    department: "Department",
    dob: "Date of birth",
    phone: "Phone number",
    choose: "Choose a department",
    passwordHint: "At least 8 characters.",
    phoneHint: "8 to 15 digits.",
    wait: "Please wait...",
    checkEmail: "Your account is created. Open the link sent to your email, then sign in.",
    profile: "Profile",
    profileText: "Your account details on this site.",
    noProfile: "We could not find this account's details. Log out, then sign in again.",
    logOut: "Log out",
    deleteAccount: "Delete account",
    deleteTitle: "Delete your account?",
    deleteText: "Your account and profile details will be deleted for good. This cannot be undone.",
    deleteConfirm: "Yes, delete my account",
    cancel: "Cancel",
    deleted: "Your account was deleted.",
    editProfile: "Edit details",
    editProfileText: "Change your details, then save.",
    emailFixed: "You sign in with this email. It can't be changed here.",
    save: "Save changes",
    saved: "Your details are saved.",
    errors: {
      name: "Enter your name, up to 100 characters.",
      email: "Enter a valid email address.",
      password: "Use at least 8 characters.",
      department: "Choose a department from the list.",
      dob: "Choose a valid date in the past.",
      phone: "Enter a number with 8 to 15 digits.",
      wrong: "The email or password is not correct.",
      unconfirmed: "First confirm your email from the link sent to you.",
      taken: "An account with this email already exists. Sign in instead.",
      weak: "This password is too easy to guess. Choose a stronger one.",
      tooMany: "Too many tries. Wait a little, then try again.",
      failed: "That did not work. Try again in a moment.",
    },
  },
  departments: {
    legal_affairs: "Legal Affairs",
    human_resources: "Human Resources",
    finance: "Finance",
    information_technology: "Information Technology",
    public_services: "Public Services",
    administration: "Administration",
  },
  manage: {
    nav: "Manage",
    title: "Manage documents",
    text: "Add or change laws, circulars and decisions. Only chosen staff can see drafts.",
    add: "Add a document",
    addText: "Save it as a draft to finish later, or publish it for everyone to see.",
    edit: "Edit",
    editTitle: "Edit document",
    editText: "Change the details, then save.",
    draft: "Draft",
    drafts: "Drafts",
    published: "Published documents",
    noNumber: "No number",
    basics: "Main details",
    number: "Number",
    inArabic: "in Arabic",
    inEnglish: "in English",
    docTitle: "Title",
    summary: "Summary",
    pdf: "PDF link (optional)",
    pdfHint: "Starts with https://",
    choose: "Choose from the list",
    articles: "Document text",
    articlesHint: "Add each article or clause on its own, in the order it should appear.",
    articleTitle: "Heading",
    articleText: "Text",
    addArticle: "Add more text",
    remove: "Remove",
    moveUp: "Move up",
    links: "Links to other documents (optional)",
    linksHint: "If this document amends or repeals another one, change that document's status on its own edit page.",
    linkKind: "This document",
    linkTo: "The other document",
    addLink: "Add a link",
    draftHint: "A draft only needs an Arabic title. Publishing needs every field that isn't optional, in both languages.",
    publish: "Publish",
    saveDraft: "Save as draft",
    saveChanges: "Save changes",
    unpublish: "Hide and save as draft",
    delete: "Delete document",
    deleteTitle: "Delete this document?",
    deleteText: "The document and its text will be deleted for good. This cannot be undone.",
    deleteConfirm: "Yes, delete the document",
    donePublished: "The document is published.",
    doneDraft: "The draft is saved.",
    doneDeleted: "The document was deleted.",
    errors: {
      required: "This field is required.",
      number: "Enter a whole number above zero.",
      year: "Enter a year from 1900 to 2200.",
      date: "Choose a valid date.",
      url: "Enter a full link that starts with https://",
      articles: "Add at least one article or clause before publishing.",
      check: "The document was not saved. Correct the marked fields, then try again.",
      duplicate: "This authority already has a document of this type with the same number and year.",
      linked: "It can't be deleted because other documents link to it. Remove those links first.",
      notAllowed: "Your account isn't allowed to change documents.",
      missing: "The document, or one it links to, no longer exists.",
      failed: "That did not work. Try again in a moment.",
    },
  },
  guideTitle: "How to read the documents",
  guideText: "How a law, a circular and a decision differ, and what each status means.",
  guideTypes: "Types of document",
  guideTypeText: {
    laws: "Sets general rules, rights and duties. It ranks highest, and decisions and circulars may not contradict it.",
    circulars: "Tells staff and the public how to apply an existing rule. It does not usually create a new duty.",
    decisions: "Sets the details needed to carry out a law, such as fees, deadlines and forms.",
  },
  guideStatus: "Document status",
  guideFaq: "Common questions",
  faq: [
    {
      q: "How do I search by document number?",
      a: "Type the number, a slash, then the year, like 12/2024. Arabic and English digits both work.",
    },
    {
      q: "I found a repealed document. What should I read instead?",
      a: "Open it. A link at the top leads to the document that repealed it.",
    },
    {
      q: "Can I print the text?",
      a: "Yes. Use the Print button on the document page. Menus and buttons are left out.",
    },
    {
      q: "Are these real laws?",
      a: "No. This is a demo site and all of its content is made up.",
    },
  ],
};

const dictionaries: Record<Lang, Dictionary> = { ar, en };

export const getDictionary = (lang: Lang) => dictionaries[lang];
