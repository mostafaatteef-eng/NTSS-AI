/* Professional visual explanations for EBDA lessons, keyed by the English lesson
 * title used in data.js. Everything here is data: the NTSS renderer draws it as
 * HTML and inline SVG, so text stays sharp at any size and nothing depends on
 * generated images.
 *
 * concept.kind: "flow" (ordered stages), "compare" (side-by-side options),
 *               "layers" (stacked levels from bottom to top).
 * example:      a table of the real numbers from the worked example plus a matching
 *               chart (bar or line) and one short note naming what to look at.
 * Every label carries both languages; the Arabic version is shown with dir="rtl".
 */
const EXPLANATION_VISUALS = {
  "Computer systems": {
    concept: {
      kind: "flow",
      items: [
        { en: "Input", ar: "إدخال", sub: { en: "Keyboard", ar: "لوحة المفاتيح" } },
        { en: "Processing", ar: "معالجة", sub: { en: "CPU + RAM", ar: "المعالج والذاكرة" } },
        { en: "Storage", ar: "تخزين", sub: { en: "SSD", ar: "قرص التخزين" } },
        { en: "Output", ar: "إخراج", sub: { en: "Screen", ar: "الشاشة" } }
      ],
      caption: {
        en: "Every task runs through the same four stages, in this order.",
        ar: "كل مهمة بتمر بنفس الأربع مراحل، بنفس الترتيب."
      }
    },
    example: {
      table: {
        headers: { en: ["Step", "Value"], ar: ["الخطوة", "القيمة"] },
        rows: [
          [{ en: "Typed in", ar: "المدخل" }, { en: "10, 20, 30", ar: "١٠، ٢٠، ٣٠" }],
          [{ en: "CPU adds", ar: "المعالج يجمع" }, { en: "60", ar: "٦٠" }],
          [{ en: "Divide by 3", ar: "القسمة على ٣" }, { en: "20", ar: "٢٠" }],
          [{ en: "On screen", ar: "على الشاشة" }, { en: "20", ar: "٢٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "10", ar: "١٠" }, { en: "20", ar: "٢٠" }, { en: "30", ar: "٣٠" }],
        values: [10, 20, 30],
        highlight: { value: 20, label: { en: "Average = 20", ar: "المتوسط = ٢٠" } },
        axisLabel: { en: "The three numbers you typed", ar: "الأرقام الثلاثة اللي كتبتها" }
      },
      note: {
        en: "The average is the dashed line. It sits between the smallest and the largest number because it shares the total equally.",
        ar: "المتوسط هو الخط المتقطع. بيقع بين أصغر وأكبر رقم لأنه بيوزّع المجموع بالتساوي."
      }
    }
  },
  "Excel visualization": {
    concept: {
      kind: "compare",
      items: [
        { en: "Columns", ar: "أعمدة", sub: { en: "compare amounts", ar: "لمقارنة الكميات" } },
        { en: "Line", ar: "خط", sub: { en: "change over time", ar: "التغير عبر الزمن" } },
        { en: "Pie", ar: "دائري", sub: { en: "parts of a whole", ar: "أجزاء من كل" } }
      ],
      caption: {
        en: "The question picks the chart: comparing amounts, following change over time, or showing parts of a whole.",
        ar: "السؤال هو اللي بيحدد الرسم: مقارنة كميات، متابعة تغير عبر الزمن، ولا أجزاء من كل."
      }
    },
    example: {
      table: {
        headers: { en: ["Student", "Mark"], ar: ["الطالب", "الدرجة"] },
        rows: [
          [{ en: "Ali", ar: "علي" }, { en: "85", ar: "٨٥" }],
          [{ en: "Mona", ar: "منى" }, { en: "62", ar: "٦٢" }],
          [{ en: "Omar", ar: "عمر" }, { en: "91", ar: "٩١" }],
          [{ en: "Sara", ar: "سارة" }, { en: "48", ar: "٤٨" }],
          [{ en: "Nour", ar: "نور" }, { en: "74", ar: "٧٤" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "Ali", ar: "علي" }, { en: "Mona", ar: "منى" }, { en: "Omar", ar: "عمر" }, { en: "Sara", ar: "سارة" }, { en: "Nour", ar: "نور" }],
        values: [85, 62, 91, 48, 74],
        max: 100,
        highlight: { value: 70, label: { en: "Pass mark 70", ar: "حد النجاح ٧٠" } },
        axisLabel: { en: "Marks out of 100", ar: "الدرجات من ١٠٠" }
      },
      note: {
        en: "Three bars clear the pass line and two do not. Sort the table by mark and the bars move with their students, but the pattern stays the same.",
        ar: "ثلاث أعمدة فوق حد النجاح واتنين تحته. لو رتبت الجدول حسب الدرجة، الأعمدة هتتحرك مع طلابها، لكن النمط نفسه مش هيتغير."
      }
    }
  }
};
