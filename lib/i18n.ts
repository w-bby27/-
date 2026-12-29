import type { DocType, Issuer, Lang, RelationKind, Status, Topic } from "./types";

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
