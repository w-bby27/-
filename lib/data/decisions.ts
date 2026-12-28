import type { LegalDoc } from "../types";

// Made-up content only.
export const decisions: LegalDoc[] = [
  {
    type: "decisions",
    number: 27,
    year: 2025,
    topic: "environment",
    status: "active",
    title: { ar: "نسب إعادة التدوير المستهدفة", en: "Recycling Targets" },
    summary: {
      ar: "يحدد النسبة الدنيا لإعادة التدوير في المنشآت لكل سنة حتى ٢٠٢٨.",
      en: "Sets the minimum share of waste establishments must recycle each year to 2028.",
    },
    issuer: { ar: "هيئة البيئة التجريبية", en: "Demo Environment Authority" },
    issued: "2025-07-06",
    effective: "2025-09-01",
    relations: [{ kind: "implements", to: "laws/9-2025" }],
    articles: [
      {
        title: { ar: "النسب", en: "Targets" },
        body: {
          ar: "لا تقل نسبة ما تعيد المنشأة تدويره عن ٢٠٪ في ٢٠٢٦، و٣٠٪ في ٢٠٢٧، و٤٠٪ في ٢٠٢٨.",
          en: "An establishment must recycle at least 20% of its waste in 2026, 30% in 2027 and 40% in 2028.",
        },
      },
      {
        title: { ar: "القياس", en: "Measurement" },
        body: {
          ar: "تُحسب النسبة بالوزن استنادًا إلى السجل السنوي للمنشأة.",
          en: "The share is calculated by weight, using the establishment’s annual record.",
        },
      },
      {
        title: { ar: "خطة التصحيح", en: "Correction plan" },
        body: {
          ar: "إذا لم تبلغ المنشأة النسبة المطلوبة قدمت خطة تصحيح خلال ستين يومًا من نهاية السنة.",
          en: "An establishment that misses the target submits a correction plan within sixty days of the end of the year.",
        },
      },
    ],
  },
  {
    type: "decisions",
    number: 18,
    year: 2025,
    topic: "business",
    status: "active",
    title: {
      ar: "تعديل رسوم تراخيص المشروعات الصغيرة",
      en: "Amending Small Business Licence Fees",
    },
    summary: {
      ar: "يخفض رسم التجديد ويعفي المشروعات الجديدة من رسم السنة الأولى.",
      en: "Lowers the renewal fee and waives the first-year fee for new businesses.",
    },
    issuer: { ar: "هيئة التراخيص التجريبية", en: "Demo Licensing Authority" },
    issued: "2025-02-02",
    effective: "2025-03-01",
    relations: [{ kind: "amends", to: "decisions/45-2022" }],
    articles: [
      {
        title: { ar: "رسم التجديد", en: "Renewal fee" },
        body: {
          ar: "يُخفض رسم التجديد السنوي الوارد في القرار رقم ٤٥ لسنة ٢٠٢٢ من ٣٠ وحدة نقدية إلى ٢٠ وحدة نقدية.",
          en: "The annual renewal fee in Decision No. 45 of 2022 is lowered from 30 to 20 currency units.",
        },
      },
      {
        title: { ar: "الإعفاء", en: "Waiver" },
        body: {
          ar: "يُعفى المشروع الجديد من رسم الترخيص في سنته الأولى.",
          en: "A new business does not pay the licence fee in its first year.",
        },
      },
    ],
  },
  {
    type: "decisions",
    number: 52,
    year: 2024,
    topic: "health",
    status: "active",
    title: { ar: "اشتراطات العيادات المدرسية", en: "Requirements for School Clinics" },
    summary: {
      ar: "يحدد المساحة والتجهيزات والكادر المطلوب لكل عيادة مدرسية.",
      en: "Sets the space, equipment and staff every school clinic needs.",
    },
    issuer: { ar: "هيئة الصحة التجريبية", en: "Demo Health Authority" },
    issued: "2024-06-23",
    effective: "2024-09-01",
    articles: [
      {
        title: { ar: "المكان", en: "Space" },
        body: {
          ar: "تكون العيادة في الطابق الأرضي، بمساحة لا تقل عن عشرين مترًا مربعًا، ويسهل وصول الكراسي المتحركة إليها.",
          en: "The clinic is on the ground floor, at least twenty square metres in size and accessible by wheelchair.",
        },
      },
      {
        title: { ar: "الكادر", en: "Staff" },
        body: {
          ar: "يعمل في العيادة ممرض مرخص واحد على الأقل لكل خمسمئة طالب.",
          en: "The clinic has at least one licensed nurse for every five hundred students.",
        },
      },
      {
        title: { ar: "التجهيزات", en: "Equipment" },
        body: {
          ar: "تُراجع حقيبة الإسعافات وتواريخ صلاحية الأدوية في بداية كل شهر، ويُسجل ذلك.",
          en: "First-aid supplies and medicine expiry dates are checked at the start of every month, and the check is recorded.",
        },
      },
    ],
  },
  {
    type: "decisions",
    number: 30,
    year: 2024,
    topic: "digital",
    status: "active",
    title: {
      ar: "اللائحة التنفيذية لقانون حماية البيانات الشخصية",
      en: "Implementing Rules for the Personal Data Protection Law",
    },
    summary: {
      ar: "يبيّن نموذج الموافقة ومدد حفظ البيانات وطريقة تقديم الطلبات.",
      en: "Sets out the consent form, how long data is kept and how to make a request.",
    },
    issuer: { ar: "هيئة الخدمات الرقمية التجريبية", en: "Demo Digital Services Authority" },
    issued: "2024-06-09",
    effective: "2024-10-01",
    relations: [{ kind: "implements", to: "laws/12-2024" }],
    articles: [
      {
        title: { ar: "نموذج الموافقة", en: "Consent form" },
        body: {
          ar: "يُكتب نموذج الموافقة بلغة بسيطة، ويذكر الغرض من جمع البيانات ومدة حفظها وطريقة سحب الموافقة.",
          en: "The consent form is written in plain language and states why data is collected, how long it is kept and how to withdraw consent.",
        },
      },
      {
        title: { ar: "مدة الحفظ", en: "Retention" },
        body: {
          ar: "تُحذف البيانات خلال سنتين من انتهاء الغرض منها، ما لم يوجب قانون آخر حفظها مدة أطول.",
          en: "Data is deleted within two years of its purpose ending, unless another law requires it to be kept longer.",
        },
      },
      {
        title: { ar: "تقديم الطلبات", en: "Making a request" },
        body: {
          ar: "يُقدَّم طلب الاطلاع أو التصحيح مجانًا، إلكترونيًا أو في مقر الجهة.",
          en: "A request to see or correct data is free and can be made online or at the entity’s office.",
        },
      },
    ],
  },
  {
    type: "decisions",
    number: 14,
    year: 2023,
    topic: "labour",
    status: "active",
    title: { ar: "نموذج اتفاق العمل عن بُعد", en: "Remote Work Agreement Form" },
    summary: {
      ar: "يعتمد نموذجًا موحدًا لاتفاق العمل عن بُعد والبيانات الواجب ذكرها فيه.",
      en: "Approves a standard remote work agreement and what it must contain.",
    },
    issuer: { ar: "هيئة العمل التجريبية", en: "Demo Labour Authority" },
    issued: "2023-06-25",
    effective: "2023-08-01",
    relations: [{ kind: "implements", to: "laws/7-2023" }],
    articles: [
      {
        title: { ar: "محتوى الاتفاق", en: "Content" },
        body: {
          ar: "يتضمن الاتفاق أيام العمل وساعاته، ومكان العمل، والأجهزة المسلّمة، وطريقة إنهاء الاتفاق.",
          en: "The agreement covers working days and hours, the place of work, the equipment supplied and how it can be ended.",
        },
      },
      {
        title: { ar: "العودة إلى المقر", en: "Return to the office" },
        body: {
          ar: "يجوز لأي من الطرفين طلب العودة إلى العمل في المقر بإشعار مكتوب قبل ثلاثين يومًا.",
          en: "Either side may ask for a return to on-site work with thirty days’ written notice.",
        },
      },
    ],
  },
  {
    type: "decisions",
    number: 45,
    year: 2022,
    topic: "business",
    status: "amended",
    title: { ar: "رسوم تراخيص المشروعات الصغيرة", en: "Small Business Licence Fees" },
    summary: {
      ar: "يحدد رسوم إصدار التراخيص وتجديدها وبدل الفاقد.",
      en: "Sets the fees for issuing, renewing and replacing licences.",
    },
    issuer: { ar: "هيئة التراخيص التجريبية", en: "Demo Licensing Authority" },
    issued: "2022-03-13",
    effective: "2022-04-01",
    relations: [{ kind: "implements", to: "laws/21-2022" }],
    articles: [
      {
        title: { ar: "رسم الإصدار", en: "Issue fee" },
        body: {
          ar: "رسم إصدار الترخيص ٥٠ وحدة نقدية، ويُدفع مرة واحدة.",
          en: "The fee for issuing a licence is 50 currency units, paid once.",
        },
      },
      {
        title: { ar: "رسم التجديد", en: "Renewal fee" },
        body: {
          ar: "رسم التجديد السنوي ٣٠ وحدة نقدية.",
          en: "The annual renewal fee is 30 currency units.",
        },
      },
      {
        title: { ar: "بدل الفاقد", en: "Replacement" },
        body: {
          ar: "رسم إصدار نسخة بديلة عن الترخيص المفقود ٥ وحدات نقدية.",
          en: "The fee for replacing a lost licence is 5 currency units.",
        },
      },
    ],
  },
];
