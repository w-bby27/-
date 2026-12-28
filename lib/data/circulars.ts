import type { LegalDoc } from "../types";

// Made-up content only.
export const circulars: LegalDoc[] = [
  {
    type: "circulars",
    number: 1,
    year: 2026,
    topic: "business",
    status: "active",
    title: {
      ar: "تقديم طلبات التراخيص إلكترونيًا فقط",
      en: "Licence Applications Accepted Online Only",
    },
    summary: {
      ar: "يوقف استقبال الطلبات الورقية ويوضح المساعدة المتاحة لمن يحتاج إليها.",
      en: "Ends paper applications and explains the help available to those who need it.",
    },
    issuer: { ar: "هيئة التراخيص التجريبية", en: "Demo Licensing Authority" },
    issued: "2026-01-11",
    effective: "2026-02-01",
    relations: [
      { kind: "explains", to: "laws/21-2022" },
      { kind: "repeals", to: "circulars/6-2022" },
    ],
    articles: [
      {
        title: { ar: "وقف الطلبات الورقية", en: "End of paper applications" },
        body: {
          ar: "لا تُقبل الطلبات الورقية اعتبارًا من ١ فبراير ٢٠٢٦. وتُستكمل الطلبات المقدمة قبل هذا التاريخ بالطريقة المعتادة.",
          en: "Paper applications are not accepted from 1 February 2026. Applications made before then are processed as usual.",
        },
      },
      {
        title: { ar: "المساعدة", en: "Assistance" },
        body: {
          ar: "يساعد موظفو الاستقبال من يتعذر عليه استخدام الخدمة الإلكترونية على تقديم طلبه في المقر.",
          en: "Reception staff help anyone who cannot use the online service to apply at the office.",
        },
      },
    ],
  },
  {
    type: "circulars",
    number: 8,
    year: 2025,
    topic: "labour",
    status: "active",
    title: {
      ar: "ساعات العمل في الأماكن المكشوفة صيفًا",
      en: "Summer Hours for Outdoor Work",
    },
    summary: {
      ar: "يوقف العمل في الأماكن المكشوفة وقت الظهيرة خلال أشهر الصيف.",
      en: "Stops outdoor work around midday during the summer months.",
    },
    issuer: { ar: "هيئة العمل التجريبية", en: "Demo Labour Authority" },
    issued: "2025-05-18",
    effective: "2025-06-01",
    articles: [
      {
        title: { ar: "فترة التوقف", en: "Break period" },
        body: {
          ar: "يتوقف العمل في الأماكن المكشوفة من الساعة ١١ صباحًا إلى ٤ عصرًا، من بداية يونيو إلى نهاية أغسطس.",
          en: "Outdoor work stops from 11 am to 4 pm, from the start of June to the end of August.",
        },
      },
      {
        title: { ar: "أماكن الراحة", en: "Rest areas" },
        body: {
          ar: "يوفر صاحب العمل مكانًا مظللاً ومبردًا ومياه شرب كافية قريبة من موقع العمل.",
          en: "The employer provides a shaded, cooled area and enough drinking water close to the work site.",
        },
      },
      {
        title: { ar: "الأعمال العاجلة", en: "Urgent work" },
        body: {
          ar: "يُستثنى إصلاح الأعطال التي تهدد السلامة العامة، على أن يتناوب العاملون كل ثلاثين دقيقة.",
          en: "Repairs of faults that threaten public safety are exempt, provided workers rotate every thirty minutes.",
        },
      },
    ],
  },
  {
    type: "circulars",
    number: 2,
    year: 2025,
    topic: "environment",
    status: "active",
    title: { ar: "حاويات الفرز في مباني المكاتب", en: "Sorting Bins in Office Buildings" },
    summary: {
      ar: "يوضح ألوان الحاويات وأماكن وضعها قبل بدء العمل بقانون إعادة التدوير.",
      en: "Explains bin colours and where to place them before the recycling law takes effect.",
    },
    issuer: { ar: "هيئة البيئة التجريبية", en: "Demo Environment Authority" },
    issued: "2025-04-27",
    effective: "2025-09-01",
    relations: [{ kind: "explains", to: "laws/9-2025" }],
    articles: [
      {
        title: { ar: "الألوان", en: "Colours" },
        body: {
          ar: "الأزرق للورق، والأصفر للبلاستيك، والرمادي للمعادن، والبني للنفايات العضوية. ويُكتب نوع النفايات على كل حاوية.",
          en: "Blue for paper, yellow for plastic, grey for metal and brown for organic waste. The type of waste is written on every bin.",
        },
      },
      {
        title: { ar: "الأماكن", en: "Placement" },
        body: {
          ar: "توضع مجموعة حاويات في كل طابق، بحيث لا تبعد عن أي مكتب أكثر من ثلاثين مترًا.",
          en: "Each floor has one set of bins, no more than thirty metres from any desk.",
        },
      },
    ],
  },
  {
    type: "circulars",
    number: 15,
    year: 2024,
    topic: "health",
    status: "active",
    title: { ar: "مواعيد عمل العيادات المدرسية", en: "School Clinic Opening Hours" },
    summary: {
      ar: "يطلب بقاء العيادة مفتوحة طوال اليوم الدراسي وإعلان مواعيدها لأولياء الأمور.",
      en: "Asks clinics to stay open all school day and to tell parents their hours.",
    },
    issuer: { ar: "هيئة الصحة التجريبية", en: "Demo Health Authority" },
    issued: "2024-09-08",
    effective: "2024-09-15",
    relations: [{ kind: "explains", to: "decisions/52-2024" }],
    articles: [
      {
        title: { ar: "المواعيد", en: "Hours" },
        body: {
          ar: "تفتح العيادة قبل بداية اليوم الدراسي بنصف ساعة، وتغلق بعد انصراف آخر طالب.",
          en: "The clinic opens half an hour before the school day starts and closes after the last student leaves.",
        },
      },
      {
        title: { ar: "الإعلان", en: "Notice" },
        body: {
          ar: "تنشر المدرسة مواعيد العيادة ورقم التواصل معها في مكان ظاهر وعلى موقعها الإلكتروني.",
          en: "The school posts the clinic’s hours and contact number in a visible place and on its website.",
        },
      },
    ],
  },
  {
    type: "circulars",
    number: 4,
    year: 2024,
    topic: "digital",
    status: "active",
    title: { ar: "تعيين مسؤول البيانات في كل جهة", en: "Naming a Data Contact in Each Entity" },
    summary: {
      ar: "يطلب من الجهات تسمية موظف يتلقى طلبات الاطلاع على البيانات وتصحيحها.",
      en: "Asks entities to name an employee who handles requests to see or correct data.",
    },
    issuer: { ar: "هيئة الخدمات الرقمية التجريبية", en: "Demo Digital Services Authority" },
    issued: "2024-07-07",
    effective: "2024-10-01",
    relations: [{ kind: "explains", to: "laws/12-2024" }],
    articles: [
      {
        title: { ar: "التسمية", en: "Naming" },
        body: {
          ar: "تسمّي كل جهة مسؤولاً للبيانات وبديلاً عنه، وتنشر وسيلة التواصل معهما دون نشر بياناتهما الشخصية.",
          en: "Each entity names a data contact and a deputy, and publishes how to reach them without publishing their personal details.",
        },
      },
      {
        title: { ar: "المهام", en: "Tasks" },
        body: {
          ar: "يتلقى مسؤول البيانات الطلبات ويسجلها ويتابع الرد عليها ضمن المدة القانونية.",
          en: "The data contact receives requests, records them and makes sure they are answered within the legal time limit.",
        },
      },
    ],
  },
  {
    type: "circulars",
    number: 11,
    year: 2023,
    topic: "labour",
    status: "active",
    title: { ar: "تسجيل ساعات العمل عن بُعد", en: "Recording Remote Working Hours" },
    summary: {
      ar: "يوضح الطرق المقبولة لتسجيل الساعات وما لا يجوز استخدامه للمراقبة.",
      en: "Explains accepted ways to record hours and which monitoring is not allowed.",
    },
    issuer: { ar: "هيئة العمل التجريبية", en: "Demo Labour Authority" },
    issued: "2023-09-03",
    effective: "2023-09-10",
    relations: [{ kind: "explains", to: "laws/7-2023" }],
    articles: [
      {
        title: { ar: "طرق التسجيل", en: "Ways to record" },
        body: {
          ar: "يجوز تسجيل الساعات بكشف أسبوعي يقره العامل ومديره، أو بنظام إلكتروني يسجل البداية والنهاية فقط.",
          en: "Hours may be recorded on a weekly sheet approved by the worker and their manager, or by a system that logs start and finish only.",
        },
      },
      {
        title: { ar: "حدود المراقبة", en: "Limits on monitoring" },
        body: {
          ar: "لا يجوز تشغيل كاميرا العامل أو تصوير شاشته لغرض إثبات الحضور.",
          en: "A worker’s camera may not be switched on, nor their screen captured, to prove attendance.",
        },
      },
    ],
  },
  {
    type: "circulars",
    number: 6,
    year: 2022,
    topic: "business",
    status: "repealed",
    title: { ar: "استقبال طلبات التراخيص الورقية", en: "Receiving Paper Licence Applications" },
    summary: {
      ar: "نظّم مواعيد تسليم الطلبات الورقية قبل التحول إلى التقديم الإلكتروني.",
      en: "Set the hours for paper applications before the move to online applications.",
    },
    issuer: { ar: "هيئة التراخيص التجريبية", en: "Demo Licensing Authority" },
    issued: "2022-03-20",
    effective: "2022-04-01",
    relations: [{ kind: "explains", to: "laws/21-2022" }],
    articles: [
      {
        title: { ar: "المواعيد", en: "Hours" },
        body: {
          ar: "تُستقبل الطلبات الورقية من الساعة ٨ صباحًا إلى ١ ظهرًا في أيام العمل.",
          en: "Paper applications are received from 8 am to 1 pm on working days.",
        },
      },
      {
        title: { ar: "الإيصال", en: "Receipt" },
        body: {
          ar: "يحصل مقدم الطلب على إيصال يحمل رقم الطلب وتاريخ استلامه.",
          en: "The applicant is given a receipt with the application number and the date received.",
        },
      },
    ],
  },
];
