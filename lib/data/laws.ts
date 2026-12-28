import type { LegalDoc } from "../types";

// Made-up content only.
export const laws: LegalDoc[] = [
  {
    type: "laws",
    number: 3,
    year: 2026,
    topic: "digital",
    status: "active",
    title: {
      ar: "تعديل بعض أحكام قانون حماية البيانات الشخصية",
      en: "Amending the Personal Data Protection Law",
    },
    summary: {
      ar: "يقصّر مهلة الإبلاغ عن تسرب البيانات ويضيف حق نقل البيانات.",
      en: "Shortens the deadline for reporting data leaks and adds a right to move data.",
    },
    issuer: { ar: "مجلس التشريع التجريبي", en: "Demo Legislative Council" },
    issued: "2026-02-15",
    effective: "2026-05-01",
    relations: [{ kind: "amends", to: "laws/12-2024" }],
    articles: [
      {
        title: { ar: "مهلة الإبلاغ", en: "Reporting deadline" },
        body: {
          ar: "تُستبدل بعبارة «سبعة أيام» الواردة في المادة ٤ من القانون رقم ١٢ لسنة ٢٠٢٤ عبارة «ثلاثة أيام».",
          en: "In Article 4 of Law No. 12 of 2024, the words “seven days” are replaced with “three days”.",
        },
      },
      {
        title: { ar: "نقل البيانات", en: "Moving data" },
        body: {
          ar: "يحق لصاحب البيانات أن يطلب نسخة من بياناته بصيغة إلكترونية شائعة، وأن يطلب إرسالها إلى جهة أخرى يختارها.",
          en: "A person may ask for a copy of their data in a common electronic format, and may ask for it to be sent to another entity of their choice.",
        },
      },
      {
        title: { ar: "السريان", en: "Entry into force" },
        body: {
          ar: "يُعمل بهذا القانون اعتبارًا من ١ مايو ٢٠٢٦.",
          en: "This law applies from 1 May 2026.",
        },
      },
    ],
  },
  {
    type: "laws",
    number: 9,
    year: 2025,
    topic: "environment",
    status: "active",
    title: { ar: "الحد من النفايات وإعادة التدوير", en: "Waste Reduction and Recycling" },
    summary: {
      ar: "يلزم المنشآت بفرز النفايات من المصدر ويحل محل قانون إدارة النفايات السابق.",
      en: "Requires establishments to sort waste at source and replaces the earlier waste law.",
    },
    issuer: { ar: "مجلس التشريع التجريبي", en: "Demo Legislative Council" },
    issued: "2025-03-10",
    effective: "2025-09-01",
    relations: [{ kind: "repeals", to: "laws/5-2019" }],
    articles: [
      {
        title: { ar: "التعريفات", en: "Definitions" },
        body: {
          ar: "المنشأة: كل مكان عمل يزيد عدد العاملين فيه على عشرة. الفرز من المصدر: فصل النفايات بحسب نوعها في مكان إنتاجها.",
          en: "Establishment: any workplace with more than ten workers. Sorting at source: separating waste by type where it is produced.",
        },
      },
      {
        title: { ar: "واجب الفرز", en: "Duty to sort" },
        body: {
          ar: "تلتزم كل منشأة بفصل الورق والبلاستيك والمعادن والنفايات العضوية في حاويات مستقلة تحمل بيانات واضحة.",
          en: "Every establishment must separate paper, plastic, metal and organic waste into clearly labelled containers.",
        },
      },
      {
        title: { ar: "السجل السنوي", en: "Annual record" },
        body: {
          ar: "تحتفظ المنشأة بسجل سنوي لكميات النفايات وما أُعيد تدويره منها، وتقدمه إلى الهيئة عند الطلب.",
          en: "The establishment keeps an annual record of its waste and how much was recycled, and gives it to the authority on request.",
        },
      },
      {
        title: { ar: "الإلغاء", en: "Repeal" },
        body: {
          ar: "يُلغى القانون رقم ٥ لسنة ٢٠١٩ بشأن إدارة النفايات.",
          en: "Law No. 5 of 2019 on waste management is repealed.",
        },
      },
    ],
  },
  {
    type: "laws",
    number: 12,
    year: 2024,
    topic: "digital",
    status: "amended",
    title: { ar: "حماية البيانات الشخصية", en: "Personal Data Protection" },
    summary: {
      ar: "ينظم جمع البيانات الشخصية وحفظها، ويمنح الأفراد حق الاطلاع عليها وتصحيحها.",
      en: "Regulates how personal data is collected and kept, and lets people see and correct it.",
    },
    issuer: { ar: "مجلس التشريع التجريبي", en: "Demo Legislative Council" },
    issued: "2024-04-21",
    effective: "2024-10-01",
    articles: [
      {
        title: { ar: "نطاق التطبيق", en: "Scope" },
        body: {
          ar: "يسري هذا القانون على كل جهة تجمع بيانات شخصية أو تحفظها أو تستخدمها، سواء كانت الوسيلة ورقية أو إلكترونية.",
          en: "This law applies to any entity that collects, keeps or uses personal data, on paper or electronically.",
        },
      },
      {
        title: { ar: "الموافقة", en: "Consent" },
        body: {
          ar: "لا يجوز جمع البيانات الشخصية إلا بموافقة واضحة من صاحبها ولغرض محدد يُعلن له مسبقًا. وله سحب موافقته في أي وقت.",
          en: "Personal data may be collected only with the person’s clear consent, for a specific purpose stated in advance. Consent may be withdrawn at any time.",
        },
      },
      {
        title: { ar: "حقوق صاحب البيانات", en: "Rights of the person" },
        body: {
          ar: "لكل شخص أن يطلع على بياناته، وأن يطلب تصحيحها أو حذفها. وترد الجهة على الطلب خلال ثلاثين يومًا.",
          en: "Everyone may see their data and ask for it to be corrected or deleted. The entity must answer within thirty days.",
        },
      },
      {
        title: { ar: "الإبلاغ عن التسرب", en: "Reporting a leak" },
        body: {
          ar: "إذا تسربت بيانات شخصية وجب على الجهة إبلاغ هيئة الخدمات الرقمية التجريبية وأصحاب البيانات خلال سبعة أيام من علمها بذلك.",
          en: "If personal data leaks, the entity must tell the Demo Digital Services Authority and the people affected within seven days of learning of it.",
        },
      },
    ],
  },
  {
    type: "laws",
    number: 7,
    year: 2023,
    topic: "labour",
    status: "active",
    title: { ar: "تنظيم العمل عن بُعد", en: "Regulation of Remote Work" },
    summary: {
      ar: "يحدد حقوق العاملين عن بُعد وساعات عملهم ومسؤولية توفير الأجهزة.",
      en: "Sets the rights and hours of remote workers and who must provide equipment.",
    },
    issuer: { ar: "مجلس التشريع التجريبي", en: "Demo Legislative Council" },
    issued: "2023-05-14",
    effective: "2023-08-01",
    articles: [
      {
        title: { ar: "الاتفاق المكتوب", en: "Written agreement" },
        body: {
          ar: "يكون العمل عن بُعد باتفاق مكتوب بين صاحب العمل والعامل، يبيّن أيام العمل ومكانه ووسيلة التواصل.",
          en: "Remote work is based on a written agreement between employer and worker that states the days, the place and how they will communicate.",
        },
      },
      {
        title: { ar: "المساواة", en: "Equal treatment" },
        body: {
          ar: "يتمتع العامل عن بُعد بالأجر والإجازات وفرص الترقية نفسها المقررة لمن يؤدي العمل ذاته في مقر المنشأة.",
          en: "A remote worker has the same pay, leave and promotion opportunities as someone doing the same job on site.",
        },
      },
      {
        title: { ar: "الأجهزة", en: "Equipment" },
        body: {
          ar: "يوفر صاحب العمل الأجهزة اللازمة ويتحمل تكلفة صيانتها، ما لم يتفق الطرفان كتابةً على غير ذلك.",
          en: "The employer provides the necessary equipment and pays for its upkeep, unless both sides agree otherwise in writing.",
        },
      },
      {
        title: { ar: "وقت الراحة", en: "Time off" },
        body: {
          ar: "لا يُلزم العامل بالرد على الرسائل والمكالمات خارج ساعات العمل المتفق عليها.",
          en: "A worker is not required to answer messages or calls outside the agreed working hours.",
        },
      },
    ],
  },
  {
    type: "laws",
    number: 21,
    year: 2022,
    topic: "business",
    status: "active",
    title: { ar: "تراخيص المشروعات الصغيرة", en: "Small Business Licensing" },
    summary: {
      ar: "يوحّد خطوات ترخيص المشروعات الصغيرة ويحدد مدة أقصاها عشرة أيام للرد.",
      en: "Unifies the steps for licensing small businesses and sets a ten-day limit for a reply.",
    },
    issuer: { ar: "مجلس التشريع التجريبي", en: "Demo Legislative Council" },
    issued: "2022-01-30",
    effective: "2022-04-01",
    articles: [
      {
        title: { ar: "المشروع الصغير", en: "Small business" },
        body: {
          ar: "يُقصد بالمشروع الصغير كل نشاط تجاري لا يزيد عدد العاملين فيه على خمسة وعشرين عاملاً.",
          en: "A small business is any commercial activity with no more than twenty-five workers.",
        },
      },
      {
        title: { ar: "الطلب الموحد", en: "Single application" },
        body: {
          ar: "يُقدَّم طلب واحد إلى هيئة التراخيص التجريبية، وتتولى الهيئة التنسيق مع الجهات الأخرى.",
          en: "One application is made to the Demo Licensing Authority, which coordinates with the other entities.",
        },
      },
      {
        title: { ar: "مدة الرد", en: "Time to reply" },
        body: {
          ar: "ترد الهيئة خلال عشرة أيام عمل من اكتمال الطلب. ويجب أن يكون الرفض مكتوبًا ومسببًا.",
          en: "The authority replies within ten working days of a complete application. A refusal must be in writing and give reasons.",
        },
      },
    ],
  },
  {
    type: "laws",
    number: 5,
    year: 2019,
    topic: "environment",
    status: "repealed",
    title: { ar: "إدارة النفايات", en: "Waste Management" },
    summary: {
      ar: "نظّم جمع النفايات ونقلها قبل صدور قانون الحد من النفايات وإعادة التدوير.",
      en: "Governed waste collection and transport before the recycling law was issued.",
    },
    issuer: { ar: "مجلس التشريع التجريبي", en: "Demo Legislative Council" },
    issued: "2019-06-16",
    effective: "2019-09-01",
    articles: [
      {
        title: { ar: "الجمع", en: "Collection" },
        body: {
          ar: "تُجمع النفايات من المباني يوميًا في الأوقات التي تحددها هيئة البيئة التجريبية.",
          en: "Waste is collected from buildings daily at times set by the Demo Environment Authority.",
        },
      },
      {
        title: { ar: "النقل", en: "Transport" },
        body: {
          ar: "تُنقل النفايات في مركبات مغلقة إلى المواقع المخصصة لها، ويُحظر تركها في أي مكان آخر.",
          en: "Waste is moved in closed vehicles to the assigned sites. Leaving it anywhere else is prohibited.",
        },
      },
    ],
  },
];
