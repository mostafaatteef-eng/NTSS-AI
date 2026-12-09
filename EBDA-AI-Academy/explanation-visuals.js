/* Visual explanations for the EBDA AI Academy lessons, keyed by the English lesson
 * title used in data.js. Every lesson gets at least two figures: a concept figure
 * built from the lesson's own core idea, and a worked-example figure that uses the
 * real numbers from that lesson's worked example (a table plus a bar or line chart).
 * A lesson with a second core idea (chart types, storage layers, import forms) gets a
 * second concept figure instead of packing both ideas into one drawing.
 *
 * Shapes:
 *   figures: [{ kind: flow | compare | layers, title?, items: [{ en, ar, sub? }], caption }]
 *   example: { table: { headers: { en, ar }, rows: [[{ en, ar }, ...]] },
 *              chart: { kind: bar | line, labels: [{ en, ar }], values, max?,
 *                       highlight?: { value, label }, axisLabel },
 *              note }
 * Every string is a pair: English for the English lesson, Arabic with Arabic-Indic
 * numerals for the Arabic one. Captions describe the figure; they never restate the
 * lesson's remember line.
 */
const EXPLANATION_VISUALS = {
  "Computer systems": {
    figures: [
      { kind: "flow", title: { en: "The four jobs", ar: "الشغلانات الأربعة" }, items: [
        { en: "Input", ar: "إدخال", sub: { en: "keyboard, mouse, camera", ar: "كيبورد، ماوس، كاميرا" } },
        { en: "Processing", ar: "معالجة", sub: { en: "the CPU does the work", ar: "المعالج بينفذ الشغل" } },
        { en: "Storage", ar: "تخزين", sub: { en: "RAM first, then the SSD", ar: "الرام الأول، وبعدها الهارد" } },
        { en: "Output", ar: "إخراج", sub: { en: "screen, speaker, printer", ar: "شاشة، سماعة، طابعة" } }
      ] },
      { kind: "layers", title: { en: "What holds the work", ar: "إيه اللي بيحتفظ بالشغل" }, items: [
        { en: "Bit", ar: "بت", sub: { en: "one 0 or 1", ar: "صفر أو واحد" } },
        { en: "Byte", ar: "بايت", sub: { en: "eight bits", ar: "تمانية بت" } },
        { en: "RAM", ar: "الرام", sub: { en: "fast, cleared when the power goes off", ar: "سريعة، بتتمسح لما الكهربا تقطع" } },
        { en: "SSD", ar: "الهارد", sub: { en: "keeps the files", ar: "بيحفظ الملفات" } }
      ], caption: { en: "The work happens in RAM, and it is only kept once it reaches storage.", ar: "الشغل بيحصل في الرام، ومبيتحفظش غير لما يوصل للتخزين." } }
    ],
    example: {
      table: {
        headers: { en: ["Step", "Value"], ar: ["الخطوة", "القيمة"] },
        rows: [
          [{ en: "Typed in", ar: "اللي اتكتب" }, { en: "10, 20, 30", ar: "١٠، ٢٠، ٣٠" }],
          [{ en: "CPU adds", ar: "المعالج جمع" }, { en: "60", ar: "٦٠" }],
          [{ en: "Divide by 3", ar: "قسمة على ٣" }, { en: "20", ar: "٢٠" }],
          [{ en: "On screen", ar: "على الشاشة" }, { en: "20", ar: "٢٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "10", ar: "١٠" }, { en: "20", ar: "٢٠" }, { en: "30", ar: "٣٠" }],
        values: [10, 20, 30],
        highlight: { value: 20, label: { en: "Average = 20", ar: "المتوسط" } },
        axisLabel: { en: "The three numbers you typed", ar: "الأرقام الثلاثة اللي كتبتها" }
      },
      note: { en: "The dashed line is the average: it sits between the smallest and the largest number because it shares the total equally.", ar: "الخط المتقطع هو المتوسط: واقع بين أصغر وأكبر رقم لأنه بيوزع المجموع بالتساوي." }
    }
  },

  "Excel visualization": {
    figures: [
      { kind: "compare", title: { en: "Chart types", ar: "أنواع الرسوم" }, items: [
        { en: "Columns", ar: "أعمدة", sub: { en: "compare amounts", ar: "لمقارنة الكميات" } },
        { en: "Line", ar: "خط", sub: { en: "change over time", ar: "التغير عبر الزمن" } },
        { en: "Pie", ar: "دائري", sub: { en: "parts of a whole", ar: "أجزاء من كل" } }
      ], caption: { en: "The question you ask about the data picks the chart type.", ar: "السؤال اللي بتسأله عن البيانات هو اللي بيحدد نوع الرسم." } },
      { kind: "flow", title: { en: "Building the chart", ar: "بناء الرسم" }, items: [
        { en: "Clean table", ar: "جدول نضيف", sub: { en: "one row per record", ar: "سطر لكل سجل" } },
        { en: "Select range", ar: "تحديد النطاق", sub: { en: "names and marks", ar: "الأسماء والدرجات" } },
        { en: "Pick chart", ar: "اختيار الرسم", sub: { en: "columns here", ar: "أعمدة في حالتنا" } },
        { en: "Label it", ar: "التسمية", sub: { en: "title, axes, units", ar: "عنوان، محاور، وحدات" } }
      ], caption: { en: "A chart is built from the table, so a messy table gives a misleading chart.", ar: "الرسم بيتبني من الجدول، فجدول مش مرتب بيطلع رسم مضلل." } }
    ],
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
        highlight: { value: 70, label: { en: "Pass mark 70", ar: "حد النجاح" } },
        axisLabel: { en: "Marks out of 100", ar: "درجات الطلاب" }
      },
      note: { en: "Three bars clear the pass line and two do not. The tallest bar is Omar at 91, the shortest is Sara at 48.", ar: "ثلاث أعمدة فوق حد النجاح واتنين تحته. أطول عمود لعمر بـ٩١، وأقصر عمود لسارة بـ٤٨." }
    }
  },

  "Python basics and flow control": {
    figures: [
      { kind: "flow", title: { en: "Three ideas carry the program", ar: "تلات أفكار بتحمل البرنامج" }, items: [
        { en: "Variable", ar: "متغير", sub: { en: "a name holding a value", ar: "اسم شايل قيمة" } },
        { en: "Condition", ar: "شرط", sub: { en: "if / else picks a path", ar: "لو / غير كده بيختار طريق" } },
        { en: "Loop", ar: "تكرار", sub: { en: "for repeats the lines", ar: "for بيكرر السطور" } }
      ], caption: { en: "Read the program top to bottom and say what each line changes.", ar: "اقرا البرنامج من فوق لتحت وقول كل سطر بيغير إيه." } },
      { kind: "compare", title: { en: "if or for?", ar: "لو ولا for؟" }, items: [
        { en: "if", ar: "if", sub: { en: "runs a block once, when the test is true", ar: "بينفذ البلوك مرة، لو الشرط صح" } },
        { en: "else", ar: "else", sub: { en: "runs when the test is false", ar: "بينفذ لو الشرط غلط" } },
        { en: "for", ar: "for", sub: { en: "repeats for each item", ar: "بيكرر لكل عنصر" } },
        { en: "range(3)", ar: "range(3)", sub: { en: "counts 0, 1, 2", ar: "بيعد ٠، ١، ٢" } }
      ], caption: { en: "range stops before its stop value, which is why 3 never prints.", ar: "range بيقف قبل قيمة النهاية، عشان كده الـ٣ نفسها مبتطلعش." } }
    ],
    example: {
      table: {
        headers: { en: ["Line", "What it gives"], ar: ["السطر", "النتيجة"] },
        rows: [
          [{ en: "mark = 75", ar: "mark = 75" }, { en: "75 stored", ar: "٧٥ اتخزنت" }],
          [{ en: "if mark >= 50", ar: "if mark >= 50" }, { en: "Pass", ar: "Pass" }],
          [{ en: "range(3)", ar: "range(3)" }, { en: "0, 1, 2", ar: "٠، ١، ٢" }],
          [{ en: "range(5)", ar: "range(5)" }, { en: "0, 1, 2, 3, 4", ar: "٠، ١، ٢، ٣، ٤" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "range(3)", ar: "range(3)" }, { en: "range(5)", ar: "range(5)" }],
        values: [3, 5],
        max: 6,
        axisLabel: { en: "How many lines the loop prints", ar: "كام سطر التكرار بيطبع" }
      },
      note: { en: "Changing 3 to 5 adds two printed lines and no new code, which is the whole point of a loop.", ar: "تغيير ٣ لـ٥ بيضيف سطرين مطبوعين من غير كود جديد، ودي فايدة التكرار." }
    }
  },

  "Functions and debugging": {
    figures: [
      { kind: "compare", title: { en: "return or print?", ar: "return ولا print؟" }, items: [
        { en: "return", ar: "return", sub: { en: "hands the value back to the caller", ar: "بيرجع القيمة للي نادى الدالة" } },
        { en: "print", ar: "print", sub: { en: "shows the value on screen only", ar: "بيعرض القيمة على الشاشة بس" } },
        { en: "None", ar: "None", sub: { en: "what a printing function returns", ar: "اللي بترجعه دالة بتطبع" } }
      ], caption: { en: "A value that is only printed cannot be stored or reused.", ar: "القيمة اللي بتتطبع بس مش بتتخزن ومش بتستخدم تاني." } },
      { kind: "flow", title: { en: "Debugging a wrong result", ar: "تتبع نتيجة غلط" }, items: [
        { en: "Reproduce", ar: "إعادة الحالة", sub: { en: "call it with the same input", ar: "ناديها بنفس المدخل" } },
        { en: "Print inside", ar: "طباعة جوه", sub: { en: "show each value", ar: "اعرض كل قيمة" } },
        { en: "Find the line", ar: "تحديد السطر", sub: { en: "where the value stops matching", ar: "اللي القيمة بتختلف عنده" } },
        { en: "Re-test", ar: "اختبار تاني", sub: { en: "normal case and edge case", ar: "حالة عادية وحالة طرفية" } }
      ], caption: { en: "Printing each step beats guessing which line broke.", ar: "طباعة كل خطوة أحسن من التخمين في السطر الغلط." } }
    ],
    example: {
      table: {
        headers: { en: ["Call", "Result"], ar: ["النداء", "الناتج"] },
        rows: [
          [{ en: "square(4)", ar: "square(4)" }, { en: "16", ar: "١٦" }],
          [{ en: "square(-2)", ar: "square(-2)" }, { en: "4", ar: "٤" }],
          [{ en: "show(4)", ar: "show(4)" }, { en: "None", ar: "None" }],
          [{ en: "y = show(4)", ar: "y = show(4)" }, { en: "y is None", ar: "y بقت None" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "x = 1", ar: "x = ١" }, { en: "x = 2", ar: "x = ٢" }, { en: "x = 3", ar: "x = ٣" }, { en: "x = 4", ar: "x = ٤" }],
        values: [1, 4, 9, 16],
        max: 18,
        axisLabel: { en: "square(x) for x = 1 to 4", ar: "قيمة المربع لكل مدخل" }
      },
      note: { en: "The same function gives 4 for -2 and 16 for 4, so one edge case is not enough on its own.", ar: "نفس الدالة بتدي ٤ للـ-٢ و١٦ للـ٤، فحالة واحدة مش كفاية." }
    }
  },

  "Python libraries and modules": {
    figures: [
      { kind: "flow", title: { en: "Using a module", ar: "استخدام موديول" }, items: [
        { en: "import", ar: "import", sub: { en: "bring it into the file", ar: "تجيبه للفايل" } },
        { en: "Call", ar: "النداء", sub: { en: "math.sqrt(25)", ar: "math.sqrt(25)" } },
        { en: "Reuse", ar: "إعادة الاستخدام", sub: { en: "your own helpers.py", ar: "ملف helpers.py بتاعك" } },
        { en: "Keep at top", ar: "في أول الملف", sub: { en: "so dependencies are visible", ar: "عشان الاعتماديات تبان" } }
      ], caption: { en: "An import line at the top tells the next reader what the file depends on.", ar: "سطر الاستيراد في الأول بيقول للي بيقرا الملف بيعتمد على إيه." } },
      { kind: "compare", title: { en: "Two ways to import", ar: "طريقتين للاستيراد" }, items: [
        { en: "import math", ar: "import math", sub: { en: "call math.sqrt(25)", ar: "تنادي math.sqrt(25)" } },
        { en: "from math import sqrt", ar: "from math import sqrt", sub: { en: "call sqrt(25) directly", ar: "تنادي sqrt(25) على طول" } }
      ], caption: { en: "Both work; the first keeps the module name visible in the code.", ar: "الاتنين شغالين؛ الأولى بتسيب اسم الموديول واضح في الكود." } }
    ],
    example: {
      table: {
        headers: { en: ["Call", "Result"], ar: ["النداء", "الناتج"] },
        rows: [
          [{ en: "math.sqrt(25)", ar: "math.sqrt(25)" }, { en: "5.0", ar: "٥٫٠" }],
          [{ en: "math.sqrt(16)", ar: "math.sqrt(16)" }, { en: "4.0", ar: "٤٫٠" }],
          [{ en: "math.sqrt(9)", ar: "math.sqrt(9)" }, { en: "3.0", ar: "٣٫٠" }],
          [{ en: "random.randint(1, 6)", ar: "random.randint(1, 6)" }, { en: "one roll, 1 to 6", ar: "رمية واحدة من ١ لـ٦" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "9", ar: "٩" }, { en: "16", ar: "١٦" }, { en: "25", ar: "٢٥" }],
        values: [3, 4, 5],
        max: 6,
        axisLabel: { en: "math.sqrt of 9, 16 and 25", ar: "الجذر التربيعي لكل رقم" }
      },
      note: { en: "Three square roots in one line each: the algorithm inside math is written and tested already.", ar: "تلات جذور تربيعية كل واحد في سطر: الخوارزمية جوه math مكتوبة ومتجرّبة خلاص." }
    }
  },

  "Data building blocks": {
    figures: [
      { kind: "compare", title: { en: "List or dictionary", ar: "قائمة ولا قاموس" }, items: [
        { en: "List", ar: "قائمة", sub: { en: "order and position, marks[1]", ar: "ترتيب وموضع، marks[1]" } },
        { en: "Dictionary", ar: "قاموس", sub: { en: "a named key, scores['Ali']", ar: "مفتاح باسم، scores['Ali']" } }
      ], caption: { en: "Pick by how you will look the data up later, not by what is shorter to type.", ar: "اختار على حسب إزاي هتدور على البيانات بعدين، مش على حسب الأقصر في الكتابة." } },
      { kind: "flow", title: { en: "Working with either one", ar: "الشغل مع أي واحد فيهم" }, items: [
        { en: "Create", ar: "إنشاء", sub: { en: "marks = [70, 90, 80]", ar: "marks = [70, 90, 80]" } },
        { en: "Read", ar: "قراءة", sub: { en: "by index or by key", ar: "بالموضع أو بالمفتاح" } },
        { en: "Update", ar: "تحديث", sub: { en: "scores['Mona'] = 85", ar: "scores['Mona'] = 85" } },
        { en: "Print", ar: "طباعة", sub: { en: "confirm the change landed", ar: "اتأكد إن التغيير حصل" } }
      ], caption: { en: "Indexes start at 0, so the second mark is marks[1].", ar: "الفهرسة بتبدأ من ٠، فالدرجة التانية هي marks[1]." } }
    ],
    example: {
      table: {
        headers: { en: ["Structure", "Value"], ar: ["البنية", "القيمة"] },
        rows: [
          [{ en: "marks[0]", ar: "marks[0]" }, { en: "70", ar: "٧٠" }],
          [{ en: "marks[1]", ar: "marks[1]" }, { en: "90", ar: "٩٠" }],
          [{ en: "marks[2]", ar: "marks[2]" }, { en: "80", ar: "٨٠" }],
          [{ en: "scores['Ali']", ar: "scores['Ali']" }, { en: "90", ar: "٩٠" }],
          [{ en: "scores['Mona']", ar: "scores['Mona']" }, { en: "85", ar: "٨٥" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "marks[0]", ar: "marks[0]" }, { en: "marks[1]", ar: "marks[1]" }, { en: "marks[2]", ar: "marks[2]" }],
        values: [70, 90, 80],
        max: 100,
        highlight: { value: 90, label: { en: "Highest = 90", ar: "الأعلى" } },
        axisLabel: { en: "Three marks kept in a list", ar: "تلات درجات محفوظة في قائمة" }
      },
      note: { en: "The list keeps the marks in the order they were typed; a dictionary would keep the same numbers under names instead.", ar: "القائمة بتحفظ الدرجات بترتيب كتابتها؛ القاموس بيحفظ نفس الأرقام بأسماء بدل الترتيب." }
    }
  },

  "Managing data and risks": {
    figures: [
      { kind: "flow", title: { en: "Three habits", ar: "تلات عادات" }, items: [
        { en: "Check input", ar: "افحص المدخل", sub: { en: "type and range", ar: "النوع والمدى" } },
        { en: "Catch the error", ar: "امسك الخطأ", sub: { en: "the one you expect", ar: "اللي متوقعه" } },
        { en: "Keep secrets out", ar: "بلاش أسرار في الكود", sub: { en: "no passwords in the file", ar: "مفيش باسورد في الملف" } },
        { en: "Log it", ar: "سجّل", sub: { en: "a short record of the failure", ar: "سطر قصير عن اللي حصل" } }
      ], caption: { en: "Skipping these three is how a small bug becomes lost data.", ar: "تخطي التلاتة دول هو اللي بيحوّل بق صغير لبيانات ضايعة." } },
      { kind: "compare", title: { en: "Two kinds of except", ar: "نوعين من except" }, items: [
        { en: "except ValueError", ar: "except ValueError", sub: { en: "names the error you expect", ar: "بيسمي الخطأ المتوقع" } },
        { en: "bare except", ar: "except لوحده", sub: { en: "hides typos in your own code", ar: "بيخفي أخطاء في كودك نفسه" } }
      ], caption: { en: "An error you did not expect should stay visible.", ar: "الخطأ اللي مش متوقعه لازم يفضل ظاهر." } }
    ],
    example: {
      table: {
        headers: { en: ["Input", "What happens"], ar: ["المدخل", "اللي بيحصل"] },
        rows: [
          [{ en: "25", ar: "٢٥" }, { en: "accepted", ar: "مقبول" }],
          [{ en: "abc", ar: "abc" }, { en: "ValueError caught", ar: "اتمسك ValueError" }],
          [{ en: "-5", ar: "-٥" }, { en: "rejected, out of range", ar: "مرفوض، بره المدى" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "accepted", ar: "مقبول" }, { en: "rejected", ar: "مرفوض" }],
        values: [1, 2],
        max: 3,
        axisLabel: { en: "Out of three test inputs", ar: "من تلات مدخلات اختبار" }
      },
      note: { en: "Two of the three inputs never reach the calculation, and the user is told why each time.", ar: "اتنين من التلاتة مبيوصلوش للحساب، والمستخدم بياخد سبب واضح كل مرة." }
    }
  },

  "OOP fundamentals": {
    figures: [
      { kind: "compare", title: { en: "Class and object", ar: "الكلاس والأوبجكت" }, items: [
        { en: "Class", ar: "كلاس", sub: { en: "the design: name and price", ar: "التصميم: الاسم والسعر" } },
        { en: "Object", ar: "أوبجكت", sub: { en: "one real item built from it", ar: "عنصر حقيقي واحد منه" } }
      ], caption: { en: "Two objects from one class hold different values.", ar: "اتنين أوبجكت من نفس الكلاس بيمسكوا قيم مختلفة." } },
      { kind: "flow", title: { en: "From class to object", ar: "من الكلاس للأوبجكت" }, items: [
        { en: "class Product", ar: "class Product", sub: { en: "name the thing", ar: "سمّي الحاجة" } },
        { en: "__init__", ar: "__init__", sub: { en: "store name and price", ar: "خزّن الاسم والسعر" } },
        { en: "laptop = Product(...)", ar: "laptop = Product(...)", sub: { en: "one object", ar: "أوبجكت واحد" } },
        { en: "laptop.price", ar: "laptop.price", sub: { en: "read its own value back", ar: "اقرا قيمته" } }
      ], caption: { en: "A method that uses the attributes can be added to the class once and used by every object.", ar: "الدالة اللي بتستخدم الخصائص بتتكتب في الكلاس مرة وكل أوبجكت بيستخدمها." } }
    ],
    example: {
      table: {
        headers: { en: ["Object", "price"], ar: ["الأوبجكت", "price"] },
        rows: [
          [{ en: "laptop", ar: "laptop" }, { en: "800", ar: "٨٠٠" }],
          [{ en: "phone", ar: "phone" }, { en: "400", ar: "٤٠٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "laptop", ar: "laptop" }, { en: "phone", ar: "phone" }],
        values: [800, 400],
        max: 900,
        axisLabel: { en: "Price of each object", ar: "سعر كل أوبجكت" }
      },
      note: { en: "Changing laptop.price leaves phone.price alone: each object keeps its own copy of the data.", ar: "تغيير laptop.price مبيأثرش على phone.price: كل أوبجكت عنده نسخته من البيانات." }
    }
  },

  "OOP principles": {
    figures: [
      { kind: "flow", title: { en: "Inheritance in four steps", ar: "الوراثة في أربع خطوات" }, items: [
        { en: "Parent", ar: "الأب", sub: { en: "Device.start", ar: "Device.start" } },
        { en: "Child", ar: "الابن", sub: { en: "class Sensor(Device)", ar: "class Sensor(Device)" } },
        { en: "Override", ar: "تجاوز", sub: { en: "only where behaviour differs", ar: "بس اللي سلوكه مختلف" } },
        { en: "Same call", ar: "نفس النداء", sub: { en: "start() on both", ar: "start() على الاتنين" } }
      ], caption: { en: "One call name, a different answer from each class: that is polymorphism.", ar: "اسم نداء واحد، وإجابة مختلفة من كل كلاس: ده تعدد الأشكال." } },
      { kind: "compare", title: { en: "Inherit or override", ar: "توريث ولا تجاوز" }, items: [
        { en: "Inherit", ar: "توريث", sub: { en: "Sensor keeps Device.start", ar: "Sensor بياخد Device.start" } },
        { en: "Override", ar: "تجاوز", sub: { en: "Camera writes its own start", ar: "Camera بيكتب start بتاعه" } }
      ], caption: { en: "A change in the parent reaches every child that did not override it.", ar: "أي تغيير في الأب بيوصل لكل ابن ماتجاوزوش." } }
    ],
    example: {
      table: {
        headers: { en: ["Class", "start() returns"], ar: ["الكلاس", "start() بترجع"] },
        rows: [
          [{ en: "Device", ar: "Device" }, { en: "Device on", ar: "Device on" }],
          [{ en: "Sensor", ar: "Sensor" }, { en: "Device on", ar: "Device on" }],
          [{ en: "Camera", ar: "Camera" }, { en: "Camera recording", ar: "Camera recording" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "Device", ar: "Device" }, { en: "Sensor", ar: "Sensor" }, { en: "Camera", ar: "Camera" }],
        values: [1, 0, 1],
        max: 2,
        axisLabel: { en: "Methods written by hand", ar: "دوال مكتوبة بالإيد" }
      },
      note: { en: "Sensor writes no code of its own yet still answers start(), which is what reuse means here.", ar: "Sensor مش كتب كود خاص بيه ومع ذلك بيرد على start()، وده معنى إعادة الاستخدام هنا." }
    }
  },
  "Project development": {
    figures: [
      { kind: "flow", title: { en: "Problem first", ar: "المشكلة الأول" }, items: [
        { en: "Problem", ar: "المشكلة", sub: { en: "one sentence", ar: "جملة واحدة" } },
        { en: "Inputs and outputs", ar: "المدخلات والمخرجات", sub: { en: "what goes in, what comes out", ar: "إيه بيدخل وإيه بيطلع" } },
        { en: "Build", ar: "البناء", sub: { en: "small pieces", ar: "قطع صغيرة" } },
        { en: "Test", ar: "الاختبار", sub: { en: "normal and edge", ar: "عادي وطرفي" } },
        { en: "Document", ar: "التوثيق", sub: { en: "how to run it", ar: "إزاي تشغله" } }
      ], caption: { en: "Each step is finished before the next one starts.", ar: "كل خطوة بتخلص قبل اللي بعدها." } },
      { kind: "compare", title: { en: "Two tests, not one", ar: "اختبارين مش واحد" }, items: [
        { en: "Normal case", ar: "حالة عادية", sub: { en: "a full list of marks", ar: "قائمة درجات كاملة" } },
        { en: "Edge case", ar: "حالة طرفية", sub: { en: "an empty list", ar: "قائمة فاضية" } }
      ], caption: { en: "The empty list is where a divide by zero hides.", ar: "القائمة الفاضية هي اللي فيها القسمة على صفر مستخبية." } }
    ],
    example: {
      table: {
        headers: { en: ["Test", "average() returns"], ar: ["الاختبار", "average() بترجع"] },
        rows: [
          [{ en: "[10, 20, 30]", ar: "[١٠، ٢٠، ٣٠]" }, { en: "20", ar: "٢٠" }],
          [{ en: "[4, 4]", ar: "[٤، ٤]" }, { en: "4", ar: "٤" }],
          [{ en: "[9]", ar: "[٩]" }, { en: "9", ar: "٩" }],
          [{ en: "[]", ar: "[]" }, { en: "None, not a crash", ar: "None، مش انهيار" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "3 marks", ar: "٣ درجات" }, { en: "2 marks", ar: "درجتين" }, { en: "1 mark", ar: "درجة" }],
        values: [20, 4, 9],
        max: 24,
        axisLabel: { en: "What average() returned in each test", ar: "اللي رجعته average() في كل اختبار" }
      },
      note: { en: "The fourth test has no bar because an empty list has no average; the function says None instead of crashing.", ar: "الاختبار الرابع مفيش له عمود لأن القائمة الفاضية ملهاش متوسط؛ الدالة بترجع None بدل ما تنهار." }
    }
  },

  "Probability and statistics": {
    figures: [
      { kind: "flow", title: { en: "Counting a probability", ar: "حساب احتمال" }, items: [
        { en: "Name the event", ar: "سمّي الحدث", sub: { en: "a four on one roll", ar: "٤ في رمية واحدة" } },
        { en: "List the outcomes", ar: "اعرض النواتج", sub: { en: "1 to 6", ar: "من ١ لـ٦" } },
        { en: "Count the wanted", ar: "عد المطلوب", sub: { en: "one of them is 4", ar: "واحد فيهم ٤" } },
        { en: "Divide", ar: "اقسم", sub: { en: "1 out of 6", ar: "واحد من ٦" } }
      ], caption: { en: "A probability always lands between 0 and 1.", ar: "الاحتمال دايمًا بين ٠ و١." } },
      { kind: "compare", title: { en: "Probability or frequency", ar: "احتمال ولا تكرار" }, items: [
        { en: "Probability", ar: "احتمال", sub: { en: "calculated: 1/6", ar: "محسوب: ١ من ٦" } },
        { en: "Frequency", ar: "تكرار", sub: { en: "counted in 60 rolls", ar: "معدود في ٦٠ رمية" } }
      ], caption: { en: "Sixty rolls should give about ten fours, rarely exactly ten.", ar: "٦٠ رمية المفروض يدوا حوالي ١٠ ربعات، ونادرًا ١٠ بالظبط." } }
    ],
    example: {
      table: {
        headers: { en: ["Event", "Probability"], ar: ["الحدث", "الاحتمال"] },
        rows: [
          [{ en: "Roll a 4", ar: "رمي ٤" }, { en: "1/6", ar: "١ من ٦" }],
          [{ en: "Roll an even number", ar: "رمي رقم زوجي" }, { en: "3/6", ar: "٣ من ٦" }],
          [{ en: "Roll 7", ar: "رمي ٧" }, { en: "0", ar: "٠" }],
          [{ en: "Mean of 2, 4, 6", ar: "متوسط ٢، ٤، ٦" }, { en: "4", ar: "٤" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "Fours", ar: "ربعات" }, { en: "Evens", ar: "أرقام زوجية" }],
        values: [10, 30],
        max: 60,
        axisLabel: { en: "Expected count in 60 rolls", ar: "العدد المتوقع في ٦٠ رمية" }
      },
      note: { en: "The expected count is the probability times 60: one sixth of 60 is 10, and half of 60 is 30.", ar: "العدد المتوقع هو الاحتمال في ٦٠: سدس الـ٦٠ هو ١٠، ونص الـ٦٠ هو ٣٠." }
    }
  },

  "Excel basics": {
    figures: [
      { kind: "flow", title: { en: "From cells to a total", ar: "من الخلايا للمجموع" }, items: [
        { en: "Columns", ar: "أعمدة", sub: { en: "one variable each", ar: "متغير لكل عمود" } },
        { en: "Formula", ar: "معادلة", sub: { en: "starts with =", ar: "بتبدأ بـ =" } },
        { en: "Range", ar: "نطاق", sub: { en: "A1:A3", ar: "A1:A3" } },
        { en: "Copy", ar: "نسخ", sub: { en: "check the references", ar: "اتأكد من المراجع" } }
      ], caption: { en: "A cell reference lets the formula follow the numbers when they change.", ar: "مرجع الخلية بيخلي المعادلة تتبع الأرقام لما تتغير." } },
      { kind: "compare", title: { en: "Two formulas", ar: "معادلتين" }, items: [
        { en: "=SUM(A1:A3)", ar: "=SUM(A1:A3)", sub: { en: "adds the range", ar: "بيجمع النطاق" } },
        { en: "=AVERAGE(A1:A3)", ar: "=AVERAGE(A1:A3)", sub: { en: "divides by the count", ar: "بيقسم على العدد" } }
      ], caption: { en: "AVERAGE is SUM divided by how many cells it read.", ar: "AVERAGE هو SUM مقسوم على عدد الخلايا اللي قراها." } }
    ],
    example: {
      table: {
        headers: { en: ["Cell or formula", "Value"], ar: ["الخلية أو المعادلة", "القيمة"] },
        rows: [
          [{ en: "A1", ar: "A1" }, { en: "10", ar: "١٠" }],
          [{ en: "A2", ar: "A2" }, { en: "20", ar: "٢٠" }],
          [{ en: "A3", ar: "A3" }, { en: "30", ar: "٣٠" }],
          [{ en: "=SUM(A1:A3)", ar: "=SUM(A1:A3)" }, { en: "60", ar: "٦٠" }],
          [{ en: "=AVERAGE(A1:A3)", ar: "=AVERAGE(A1:A3)" }, { en: "20", ar: "٢٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "A1", ar: "A1" }, { en: "A2", ar: "A2" }, { en: "A3", ar: "A3" }],
        values: [10, 20, 30],
        highlight: { value: 20, label: { en: "AVERAGE = 20", ar: "المتوسط" } },
        axisLabel: { en: "The three cells behind the formulas", ar: "التلات خلايا اللي ورا المعادلات" }
      },
      note: { en: "The total is 60 and the average is 20; both come from the same three cells, not from typing the numbers again.", ar: "المجموع ٦٠ والمتوسط ٢٠؛ الاتنين من نفس التلات خلايا، مش من كتابة الأرقام تاني." }
    }
  },

  "Logic and set theory": {
    figures: [
      { kind: "compare", title: { en: "AND and OR", ar: "AND و OR" }, items: [
        { en: "True AND True", ar: "صح AND صح", sub: { en: "True", ar: "صح" } },
        { en: "True AND False", ar: "صح AND غلط", sub: { en: "False", ar: "غلط" } },
        { en: "True OR False", ar: "صح OR غلط", sub: { en: "True", ar: "صح" } },
        { en: "False OR False", ar: "غلط OR غلط", sub: { en: "False", ar: "غلط" } }
      ], caption: { en: "Four combinations cover every pair of conditions.", ar: "أربع احتمالات بتغطي أي شرطين." } },
      { kind: "flow", title: { en: "Union and intersection", ar: "الاتحاد والتقاطع" }, items: [
        { en: "A = {1, 2, 3}", ar: "A = {١، ٢، ٣}" },
        { en: "B = {3, 4}", ar: "B = {٣، ٤}" },
        { en: "Union {1, 2, 3, 4}", ar: "الاتحاد {١، ٢، ٣، ٤}", sub: { en: "everything in either set", ar: "كل حاجة في أي مجموعة" } },
        { en: "Intersection {3}", ar: "التقاطع {٣}", sub: { en: "only what is in both", ar: "اللي في الاتنين بس" } }
      ], caption: { en: "Test membership first, then combine the sets.", ar: "اختبر الانتماء الأول، وبعدها اجمع المجموعات." } }
    ],
    example: {
      table: {
        headers: { en: ["Expression", "Value"], ar: ["التعبير", "القيمة"] },
        rows: [
          [{ en: "True AND False", ar: "صح AND غلط" }, { en: "False", ar: "غلط" }],
          [{ en: "3 in A", ar: "٣ في A" }, { en: "True", ar: "صح" }],
          [{ en: "5 in A", ar: "٥ في A" }, { en: "False", ar: "غلط" }],
          [{ en: "Size of the union", ar: "حجم الاتحاد" }, { en: "4", ar: "٤" }],
          [{ en: "Size of the intersection", ar: "حجم التقاطع" }, { en: "1", ar: "١" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "A", ar: "A" }, { en: "B", ar: "B" }, { en: "Union", ar: "الاتحاد" }, { en: "Intersection", ar: "التقاطع" }],
        values: [3, 2, 4, 1],
        max: 5,
        axisLabel: { en: "How many members each set holds", ar: "كام عضو في كل مجموعة" }
      },
      note: { en: "The union holds four members, not five: the 3 belongs to both sets and is counted once.", ar: "الاتحاد فيه ٤ أعضاء مش ٥: الـ٣ موجود في المجموعتين وبيتعد مرة واحدة." }
    }
  },

  "Linear algebra": {
    figures: [
      { kind: "compare", title: { en: "Vector or matrix", ar: "متجه ولا مصفوفة" }, items: [
        { en: "Vector", ar: "متجه", sub: { en: "an ordered list: [1, 2]", ar: "قائمة مرتبة: [١، ٢]" } },
        { en: "Matrix", ar: "مصفوفة", sub: { en: "a grid: 2 by 2", ar: "شبكة: ٢ في ٢" } }
      ], caption: { en: "Position carries meaning, so [1, 2] is not [2, 1].", ar: "الموضع ليه معنى، فـ[١، ٢] مش [٢، ١]." } },
      { kind: "flow", title: { en: "Before you add or multiply", ar: "قبل الجمع أو الضرب" }, items: [
        { en: "Check the shape", ar: "افحص الشكل", sub: { en: "2 by 3 needs 2 by 3", ar: "٢ في ٣ عايز ٢ في ٣" } },
        { en: "Add by position", ar: "اجمع بالموضع", sub: { en: "entry with entry", ar: "عنصر مع عنصر" } },
        { en: "Multiply", ar: "الضرب", sub: { en: "inner sizes must match", ar: "الأبعاد الداخلية لازم تتطابق" } },
        { en: "Read the result", ar: "اقرا الناتج", sub: { en: "2 by 3 times 3 by 1 gives 2 by 1", ar: "٢×٣ في ٣×١ بتدي ٢×١" } }
      ], caption: { en: "Shapes decide what is allowed before any number is touched.", ar: "الأشكال هي اللي بتحدد المسموح قبل أي رقم." } }
    ],
    example: {
      table: {
        headers: { en: ["Operation", "Result"], ar: ["العملية", "الناتج"] },
        rows: [
          [{ en: "[1, 2] + [3, 4]", ar: "[١، ٢] + [٣، ٤]" }, { en: "[4, 6]", ar: "[٤، ٦]" }],
          [{ en: "[1, 2] + [3, 4, 5]", ar: "[١، ٢] + [٣، ٤، ٥]" }, { en: "not allowed", ar: "مش مسموح" }],
          [{ en: "2 by 3 times 3 by 1", ar: "٢×٣ في ٣×١" }, { en: "2 by 1", ar: "٢×١" }],
          [{ en: "[1, 2] swapped", ar: "[١، ٢] بعد التبديل" }, { en: "[2, 1]", ar: "[٢، ١]" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "first", ar: "الأول" }, { en: "second", ar: "التاني" }],
        values: [4, 6],
        max: 8,
        axisLabel: { en: "The sum [1, 2] + [3, 4]", ar: "ناتج الجمع" }
      },
      note: { en: "Each position adds to the same position: 1 plus 3 gives 4, and 2 plus 4 gives 6.", ar: "كل موضع بيتجمع مع نفس الموضع: ١ زائد ٣ يساوي ٤، و٢ زائد ٤ يساوي ٦." }
    }
  },

  "Calculus for AI": {
    figures: [
      { kind: "flow", title: { en: "Reading a slope", ar: "قراءة الميل" }, items: [
        { en: "The curve", ar: "المنحنى", sub: { en: "f(x) = x squared", ar: "f(x) = x تربيع" } },
        { en: "The tangent", ar: "المماس", sub: { en: "a line touching one point", ar: "خط بيلامس نقطة واحدة" } },
        { en: "The rule", ar: "القاعدة", sub: { en: "f'(x) = 2x", ar: "المشتقة = ٢x" } },
        { en: "The slope", ar: "الميل", sub: { en: "put x into the rule", ar: "عوّض بـx في القاعدة" } }
      ], caption: { en: "The derivative gives a slope for every input, not one number.", ar: "المشتقة بتدي ميل لكل مدخل، مش رقم واحد." } },
      { kind: "compare", title: { en: "What the sign says", ar: "الاشارة بتقول إيه" }, items: [
        { en: "Positive slope", ar: "ميل موجب", sub: { en: "the curve is rising", ar: "المنحنى بيطلع" } },
        { en: "Zero slope", ar: "ميل صفر", sub: { en: "a turning point", ar: "نقطة تحول" } },
        { en: "Negative slope", ar: "ميل سالب", sub: { en: "the curve is falling", ar: "المنحنى بينزل" } }
      ], caption: { en: "At x = 0 the slope is 0, which is the bottom of this curve.", ar: "عند x = ٠ الميل صفر، ودي قاع المنحنى." } }
    ],
    example: {
      table: {
        headers: { en: ["x", "Slope f'(x) = 2x"], ar: ["x", "الميل"] },
        rows: [
          [{ en: "3", ar: "٣" }, { en: "6", ar: "٦" }],
          [{ en: "1", ar: "١" }, { en: "2", ar: "٢" }],
          [{ en: "0", ar: "٠" }, { en: "0", ar: "٠" }],
          [{ en: "-2", ar: "-٢" }, { en: "-4", ar: "-٤" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "x = 1", ar: "x = ١" }, { en: "x = 2", ar: "x = ٢" }, { en: "x = 3", ar: "x = ٣" }, { en: "x = 4", ar: "x = ٤" }],
        values: [1, 4, 9, 16],
        max: 18,
        axisLabel: { en: "The curve x squared", ar: "قيمة التربيع" }
      },
      note: { en: "The curve climbs faster as x grows, and the slope at each point is 2x, which is why the bars widen so quickly.", ar: "المنحنى بيطلع أسرع كل ما x يكبر، والميل عند كل نقطة ٢x، عشان كده الأعمدة بتفرق بسرعة." }
    }
  },

  "Gradient descent": {
    figures: [
      { kind: "flow", title: { en: "One step of training", ar: "خطوة تدريب واحدة" }, items: [
        { en: "Start", ar: "ابدأ", sub: { en: "w = 4", ar: "w = ٤" } },
        { en: "Gradient", ar: "التدرج", sub: { en: "which way the loss grows", ar: "ناحية ما الخسارة بتزيد" } },
        { en: "Step against it", ar: "خطوة عكسه", sub: { en: "w - rate times gradient", ar: "w ناقص المعدل في التدرج" } },
        { en: "Compare the loss", ar: "قارن الخسارة", sub: { en: "did the step help?", ar: "الخطوة ساعدت؟" } }
      ], caption: { en: "Every step moves the parameter, then checks whether the loss fell.", ar: "كل خطوة بتحرك البارامتر، وبعدها بتشوف الخسارة قلّت ولا لأ." } },
      { kind: "compare", title: { en: "Choosing the step size", ar: "اختيار حجم الخطوة" }, items: [
        { en: "Too small", ar: "صغيرة أوي", sub: { en: "many steps, slow learning", ar: "خطوات كتير وتعلم بطيء" } },
        { en: "Too large", ar: "كبيرة أوي", sub: { en: "jumps past the minimum", ar: "بتنط فوق الحل" } }
      ], caption: { en: "The learning rate is the one number that decides how far each step goes.", ar: "معدل التعلم هو الرقم اللي بيحدد كل خطوة هتمشي قد إيه." } }
    ],
    example: {
      table: {
        headers: { en: ["Step", "w"], ar: ["الخطوة", "w"] },
        rows: [
          [{ en: "Start", ar: "البداية" }, { en: "4", ar: "٤" }],
          [{ en: "After 1", ar: "بعد ١" }, { en: "3.2", ar: "٣٫٢" }],
          [{ en: "After 2", ar: "بعد ٢" }, { en: "2.4", ar: "٢٫٤" }],
          [{ en: "After 3", ar: "بعد ٣" }, { en: "1.6", ar: "١٫٦" }]
        ]
      },
      chart: {
        kind: "line",
        labels: [{ en: "start", ar: "البداية" }, { en: "1", ar: "١" }, { en: "2", ar: "٢" }, { en: "3", ar: "٣" }],
        values: [4, 3.2, 2.4, 1.6],
        max: 5,
        axisLabel: { en: "w after each step, gradient held at 8", ar: "قيمة w بعد كل خطوة" }
      },
      note: { en: "Each step takes 0.8 off w, because the rate 0.1 times the gradient 8 is 0.8; the line falls steadily.", ar: "كل خطوة بتنقص ٠٫٨ من w، لأن المعدل ٠٫١ في التدرج ٨ يساوي ٠٫٨؛ والخط بينزل بثبات." }
    }
  },

  "Advanced visualization": {
    figures: [
      { kind: "compare", title: { en: "The question picks the chart", ar: "السؤال بيختار الرسم" }, items: [
        { en: "Compare groups", ar: "قارن مجموعات", sub: { en: "columns", ar: "أعمدة" } },
        { en: "Change over time", ar: "تغير عبر الزمن", sub: { en: "line", ar: "خط" } },
        { en: "Two numbers together", ar: "رقمين مع بعض", sub: { en: "scatter", ar: "نقاط" } }
      ], caption: { en: "One message per chart; decoration that carries no information goes.", ar: "رسالة واحدة لكل رسم؛ والزينة اللي مش بتوصل معلومة بتتشال." } },
      { kind: "flow", title: { en: "Before you draw", ar: "قبل ما ترسم" }, items: [
        { en: "Say the question", ar: "قول السؤال", sub: { en: "one sentence", ar: "جملة واحدة" } },
        { en: "Check the data type", ar: "افحص نوع البيانات", sub: { en: "categories or time", ar: "فئات ولا وقت" } },
        { en: "Pick the chart", ar: "اختار الرسم", sub: { en: "from the question", ar: "من السؤال" } },
        { en: "Label the units", ar: "سمّي الوحدات", sub: { en: "so nobody guesses", ar: "عشان محدش يخمن" } }
      ], caption: { en: "A pie with twelve slices answers nothing that a sorted column chart does not.", ar: "الرسم الدائري بـ١٢ قطاع مبيجاوبش على حاجة الأعمدة المرتبة مش بتجاوبها." } }
    ],
    example: {
      table: {
        headers: { en: ["Month", "Sales (EGP)"], ar: ["الشهر", "المبيعات"] },
        rows: [
          [{ en: "Jan", ar: "يناير" }, { en: "40,000", ar: "٤٠٬٠٠٠" }],
          [{ en: "Feb", ar: "فبراير" }, { en: "55,000", ar: "٥٥٬٠٠٠" }],
          [{ en: "Mar", ar: "مارس" }, { en: "50,000", ar: "٥٠٬٠٠٠" }],
          [{ en: "Apr", ar: "أبريل" }, { en: "70,000", ar: "٧٠٬٠٠٠" }],
          [{ en: "May", ar: "مايو" }, { en: "85,000", ar: "٨٥٬٠٠٠" }],
          [{ en: "Jun", ar: "يونيو" }, { en: "90,000", ar: "٩٠٬٠٠٠" }]
        ]
      },
      chart: {
        kind: "line",
        labels: [{ en: "Jan", ar: "يناير" }, { en: "Feb", ar: "فبراير" }, { en: "Mar", ar: "مارس" }, { en: "Apr", ar: "أبريل" }, { en: "May", ar: "مايو" }, { en: "Jun", ar: "يونيو" }],
        values: [40, 55, 50, 70, 85, 90],
        max: 100,
        axisLabel: { en: "Sales in thousands of EGP", ar: "المبيعات بالآلاف" }
      },
      note: { en: "Sales changed over time, so a line answers the question; columns would have hidden the direction of the change.", ar: "المبيعات بتتغير مع الوقت، فالخط بيجاوب على السؤال؛ الأعمدة كانت هتخفي اتجاه التغير." }
    }
  },

  "Python data storytelling": {
    figures: [
      { kind: "flow", title: { en: "Four moves", ar: "أربع حركات" }, items: [
        { en: "Clean", ar: "نضّف", sub: { en: "types, duplicates, gaps", ar: "الأنواع والتكرار والنواقص" } },
        { en: "Chart", ar: "ارسم", sub: { en: "the evidence for the claim", ar: "الدليل على الكلام" } },
        { en: "Claim", ar: "الكلام", sub: { en: "the title says it", ar: "العنوان بيقوله" } },
        { en: "Limits", ar: "الحدود", sub: { en: "units, period, what is missing", ar: "الوحدات والفترة والناقص" } }
      ], caption: { en: "The title carries the claim, so the reader knows what to look for.", ar: "العنوان بيشيل الفكرة، عشان القارئ يعرف يدور على إيه." } },
      { kind: "compare", title: { en: "Related or caused", ar: "مرتبط ولا سبب" }, items: [
        { en: "Related", ar: "مرتبط", sub: { en: "two lines move together", ar: "خطين بيتحركوا مع بعض" } },
        { en: "Caused", ar: "سبب", sub: { en: "needs more than a chart", ar: "عايز أكتر من رسم" } }
      ], caption: { en: "Two lines that rise together are related; the chart cannot say which one moved first.", ar: "خطين بيطلعوا مع بعض يبقوا مرتبطين؛ الرسم مبيقولش مين اتحرك الأول." } }
    ],
    example: {
      table: {
        headers: { en: ["Month", "Sales (EGP)"], ar: ["الشهر", "المبيعات"] },
        rows: [
          [{ en: "Jul", ar: "يوليو" }, { en: "70,000", ar: "٧٠٬٠٠٠" }],
          [{ en: "Aug", ar: "أغسطس" }, { en: "80,000", ar: "٨٠٬٠٠٠" }],
          [{ en: "Sep", ar: "سبتمبر" }, { en: "95,000", ar: "٩٥٬٠٠٠" }],
          [{ en: "Oct", ar: "أكتوبر" }, { en: "110,000", ar: "١١٠٬٠٠٠" }],
          [{ en: "Nov", ar: "نوفمبر" }, { en: "125,000", ar: "١٢٥٬٠٠٠" }],
          [{ en: "Dec", ar: "ديسمبر" }, { en: "140,000", ar: "١٤٠٬٠٠٠" }]
        ]
      },
      chart: {
        kind: "line",
        labels: [{ en: "Jul", ar: "يوليو" }, { en: "Aug", ar: "أغسطس" }, { en: "Sep", ar: "سبتمبر" }, { en: "Oct", ar: "أكتوبر" }, { en: "Nov", ar: "نوفمبر" }, { en: "Dec", ar: "ديسمبر" }],
        values: [70, 80, 95, 110, 125, 140],
        max: 150,
        axisLabel: { en: "Sales in thousands of EGP", ar: "المبيعات بالآلاف" }
      },
      note: { en: "The line rises in every month of the second half, which is the evidence behind the title.", ar: "الخط بيطلع في كل شهر في النص التاني، وده الدليل اللي ورا العنوان." }
    }
  },
  "Python scripting": {
    figures: [
      { kind: "flow", title: { en: "What a script does", ar: "السكريبت بيعمل إيه" }, items: [
        { en: "Read", ar: "اقرا", sub: { en: "sales.csv", ar: "sales.csv" } },
        { en: "Process", ar: "عالج", sub: { en: "sort by date", ar: "رتب بالتاريخ" } },
        { en: "Write", ar: "اكتب", sub: { en: "a new file", ar: "ملف جديد" } },
        { en: "Report", ar: "بلّغ", sub: { en: "120 rows written", ar: "١٢٠ سطر اتكتبوا" } }
      ], caption: { en: "The source file is read and never written to.", ar: "الملف الأصلي بيتقرا ومبيتكتبش فيه أبدًا." } },
      { kind: "compare", title: { en: "Source and output", ar: "الأصل والناتج" }, items: [
        { en: "sales.csv", ar: "sales.csv", sub: { en: "stays exactly as it was", ar: "بيفضل زي ما هو" } },
        { en: "sorted.csv", ar: "sorted.csv", sub: { en: "built fresh on every run", ar: "بيتبني من جديد كل مرة" } }
      ], caption: { en: "A mistake in the script can only damage the new file.", ar: "أي غلط في السكريبت بيأذي الملف الجديد بس." } }
    ],
    example: {
      table: {
        headers: { en: ["Run", "Result"], ar: ["التشغيل", "الناتج"] },
        rows: [
          [{ en: "First run", ar: "التشغيل الأول" }, { en: "120 rows written", ar: "١٢٠ سطر اتكتبوا" }],
          [{ en: "Second run, same file", ar: "التشغيل التاني، نفس الملف" }, { en: "120 rows, identical", ar: "١٢٠ سطر، نفس الناتج" }],
          [{ en: "Rows in sales.csv", ar: "سطور sales.csv" }, { en: "120 before and after", ar: "١٢٠ قبل وبعد" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "rows in", ar: "سطور داخلة" }, { en: "rows out", ar: "سطور طالعة" }, { en: "source changed", ar: "الأصل اتغير" }],
        values: [120, 120, 0],
        max: 130,
        axisLabel: { en: "Rows after one run", ar: "السطور بعد تشغيل واحد" }
      },
      note: { en: "Rows in and rows out match, and the source file shows zero changes, which is the check that the script is safe to re-run.", ar: "السطور الداخلة والخارجة متساوية، والملف الأصلي متغيرش، وده اللي بيأكد إن السكريبت آمن لإعادة التشغيل." }
    }
  },

  "File manipulation": {
    figures: [
      { kind: "compare", title: { en: "Three modes", ar: "تلات أوضاع" }, items: [
        { en: "r", ar: "r", sub: { en: "reads, fails if missing", ar: "بيقرا، وبيغلط لو مش موجود" } },
        { en: "w", ar: "w", sub: { en: "erases and writes", ar: "بيمسح ويكتب" } },
        { en: "a", ar: "a", sub: { en: "adds at the end", ar: "بيضيف في الآخر" } }
      ], caption: { en: "Choosing w by mistake destroys the old content at once.", ar: "اختيار w بالغلط بيمسح المحتوى القديم على طول." } },
      { kind: "flow", title: { en: "with open", ar: "with open" }, items: [
        { en: "Open", ar: "افتح", sub: { en: "with open(...) as f", ar: "with open(...) as f" } },
        { en: "Use", ar: "استخدم", sub: { en: "read or write", ar: "اقرا أو اكتب" } },
        { en: "Close", ar: "اقفل", sub: { en: "done for you", ar: "بيتقفل لوحده" } }
      ], caption: { en: "The with block closes the file even when an error happens inside it.", ar: "بلوك with بيقفل الملف حتى لو حصل خطأ جواه." } }
    ],
    example: {
      table: {
        headers: { en: ["Action", "Lines in the file"], ar: ["العملية", "سطور الملف"] },
        rows: [
          [{ en: "Start", ar: "البداية" }, { en: "3", ar: "٣" }],
          [{ en: "Open with 'a', add 1 line", ar: "فتح بـ'a' وضيف سطر" }, { en: "4", ar: "٤" }],
          [{ en: "Open with 'w', write 1 line", ar: "فتح بـ'w' واكتب سطر" }, { en: "1", ar: "١" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "start", ar: "البداية" }, { en: "after 'a'", ar: "بعد 'a'" }, { en: "after 'w'", ar: "بعد 'w'" }],
        values: [3, 4, 1],
        max: 5,
        axisLabel: { en: "Lines left in the file", ar: "السطور الباقية في الملف" }
      },
      note: { en: "Appending added one line; writing with w threw away the three old lines and kept only the new one.", ar: "الإضافة زوّدت سطر؛ والكتابة بـw رمت التلات سطور القديمة وحفظت الجديد بس." }
    }
  },

  "Regular expressions": {
    figures: [
      { kind: "flow", title: { en: "Building a pattern", ar: "بناء النمط" }, items: [
        { en: "Smallest pattern", ar: "أصغر نمط", sub: { en: "digits first", ar: "أرقام الأول" } },
        { en: "Test a match", ar: "اختبر حالة تطابق", sub: { en: "order 42", ar: "order 42" } },
        { en: "Test a miss", ar: "اختبر حالة عدم تطابق", sub: { en: "no numbers here", ar: "no numbers here" } },
        { en: "Then add more", ar: "بعدها زوّد", sub: { en: "repetition, groups", ar: "تكرار ومجموعات" } }
      ], caption: { en: "A pattern that matches everything has told you nothing.", ar: "نمط بيطابق كل حاجة مش بيقول حاجة." } },
      { kind: "compare", title: { en: "Search or match", ar: "بحث ولا مطابقة" }, items: [
        { en: "Search", ar: "بحث", sub: { en: "finds the pattern anywhere", ar: "بيلاقيه في أي مكان" } },
        { en: "Full match", ar: "مطابقة كاملة", sub: { en: "^ and $ pin the ends", ar: "^ و $ بيثبتوا الطرفين" } }
      ], caption: { en: "The same pattern gives a different answer depending on which one you ask for.", ar: "نفس النمط بيدي إجابة مختلفة على حسب اللي بتطلبه." } }
    ],
    example: {
      table: {
        headers: { en: ["Text", "Digits found"], ar: ["النص", "الأرقام اللي اتلاقت"] },
        rows: [
          [{ en: "order 42", ar: "order 42" }, { en: "42", ar: "٤٢" }],
          [{ en: "there are 7 books", ar: "there are 7 books" }, { en: "7", ar: "٧" }],
          [{ en: "no numbers here", ar: "no numbers here" }, { en: "none", ar: "مفيش" }],
          [{ en: "2026-12-09", ar: "٢٠٢٦-١٢-٠٩" }, { en: "the whole date", ar: "التاريخ كله" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "order 42", ar: "order 42" }, { en: "7 books", ar: "7 books" }, { en: "no numbers", ar: "no numbers" }, { en: "date", ar: "date" }],
        values: [2, 1, 0, 8],
        max: 9,
        axisLabel: { en: "Digits found in each text", ar: "عدد الأرقام في كل نص" }
      },
      note: { en: "The date holds eight digits, so the pattern found them all; the text with no numbers gives an empty result, not an error.", ar: "التاريخ فيه ٨ أرقام فالنمط لاقاهم كلهم؛ والنص اللي مفيش فيه أرقام بيدي نتيجة فاضية مش خطأ." }
    }
  },

  "Data preprocessing": {
    figures: [
      { kind: "flow", title: { en: "Cleaning in order", ar: "التنضيف بالترتيب" }, items: [
        { en: "Inspect", ar: "افحص", sub: { en: "gaps, duplicates, types", ar: "نواقص وتكرار وأنواع" } },
        { en: "Decide the rule", ar: "حدد القاعدة", sub: { en: "based on the column", ar: "على حسب العمود" } },
        { en: "Convert", ar: "حوّل", sub: { en: "text to number, text to date", ar: "نص لرقم، نص لتاريخ" } },
        { en: "Record", ar: "سجّل", sub: { en: "what changed and why", ar: "اتغير إيه وليه" } }
      ], caption: { en: "The row count before and after proves nothing was lost by accident.", ar: "عدد السطور قبل وبعد بيثبت إن مفيش حاجة ضاعت بالغلط." } },
      { kind: "compare", title: { en: "Two ways with a gap", ar: "طريقتين للناقص" }, items: [
        { en: "Drop the row", ar: "احذف السطر", sub: { en: "can bias the result", ar: "ممكن يحيز النتيجة" } },
        { en: "Fill and record", ar: "املأ وسجّل", sub: { en: "keeps the row, states the rule", ar: "بيحفظ السطر ويعلن القاعدة" } }
      ], caption: { en: "Either choice is allowed; hiding the choice is not.", ar: "أي اختيار مسموح؛ إنما تخبي الاختيار مش مسموح." } }
    ],
    example: {
      table: {
        headers: { en: ["Before", "After"], ar: ["قبل", "بعد"] },
        rows: [
          [{ en: "Rows", ar: "السطور" }, { en: "500 to 500", ar: "٥٠٠ لـ٥٠٠" }],
          [{ en: "Missing marks", ar: "درجات ناقصة" }, { en: "40 to 0", ar: "٤٠ لـ٠" }],
          [{ en: "Duplicated rows", ar: "سطور مكررة" }, { en: "0", ar: "٠" }],
          [{ en: "Mark stored as text", ar: "درجة مخزنة كنص" }, { en: "converted to number", ar: "اتحولت لرقم" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "rows kept", ar: "سطور فضلت" }, { en: "gaps filled", ar: "نواقص اتملت" }, { en: "gaps left", ar: "نواقص فضلت" }],
        values: [500, 40, 0],
        max: 550,
        axisLabel: { en: "Out of 500 rows", ar: "من ٥٠٠ سطر" }
      },
      note: { en: "The row count did not move, so the 40 gaps were filled rather than deleted.", ar: "عدد السطور متغيرش، يعني الـ٤٠ نقص اتملوا مش اتحذفوا." }
    }
  },

  "Modularization recursion sorting": {
    figures: [
      { kind: "flow", title: { en: "A safe recursion", ar: "تكرار آمن" }, items: [
        { en: "Small function", ar: "دالة صغيرة", sub: { en: "one job, testable alone", ar: "شغلانة واحدة، تتجرب لوحدها" } },
        { en: "Base case", ar: "حالة التوقف", sub: { en: "the smallest input", ar: "أصغر مدخل" } },
        { en: "Move toward it", ar: "اتحرك ناحيتها", sub: { en: "every call gets smaller", ar: "كل نداء بيصغر" } },
        { en: "Compare", ar: "قارن", sub: { en: "how many comparisons", ar: "كام مقارنة" } }
      ], caption: { en: "Without a base case the calls never stop, and the program crashes.", ar: "من غير حالة توقف النداءات مبتخلصش، والبرنامج بينهار." } },
      { kind: "compare", title: { en: "Sorting the same list", ar: "ترتيب نفس القائمة" }, items: [
        { en: "Already in order", ar: "مرتبة أصلًا", sub: { en: "fastest for some sorts", ar: "الأسرع لبعض الخوارزميات" } },
        { en: "Reversed", ar: "معكوسة", sub: { en: "slowest for those same sorts", ar: "الأبطأ لنفس الخوارزميات" } }
      ], caption: { en: "The list is the same size in both cases, yet the work is not.", ar: "القائمة نفس الحجم في الحالتين، لكن الشغل مش واحد." } }
    ],
    example: {
      table: {
        headers: { en: ["Call", "Returns"], ar: ["النداء", "بيرجع"] },
        rows: [
          [{ en: "factorial(0)", ar: "factorial(0)" }, { en: "1", ar: "١" }],
          [{ en: "factorial(1)", ar: "factorial(1)" }, { en: "1", ar: "١" }],
          [{ en: "factorial(2)", ar: "factorial(2)" }, { en: "2", ar: "٢" }],
          [{ en: "factorial(3)", ar: "factorial(3)" }, { en: "6", ar: "٦" }],
          [{ en: "factorial(4)", ar: "factorial(4)" }, { en: "24", ar: "٢٤" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "0", ar: "٠" }, { en: "1", ar: "١" }, { en: "2", ar: "٢" }, { en: "3", ar: "٣" }, { en: "4", ar: "٤" }],
        values: [1, 1, 2, 6, 24],
        max: 26,
        axisLabel: { en: "factorial(n) for n = 0 to 4", ar: "قيمة factorial لكل n" }
      },
      note: { en: "Each bar multiplies the one before it by its own n, and the base case 1 stops the chain at n = 0.", ar: "كل عمود بيضرب اللي قبله في n، وحالة التوقف عند ٠ هي اللي بتوقف السلسلة." }
    }
  },

  "Error handling": {
    figures: [
      { kind: "flow", title: { en: "Handling one error", ar: "التعامل مع خطأ واحد" }, items: [
        { en: "Name what can fail", ar: "سمّي اللي ممكن يفشل", sub: { en: "conversion, files", ar: "التحويل والملفات" } },
        { en: "Catch that one", ar: "امسك ده بس", sub: { en: "except ValueError", ar: "except ValueError" } },
        { en: "Test the edges", ar: "اختبر الأطراف", sub: { en: "empty, wrong type, boundary", ar: "فاضي، نوع غلط، حد" } },
        { en: "Let the rest show", ar: "سيب الباقي يبان", sub: { en: "real bugs stay visible", ar: "الأخطاء الحقيقية تفضل ظاهرة" } }
      ], caption: { en: "A message the user can act on beats a silent failure.", ar: "رسالة المستخدم يقدر يتصرف عليها أحسن من فشل صامت." } },
      { kind: "compare", title: { en: "Two kinds of except", ar: "نوعين من except" }, items: [
        { en: "except ValueError", ar: "except ValueError", sub: { en: "names the case", ar: "بيسمي الحالة" } },
        { en: "bare except", ar: "except لوحده", sub: { en: "hides typos too", ar: "بيخفي الأغلاط كمان" } }
      ], caption: { en: "One silent block can swallow the bug you are looking for.", ar: "بلوك صامت واحد ممكن يبلع البق اللي بتدور عليه." } }
    ],
    example: {
      table: {
        headers: { en: ["Case", "What happens"], ar: ["الحالة", "اللي بيحصل"] },
        rows: [
          [{ en: "int('abc')", ar: "int('abc')" }, { en: "ValueError, caught", ar: "ValueError اتمسك" }],
          [{ en: "average([])", ar: "average([])" }, { en: "ZeroDivisionError, caught", ar: "ZeroDivisionError اتمسك" }],
          [{ en: "average([10, 20])", ar: "average([10, 20])" }, { en: "15, no error", ar: "١٥، مفيش خطأ" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "caught", ar: "اتمسك" }, { en: "ran clean", ar: "اشتغل عادي" }],
        values: [2, 1],
        max: 3,
        axisLabel: { en: "Out of three test cases", ar: "من تلات حالات اختبار" }
      },
      note: { en: "Two of the three cases end in a handled error, and each one shows a message instead of stopping the program.", ar: "اتنين من التلاتة بينتهوا بخطأ متمسوك، وكل واحد بيعرض رسالة بدل ما يوقف البرنامج." }
    }
  },

  "Data modeling": {
    figures: [
      { kind: "compare", title: { en: "Three words", ar: "تلات كلمات" }, items: [
        { en: "Entity", ar: "كيان", sub: { en: "a thing you store: Student", ar: "حاجة بتتخزن: طالب" } },
        { en: "Attribute", ar: "خاصية", sub: { en: "a fact about it: name", ar: "معلومة عنه: الاسم" } },
        { en: "Relationship", ar: "علاقة", sub: { en: "a link: student in classroom", ar: "رابط: طالب في فصل" } }
      ], caption: { en: "A name is an attribute of the student, not a separate thing to store.", ar: "الاسم خاصية للطالب، مش حاجة منفصلة تتخزن." } },
      { kind: "flow", title: { en: "Reading the problem", ar: "قراءة المشكلة" }, items: [
        { en: "Underline nouns", ar: "خط تحت الأسماء", sub: { en: "Student, Classroom", ar: "طالب، فصل" } },
        { en: "List attributes", ar: "اكتب الخصائص", sub: { en: "each belongs to one thing", ar: "كل واحدة تبع حاجة واحدة" } },
        { en: "Draw the links", ar: "ارسم الروابط", sub: { en: "one classroom, many students", ar: "فصل واحد وطلبة كتير" } },
        { en: "Review before SQL", ar: "راجع قبل SQL", sub: { en: "a missing link is cheaper now", ar: "الرابط الناقص أرخص دلوقتي" } }
      ], caption: { en: "A model reviewed on paper saves a broken table later.", ar: "موديل اتراجع على الورق بيوفر جدول مكسور بعدين." } }
    ],
    example: {
      table: {
        headers: { en: ["Entity", "Attributes"], ar: ["الكيان", "الخصائص"] },
        rows: [
          [{ en: "Student", ar: "طالب" }, { en: "name, birth date, student number", ar: "الاسم، تاريخ الميلاد، رقم الطالب" }],
          [{ en: "Classroom", ar: "فصل" }, { en: "room number, grade", ar: "رقم الفصل، الصف" }],
          [{ en: "Teacher", ar: "مدرس" }, { en: "name, subject", ar: "الاسم، المادة" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "Students", ar: "طلبة" }, { en: "Classrooms", ar: "فصول" }, { en: "Teachers", ar: "مدرسين" }],
        values: [30, 1, 3],
        max: 32,
        axisLabel: { en: "One grade in the model", ar: "صف واحد في الموديل" }
      },
      note: { en: "Thirty students sit in one classroom, which is why the link goes from the many side to the one side.", ar: "٣٠ طالب في فصل واحد، عشان كده الرابط بيروح من ناحية الكتير لناحية الواحد." }
    }
  },

  "Normalization": {
    figures: [
      { kind: "compare", title: { en: "Before and after", ar: "قبل وبعد" }, items: [
        { en: "Before", ar: "قبل", sub: { en: "address repeated in every order", ar: "العنوان متكرر في كل طلب" } },
        { en: "After", ar: "بعد", sub: { en: "one Customers row, orders point at it", ar: "سطر عميل واحد والطلبات بتشاور عليه" } }
      ], caption: { en: "Repeating a fact means every copy has to be corrected by hand.", ar: "تكرار المعلومة معناه إن كل نسخة لازم تتصلح بالإيد." } },
      { kind: "flow", title: { en: "Splitting a table", ar: "تقسيم جدول" }, items: [
        { en: "Find the repeat", ar: "لاقي التكرار", sub: { en: "the same address on many rows", ar: "نفس العنوان في سطور كتير" } },
        { en: "Move it out", ar: "انقله بره", sub: { en: "one row per customer", ar: "سطر لكل عميل" } },
        { en: "Keep the key", ar: "احفظ المفتاح", sub: { en: "customer_id in Orders", ar: "customer_id في الطلبات" } },
        { en: "Join it back", ar: "ارجع اربط", sub: { en: "the same view as before", ar: "نفس الشكل القديم" } }
      ], caption: { en: "The join rebuilds the old view whenever it is needed.", ar: "الربط بيرجع الشكل القديم وقت ما تحتاجه." } }
    ],
    example: {
      table: {
        headers: { en: ["Table", "Rows"], ar: ["الجدول", "السطور"] },
        rows: [
          [{ en: "Orders before", ar: "الطلبات قبل" }, { en: "20 rows, address on each", ar: "٢٠ سطر، العنوان في كل واحد" }],
          [{ en: "Customers after", ar: "العملاء بعد" }, { en: "1 row", ar: "سطر واحد" }],
          [{ en: "Orders after", ar: "الطلبات بعد" }, { en: "20 rows with customer_id", ar: "٢٠ سطر بـcustomer_id" }],
          [{ en: "Address copies", ar: "نسخ العنوان" }, { en: "20 before, 1 after", ar: "٢٠ قبل، ١ بعد" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "copies before", ar: "نسخ قبل" }, { en: "copies after", ar: "نسخ بعد" }],
        values: [20, 1],
        max: 22,
        axisLabel: { en: "Copies of one address", ar: "نسخ عنوان واحد" }
      },
      note: { en: "One address copy instead of twenty means a change is one edit, and no row can disagree with another.", ar: "نسخة عنوان واحدة بدل عشرين معناها التغيير تعديل واحد، ومفيش سطر يختلف عن التاني." }
    }
  },

  "Database schemas": {
    figures: [
      { kind: "flow", title: { en: "Writing a schema", ar: "كتابة الـschema" }, items: [
        { en: "Pick types", ar: "اختار الأنواع", sub: { en: "number, date, text", ar: "رقم، تاريخ، نص" } },
        { en: "Add constraints", ar: "ضيف القيود", sub: { en: "NOT NULL, UNIQUE", ar: "NOT NULL، UNIQUE" } },
        { en: "Write it down", ar: "اكتبه", sub: { en: "so others can read it", ar: "عشان غيرك يقراه" } },
        { en: "Try to break it", ar: "حاول تكسره", sub: { en: "insert a bad row", ar: "أدخل سطر غلط" } }
      ], caption: { en: "A rule that is only in a document will eventually be broken.", ar: "القاعدة اللي في مستند بس هتتكسر في يوم." } },
      { kind: "compare", title: { en: "Two constraints", ar: "قيدين" }, items: [
        { en: "NOT NULL", ar: "NOT NULL", sub: { en: "the value must exist", ar: "القيمة لازم توجد" } },
        { en: "UNIQUE", ar: "UNIQUE", sub: { en: "the value cannot repeat", ar: "القيمة مينفعش تتكرر" } }
      ], caption: { en: "One stops an empty order, the other stops a duplicate account.", ar: "واحد بيمنع طلب فاضي والتاني بيمنع حساب مكرر." } }
    ],
    example: {
      table: {
        headers: { en: ["Insert attempt", "Result"], ar: ["محاولة الإدخال", "النتيجة"] },
        rows: [
          [{ en: "No customer_id", ar: "من غير customer_id" }, { en: "rejected", ar: "مرفوض" }],
          [{ en: "No order_date", ar: "من غير order_date" }, { en: "rejected", ar: "مرفوض" }],
          [{ en: "Duplicate order_id", ar: "order_id مكرر" }, { en: "rejected", ar: "مرفوض" }],
          [{ en: "A complete row", ar: "سطر كامل" }, { en: "accepted", ar: "مقبول" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "rejected", ar: "مرفوض" }, { en: "accepted", ar: "مقبول" }],
        values: [3, 1],
        max: 4,
        axisLabel: { en: "Out of four insert attempts", ar: "من أربع محاولات إدخال" }
      },
      note: { en: "Three of the four rows never reach the table, and the database refuses them without anyone checking by hand.", ar: "تلاتة من الأربعة مبيوصلوش للجدول، وقاعدة البيانات بترفضهم من غير ما حد يراجع بإيده." }
    }
  },
  "Database keys": {
    figures: [
      { kind: "compare", title: { en: "Two kinds of key", ar: "نوعين من المفاتيح" }, items: [
        { en: "Primary key", ar: "مفتاح أساسي", sub: { en: "unique, never reused", ar: "فريد ومبيتكررش" } },
        { en: "Foreign key", ar: "مفتاح خارجي", sub: { en: "repeats, points at the other table", ar: "بيتكرر وبيشاور على الجدول التاني" } }
      ], caption: { en: "One customer row can be pointed at by many order rows.", ar: "سطر عميل واحد ممكن تشاور عليه سطور طلبات كتير." } },
      { kind: "flow", title: { en: "Using the key", ar: "استخدام المفتاح" }, items: [
        { en: "Unique column", ar: "عمود فريد", sub: { en: "customer_id", ar: "customer_id" } },
        { en: "Store it", ar: "خزّنه", sub: { en: "as a foreign key in Orders", ar: "كمفتاح خارجي في الطلبات" } },
        { en: "Expect repeats", ar: "توقع التكرار", sub: { en: "three orders, one customer", ar: "تلات طلبات وعميل واحد" } },
        { en: "Join", ar: "اربط", sub: { en: "bring the name back", ar: "رجّع الاسم" } }
      ], caption: { en: "A value that matches no customer is an orphan row and should be refused.", ar: "القيمة اللي مش بتطابق عميل بتبقى سطر يتيم ولازم يترفض." } }
    ],
    example: {
      table: {
        headers: { en: ["Table", "Key"], ar: ["الجدول", "المفتاح"] },
        rows: [
          [{ en: "Customers", ar: "العملاء" }, { en: "customer_id, primary", ar: "customer_id، أساسي" }],
          [{ en: "Orders", ar: "الطلبات" }, { en: "customer_id, foreign", ar: "customer_id، خارجي" }],
          [{ en: "Orders for one customer", ar: "طلبات عميل واحد" }, { en: "3", ar: "٣" }],
          [{ en: "Orphan orders", ar: "طلبات يتيمة" }, { en: "0", ar: "٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "customer 1", ar: "عميل ١" }, { en: "customer 2", ar: "عميل ٢" }, { en: "customer 3", ar: "عميل ٣" }],
        values: [3, 1, 2],
        max: 4,
        axisLabel: { en: "Orders per customer", ar: "الطلبات لكل عميل" }
      },
      note: { en: "Three orders carry the same customer_id, which the primary key on Customers would never allow.", ar: "تلات طلبات شايلة نفس customer_id، وده المفتاح الأساسي في العملاء مسمحش بيه أبدًا." }
    }
  },

  "Advanced normalization": {
    figures: [
      { kind: "flow", title: { en: "Which column depends on what", ar: "كل عمود بيعتمد على إيه" }, items: [
        { en: "Ask", ar: "اسأل", sub: { en: "the whole key, part of it, or another column?", ar: "المفتاح كله، جزء منه، ولا عمود تاني؟" } },
        { en: "Move it", ar: "انقله", sub: { en: "to a table keyed by that thing", ar: "لجدول مفتاحه الحاجة دي" } },
        { en: "Keep the key", ar: "احفظ المفتاح", sub: { en: "so the parts can be rejoined", ar: "عشان الأجزاء تتربط تاني" } },
        { en: "Run the join", ar: "شغّل الربط", sub: { en: "no row lost or doubled", ar: "مفيش سطر ضاع ولا اتضاعف" } }
      ], caption: { en: "If the join returns more rows than before, the split created a mistake.", ar: "لو الربط رجّع سطور أكتر من الأول، يبقى التقسيم عمل غلطة." } },
      { kind: "compare", title: { en: "Where the name lives", ar: "الاسم عايش فين" }, items: [
        { en: "Before", ar: "قبل", sub: { en: "department name on every order", ar: "اسم الإدارة في كل طلب" } },
        { en: "After", ar: "بعد", sub: { en: "one Departments row, orders point at it", ar: "سطر إدارة واحد والطلبات بتشاور عليه" } }
      ], caption: { en: "The department name depends on the department, not on the order.", ar: "اسم الإدارة بيعتمد على الإدارة، مش على الطلب." } }
    ],
    example: {
      table: {
        headers: { en: ["Check", "Result"], ar: ["الفحص", "النتيجة"] },
        rows: [
          [{ en: "Orders rows before", ar: "سطور الطلبات قبل" }, { en: "20", ar: "٢٠" }],
          [{ en: "Rows after the join", ar: "السطور بعد الربط" }, { en: "20", ar: "٢٠" }],
          [{ en: "Rows lost", ar: "سطور ضاعت" }, { en: "0", ar: "٠" }],
          [{ en: "Rows duplicated", ar: "سطور اتضاعفت" }, { en: "0", ar: "٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "before", ar: "قبل" }, { en: "after join", ar: "بعد الربط" }],
        values: [20, 20],
        max: 22,
        axisLabel: { en: "Rows in the order view", ar: "سطور شكل الطلبات" }
      },
      note: { en: "The count is identical on both sides, so the split can be undone with the same join at any time.", ar: "العدد زي بعضه في الحالتين، فالتقسيم ممكن يترجع بنفس الربط في أي وقت." }
    }
  },

  "Practical SQL": {
    figures: [
      { kind: "flow", title: { en: "Building a query", ar: "بناء استعلام" }, items: [
        { en: "SELECT", ar: "SELECT", sub: { en: "the columns you need", ar: "الأعمدة اللي محتاجها" } },
        { en: "FROM", ar: "FROM", sub: { en: "the table", ar: "الجدول" } },
        { en: "WHERE", ar: "WHERE", sub: { en: "the rows you want", ar: "السطور اللي عايزها" } },
        { en: "Compare counts", ar: "قارن الأعداد", sub: { en: "with and without the condition", ar: "بالشرط ومن غيره" } }
      ], caption: { en: "A condition that keeps every row is the same as no condition at all.", ar: "شرط بيسيب كل السطور زي إنك مكتبتش شرط خالص." } },
      { kind: "compare", title: { en: ">= or >", ar: ">= ولا >" }, items: [
        { en: "score >= 80", ar: "score >= 80", sub: { en: "keeps a score of exactly 80", ar: "بيحفظ الـ٨٠ بالظبط" } },
        { en: "score > 80", ar: "score > 80", sub: { en: "drops it", ar: "بيرميها" } }
      ], caption: { en: "The difference only shows up when a score lands exactly on the line.", ar: "الفرق بيبان بس لما درجة تيجي على الحد بالظبط." } }
    ],
    example: {
      table: {
        headers: { en: ["Query", "Rows"], ar: ["الاستعلام", "السطور"] },
        rows: [
          [{ en: "SELECT * FROM students", ar: "SELECT * FROM students" }, { en: "20", ar: "٢٠" }],
          [{ en: "WHERE score >= 80", ar: "WHERE score >= 80" }, { en: "6", ar: "٦" }],
          [{ en: "WHERE score > 80", ar: "WHERE score > 80" }, { en: "5", ar: "٥" }],
          [{ en: "WHERE score >= 90", ar: "WHERE score >= 90" }, { en: "2", ar: "٢" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "all", ar: "الكل" }, { en: ">= 80", ar: ">= ٨٠" }, { en: "> 80", ar: "> ٨٠" }, { en: ">= 90", ar: ">= ٩٠" }],
        values: [20, 6, 5, 2],
        max: 22,
        axisLabel: { en: "Rows returned by each query", ar: "سطور كل استعلام" }
      },
      note: { en: "Dropping the equals sign removes one row, which is exactly the student who scored 80.", ar: "شيل علامة يساوي بيشيل سطر واحد، وهو الطالب اللي جاب ٨٠ بالظبط." }
    }
  },

  "Advanced database design": {
    figures: [
      { kind: "flow", title: { en: "Rules into the database", ar: "القواعد جوه قاعدة البيانات" }, items: [
        { en: "Write the rule", ar: "اكتب القاعدة", sub: { en: "an order belongs to one customer", ar: "الطلب لعميل واحد" } },
        { en: "Make it a constraint", ar: "حوّلها لقيد", sub: { en: "a key or a check", ar: "مفتاح أو شرط" } },
        { en: "Check both ways", ar: "افحص الاتجاهين", sub: { en: "one customer, many orders", ar: "عميل واحد وطلبات كتير" } },
        { en: "Try to break it", ar: "حاول تكسره", sub: { en: "insert a bad row", ar: "أدخل سطر غلط" } }
      ], caption: { en: "The design is finished when the database refuses bad data on its own.", ar: "التصميم بيخلص لما قاعدة البيانات ترفض البيانات الغلط لوحدها." } },
      { kind: "compare", title: { en: "Where the rule lives", ar: "القاعدة عايشة فين" }, items: [
        { en: "In a document", ar: "في مستند", sub: { en: "someone will forget it", ar: "حد هينساها" } },
        { en: "In the schema", ar: "في الـschema", sub: { en: "the database enforces it", ar: "قاعدة البيانات بتطبقها" } }
      ], caption: { en: "A rule enforced by the database holds even when the app forgets it.", ar: "القاعدة اللي قاعدة البيانات بتطبقها بتفضل حتى لو التطبيق نساها." } }
    ],
    example: {
      table: {
        headers: { en: ["Rule", "Enforced by"], ar: ["القاعدة", "مين بيطبقها"] },
        rows: [
          [{ en: "Order has a customer", ar: "الطلب له عميل" }, { en: "foreign key", ar: "مفتاح خارجي" }],
          [{ en: "Order has a date", ar: "الطلب له تاريخ" }, { en: "NOT NULL", ar: "NOT NULL" }],
          [{ en: "Order number is unique", ar: "رقم الطلب فريد" }, { en: "UNIQUE", ar: "UNIQUE" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "rules written", ar: "قواعد مكتوبة" }, { en: "enforced", ar: "مطبقة" }, { en: "left to memory", ar: "متسابة للذاكرة" }],
        values: [3, 3, 0],
        max: 3,
        axisLabel: { en: "The three business rules", ar: "التلات قواعد" }
      },
      note: { en: "All three rules are enforced by the database, so no row can slip in while nobody is watching.", ar: "التلات قواعد مطبقة في قاعدة البيانات، فمفيش سطر هيتسلل وحد لاحظ." }
    }
  },

  "Indexing and denormalization": {
    figures: [
      { kind: "flow", title: { en: "Adding an index", ar: "إضافة فهرس" }, items: [
        { en: "Find the query", ar: "لاقي الاستعلام", sub: { en: "the one that is slow", ar: "اللي بطيء" } },
        { en: "Read the plan", ar: "اقرا الخطة", sub: { en: "scan or jump", ar: "مسح ولا قفزة" } },
        { en: "Add the index", ar: "ضيف الفهرس", sub: { en: "on the column it filters", ar: "على العمود اللي بيفلتر بيه" } },
        { en: "Measure again", ar: "قيس تاني", sub: { en: "and watch the writes", ar: "وراقب الكتابة" } }
      ], caption: { en: "Every insert and update must also update the index.", ar: "كل إدخال وتحديث لازم يحدّث الفهرس كمان." } },
      { kind: "compare", title: { en: "The trade", ar: "المقايضة" }, items: [
        { en: "Reads", ar: "قراءة", sub: { en: "faster with an index", ar: "أسرع بالفهرس" } },
        { en: "Writes", ar: "كتابة", sub: { en: "slower, more storage", ar: "أبطأ ومساحة أكبر" } }
      ], caption: { en: "A copy of a name inside each order reads faster but can disagree with the original.", ar: "نسخة من الاسم جوه كل طلب بتقرا أسرع لكن ممكن تختلف عن الأصل." } }
    ],
    example: {
      table: {
        headers: { en: ["Case", "Query time"], ar: ["الحالة", "وقت الاستعلام"] },
        rows: [
          [{ en: "No index, 100,000 rows", ar: "من غير فهرس، ١٠٠٬٠٠٠ سطر" }, { en: "240 ms", ar: "٢٤٠ مللي" }],
          [{ en: "With an index", ar: "بالفهرس" }, { en: "12 ms", ar: "١٢ مللي" }],
          [{ en: "Insert without index", ar: "إدخال من غير فهرس" }, { en: "3 ms", ar: "٣ مللي" }],
          [{ en: "Insert with index", ar: "إدخال بالفهرس" }, { en: "5 ms", ar: "٥ مللي" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "without", ar: "من غيره" }, { en: "with", ar: "بيه" }],
        values: [240, 12],
        max: 260,
        axisLabel: { en: "Query time in milliseconds", ar: "وقت الاستعلام بالمللي" }
      },
      note: { en: "The read dropped from 240 ms to 12 ms, and the insert paid 2 ms more for it.", ar: "القراءة نزلت من ٢٤٠ لـ١٢ مللي، والإدخال دفع ٢ مللي زيادة مقابل كده." }
    }
  },

  "Advanced SQL": {
    figures: [
      { kind: "compare", title: { en: "INNER or LEFT", ar: "INNER ولا LEFT" }, items: [
        { en: "INNER JOIN", ar: "INNER JOIN", sub: { en: "only rows with a match", ar: "السطور اللي لها مطابق بس" } },
        { en: "LEFT JOIN", ar: "LEFT JOIN", sub: { en: "every row of the left table", ar: "كل سطور الجدول الشمال" } }
      ], caption: { en: "Two orders with no customer disappear under INNER and stay under LEFT.", ar: "طلبين من غير عميل بيختفوا في INNER ويفضلوا في LEFT." } },
      { kind: "flow", title: { en: "Summarising rows", ar: "تلخيص السطور" }, items: [
        { en: "Shared column", ar: "عمود مشترك", sub: { en: "customer_id", ar: "customer_id" } },
        { en: "Join", ar: "اربط", sub: { en: "INNER or LEFT", ar: "INNER أو LEFT" } },
        { en: "GROUP BY", ar: "GROUP BY", sub: { en: "one row per customer", ar: "سطر لكل عميل" } },
        { en: "COUNT the rows", ar: "عد السطور", sub: { en: "before and after", ar: "قبل وبعد" } }
      ], caption: { en: "A join on a column that repeats multiplies rows, which is how double counting starts.", ar: "الربط على عمود متكرر بيضاعف السطور، ومن هنا يبدأ العد المزدوج." } }
    ],
    example: {
      table: {
        headers: { en: ["Query", "Rows"], ar: ["الاستعلام", "السطور"] },
        rows: [
          [{ en: "Orders", ar: "الطلبات" }, { en: "20", ar: "٢٠" }],
          [{ en: "INNER JOIN Customers", ar: "INNER JOIN Customers" }, { en: "18", ar: "١٨" }],
          [{ en: "LEFT JOIN Customers", ar: "LEFT JOIN Customers" }, { en: "20", ar: "٢٠" }],
          [{ en: "GROUP BY customer", ar: "GROUP BY customer" }, { en: "7 groups", ar: "٧ مجموعات" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "orders", ar: "طلبات" }, { en: "INNER", ar: "INNER" }, { en: "LEFT", ar: "LEFT" }],
        values: [20, 18, 20],
        max: 22,
        axisLabel: { en: "Rows returned", ar: "السطور الراجعة" }
      },
      note: { en: "INNER quietly dropped the two orders without a customer; LEFT kept them and showed an empty name.", ar: "INNER رمى الطلبين اللي من غير عميل بهدوء؛ LEFT حفظهم وبيّن اسم فاضي." }
    }
  },

  "Views and triggers": {
    figures: [
      { kind: "compare", title: { en: "View or table", ar: "view ولا جدول" }, items: [
        { en: "View", ar: "view", sub: { en: "a saved query, always current", ar: "استعلام محفوظ ودايمًا حديث" } },
        { en: "Table", ar: "جدول", sub: { en: "stored rows, a copy in time", ar: "سطور مخزنة ونسخة من وقت معين" } }
      ], caption: { en: "Dropping a view removes the query, never the rows underneath.", ar: "حذف الـview بيشيل الاستعلام، ومبيشيلش السطور اللي تحته." } },
      { kind: "flow", title: { en: "What a trigger does", ar: "الترigger بيعمل إيه" }, items: [
        { en: "Choose the event", ar: "اختار الحدث", sub: { en: "after INSERT", ar: "بعد INSERT" } },
        { en: "Say the action", ar: "حدد الفعل", sub: { en: "write an audit row", ar: "اكتب سطر مراجعة" } },
        { en: "Watch for loops", ar: "خد بالك من اللف", sub: { en: "a trigger updating its own table", ar: "ترigger بيحدّث جدوله" } },
        { en: "Test it first", ar: "جرّبه الأول", sub: { en: "on a training table", ar: "على جدول تدريب" } }
      ], caption: { en: "A trigger reacts to an event, so its side effect must be checked before real data sees it.", ar: "الترigger بيرد على حدث، فأثره لازم يتفحص قبل ما بيانات حقيقية تشوفه." } }
    ],
    example: {
      table: {
        headers: { en: ["Moment", "Rows in the view"], ar: ["اللحظة", "سطور الـview"] },
        rows: [
          [{ en: "View created", ar: "الـview اتعمل" }, { en: "6", ar: "٦" }],
          [{ en: "A student scores 85", ar: "طالب جاب ٨٥" }, { en: "7", ar: "٧" }],
          [{ en: "A student drops to 70", ar: "طالب نزل لـ٧٠" }, { en: "6", ar: "٦" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "created", ar: "اتعمل" }, { en: "after 85", ar: "بعد ٨٥" }, { en: "after 70", ar: "بعد ٧٠" }],
        values: [6, 7, 6],
        max: 8,
        axisLabel: { en: "Rows where score is 80 or more", ar: "سطور الدرجات ٨٠ أو أكتر" }
      },
      note: { en: "The view follows the table in both directions: a new mark joins it and a fallen mark leaves it.", ar: "الـview بيتبع الجدول في الاتجاهين: درجة جديدة بتدخل ودرجة نازلة بتخرج." }
    }
  },

  "Database security": {
    figures: [
      { kind: "flow", title: { en: "Four layers", ar: "أربع طبقات" }, items: [
        { en: "Authenticate", ar: "تحقق من الهوية", sub: { en: "who is this?", ar: "مين ده؟" } },
        { en: "Authorize", ar: "صرّح", sub: { en: "what may they do?", ar: "مسموح له بإيه؟" } },
        { en: "Encrypt", ar: "شفّر", sub: { en: "in transit and at rest", ar: "أثناء النقل وفي التخزين" } },
        { en: "Audit", ar: "سجّل", sub: { en: "who changed what", ar: "مين غير إيه" } }
      ], caption: { en: "Least privilege means the reporting account can read and nothing more.", ar: "أقل صلاحية معناها حساب التقارير بيقرا وبس." } },
      { kind: "compare", title: { en: "Password handling", ar: "التعامل مع الباسورد" }, items: [
        { en: "Hash", ar: "هاش", sub: { en: "cannot be read back", ar: "مينفعش يتقرا تاني" } },
        { en: "Plain text", ar: "نص عادي", sub: { en: "readable by anyone with the file", ar: "أي حد معاه الملف يقراه" } }
      ], caption: { en: "A shared account also erases the audit trail, because nobody is named.", ar: "الحساب المشترك بيمسح أثر المراجعة كمان، لأن محدش مسمّى." } }
    ],
    example: {
      table: {
        headers: { en: ["Account", "Allowed"], ar: ["الحساب", "المسموح"] },
        rows: [
          [{ en: "reports", ar: "التقارير" }, { en: "SELECT", ar: "SELECT" }],
          [{ en: "reports tries DELETE", ar: "التقارير بتحاول DELETE" }, { en: "refused", ar: "مرفوض" }],
          [{ en: "admin", ar: "المسؤول" }, { en: "all, with an audit row", ar: "كله، مع سطر مراجعة" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "SELECT", ar: "SELECT" }, { en: "INSERT", ar: "INSERT" }, { en: "UPDATE", ar: "UPDATE" }, { en: "DELETE", ar: "DELETE" }],
        values: [1, 0, 0, 0],
        max: 1,
        axisLabel: { en: "What the reports account may run", ar: "اللي حساب التقارير يقدر يشغله" }
      },
      note: { en: "Only the read permission is granted, so a mistake in the reporting tool cannot delete a row.", ar: "صلاحية القراءة بس هي الممنوحة، فأي غلطة في أداة التقارير مش هتمسح سطر." }
    }
  },

  "Monitoring and management": {
    figures: [
      { kind: "flow", title: { en: "Watching a database", ar: "مراقبة قاعدة البيانات" }, items: [
        { en: "Logs", ar: "السجلات", sub: { en: "read the error rate", ar: "اقرا معدل الأخطاء" } },
        { en: "Slow queries", ar: "الاستعلامات البطيئة", sub: { en: "and how long they take", ar: "ووقتهم قد إيه" } },
        { en: "Backups", ar: "النسخ الاحتياطية", sub: { en: "on a schedule, stored apart", ar: "بمواعيد ومخزنة بعيد" } },
        { en: "Restore test", ar: "اختبار الاسترجاع", sub: { en: "prove the copy works", ar: "أثبت إن النسخة شغالة" } }
      ], caption: { en: "A backup nobody restored is an assumption, not a backup.", ar: "نسخة محدش رجّعها تبقى افتراض مش نسخة." } },
      { kind: "compare", title: { en: "Before and after a fix", ar: "قبل وبعد الإصلاح" }, items: [
        { en: "Measure", ar: "قيس", sub: { en: "write the number down", ar: "اكتب الرقم" } },
        { en: "Change one thing", ar: "غير حاجة واحدة", sub: { en: "then measure again", ar: "وقيس تاني" } }
      ], caption: { en: "A change that is not measured cannot be shown to have helped.", ar: "التغيير اللي مش مقيس مينفعش تثبت إنه ساعد." } }
    ],
    example: {
      table: {
        headers: { en: ["Check", "Result"], ar: ["الفحص", "النتيجة"] },
        rows: [
          [{ en: "Orders in the backup", ar: "طلبات في النسخة" }, { en: "1,200", ar: "١٢٠٠" }],
          [{ en: "Orders after the restore", ar: "طلبات بعد الاسترجاع" }, { en: "1,200", ar: "١٢٠٠" }],
          [{ en: "Rows missing", ar: "سطور ناقصة" }, { en: "0", ar: "٠" }],
          [{ en: "Slowest query", ar: "أبطأ استعلام" }, { en: "4 s", ar: "٤ ثواني" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "in backup", ar: "في النسخة" }, { en: "after restore", ar: "بعد الاسترجاع" }, { en: "missing", ar: "ناقص" }],
        values: [1200, 1200, 0],
        max: 1300,
        axisLabel: { en: "Orders counted on each side", ar: "الطلبات المعدودة في كل ناحية" }
      },
      note: { en: "The two counts match, which is the only proof that the backup can be trusted on the day it is needed.", ar: "العددين متساويين، وده الدليل الوحيد إن النسخة ينفع تتوثق بيها يوم ما تحتاجها." }
    }
  },
  "Descriptive and inferential statistics": {
    figures: [
      { kind: "compare", title: { en: "Two jobs", ar: "شغلانتين" }, items: [
        { en: "Describe", ar: "وصف", sub: { en: "summarise the data you have", ar: "تلخيص البيانات اللي معاك" } },
        { en: "Infer", ar: "استدلال", sub: { en: "say something about a wider group", ar: "تقول حاجة عن مجموعة أوسع" } }
      ], caption: { en: "An inference is only as good as the sample behind it.", ar: "الاستدلال قوته على قد العينة اللي وراه." } },
      { kind: "flow", title: { en: "Before any number", ar: "قبل أي رقم" }, items: [
        { en: "Population", ar: "المجتمع", sub: { en: "the whole school", ar: "المدرسة كلها" } },
        { en: "Sample", ar: "العينة", sub: { en: "100 students", ar: "١٠٠ طالب" } },
        { en: "Variable", ar: "المتغير", sub: { en: "the mark", ar: "الدرجة" } },
        { en: "Spread", ar: "الانتشار", sub: { en: "mean alone hides it", ar: "المتوسط لوحده بيخفيه" } }
      ], caption: { en: "A sample drawn only from the top class will overstate the school average.", ar: "عينة من الفصل الأول بس هتبالغ في متوسط المدرسة." } }
    ],
    example: {
      table: {
        headers: { en: ["Mark", "Distance from the mean"], ar: ["الدرجة", "بعدها عن المتوسط"] },
        rows: [
          [{ en: "95", ar: "٩٥" }, { en: "+21", ar: "+٢١" }],
          [{ en: "88", ar: "٨٨" }, { en: "+14", ar: "+١٤" }],
          [{ en: "74", ar: "٧٤" }, { en: "0", ar: "٠" }],
          [{ en: "60", ar: "٦٠" }, { en: "-14", ar: "-١٤" }],
          [{ en: "53", ar: "٥٣" }, { en: "-21", ar: "-٢١" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "95", ar: "٩٥" }, { en: "88", ar: "٨٨" }, { en: "74", ar: "٧٤" }, { en: "60", ar: "٦٠" }, { en: "53", ar: "٥٣" }],
        values: [95, 88, 74, 60, 53],
        max: 100,
        highlight: { value: 74, label: { en: "Mean = 74", ar: "المتوسط" } },
        axisLabel: { en: "Five marks from one class", ar: "خمس درجات من فصل واحد" }
      },
      note: { en: "The mean is 74, yet nobody scored it: the same mean can hide a class that is spread out or one that is tight.", ar: "المتوسط ٧٤ ومحدش جابه: نفس المتوسط ممكن يخفي فصل متفرق أو فصل متجمع." }
    }
  },

  "Probability distributions": {
    figures: [
      { kind: "compare", title: { en: "Counted or measured", ar: "معدود ولا مقيس" }, items: [
        { en: "Discrete", ar: "منفصل", sub: { en: "whole steps, a PMF", ar: "خطوات كاملة، PMF" } },
        { en: "Continuous", ar: "متصل", sub: { en: "any value, a density", ar: "أي قيمة، كثافة" } }
      ], caption: { en: "PMF values add to one; a density is read as an area, not a single point.", ar: "قيم PMF مجموعها واحد؛ والكثافة بتتقرا كمساحة مش كنقطة." } },
      { kind: "flow", title: { en: "Building a PMF", ar: "بناء PMF" }, items: [
        { en: "List the values", ar: "اعرض القيم", sub: { en: "0, 1, 2, 3 heads", ar: "٠، ١، ٢، ٣ صور" } },
        { en: "Give each a probability", ar: "ادّي كل قيمة احتمال", sub: { en: "1/8, 3/8, 3/8, 1/8", ar: "١/٨، ٣/٨، ٣/٨، ١/٨" } },
        { en: "Add them", ar: "اجمعهم", sub: { en: "must reach 1", ar: "لازم يوصلوا ١" } }
      ], caption: { en: "Three coin flips give eight equally likely paths, and four possible counts.", ar: "تلات رميات بيدوا ٨ مسارات متساوية و٤ أعداد ممكنة." } }
    ],
    example: {
      table: {
        headers: { en: ["Heads in 3 flips", "Probability"], ar: ["عدد الصور في ٣ رميات", "الاحتمال"] },
        rows: [
          [{ en: "0", ar: "٠" }, { en: "1/8", ar: "١/٨" }],
          [{ en: "1", ar: "١" }, { en: "3/8", ar: "٣/٨" }],
          [{ en: "2", ar: "٢" }, { en: "3/8", ar: "٣/٨" }],
          [{ en: "3", ar: "٣" }, { en: "1/8", ar: "١/٨" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "0", ar: "٠" }, { en: "1", ar: "١" }, { en: "2", ar: "٢" }, { en: "3", ar: "٣" }],
        values: [1, 3, 3, 1],
        max: 4,
        axisLabel: { en: "Paths out of eight that give each count", ar: "عدد المسارات من تمانية لكل عد" }
      },
      note: { en: "One plus three plus three plus one is eight, so the four probabilities add up to one whole.", ar: "واحد زائد تلاتة زائد تلاتة زائد واحد بيساوي تمانية، فالأربع احتمالات مجموعها واحد صحيح." }
    }
  },

  "Hypothesis testing": {
    figures: [
      { kind: "flow", title: { en: "Order of the steps", ar: "ترتيب الخطوات" }, items: [
        { en: "H0", ar: "الفرض الصفري", sub: { en: "usually no difference", ar: "عادة مفيش فرق" } },
        { en: "H1", ar: "الفرض البديل", sub: { en: "what you are testing for", ar: "اللي بتختبره" } },
        { en: "The level", ar: "مستوى الدلالة", sub: { en: "fixed before the data", ar: "بيتحدد قبل البيانات" } },
        { en: "The decision", ar: "القرار", sub: { en: "stated in words", ar: "بيتقال بكلام" } }
      ], caption: { en: "Fixing the level first stops the decision being tuned to the result.", ar: "تحديد المستوى الأول بيمنع ضبط القرار على النتيجة." } },
      { kind: "compare", title: { en: "Reading the p-value", ar: "قراءة الـp-value" }, items: [
        { en: "Below the level", ar: "أقل من المستوى", sub: { en: "reject H0", ar: "ارفض الفرض الصفري" } },
        { en: "Above the level", ar: "أكبر من المستوى", sub: { en: "not enough evidence", ar: "الدليل مش كفاية" } }
      ], caption: { en: "A test never proves H0; it only fails to reject it.", ar: "الاختبار مبيثبتش الفرض الصفري؛ بس بيفشل في رفضه." } }
    ],
    example: {
      table: {
        headers: { en: ["Case", "p-value", "Decision"], ar: ["الحالة", "p", "القرار"] },
        rows: [
          [{ en: "Method A vs B", ar: "طريقة أ مقابل ب" }, { en: "0.03", ar: "٠٫٠٣" }, { en: "reject H0", ar: "رفض" }],
          [{ en: "Method A vs C", ar: "طريقة أ مقابل ج" }, { en: "0.20", ar: "٠٫٢٠" }, { en: "keep H0", ar: "بدون رفض" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "A vs B", ar: "أ مقابل ب" }, { en: "A vs C", ar: "أ مقابل ج" }],
        values: [0.03, 0.2],
        max: 0.25,
        highlight: { value: 0.05, label: { en: "Level 0.05", ar: "المستوى" } },
        axisLabel: { en: "p-value of each test", ar: "قيمة p لكل اختبار" }
      },
      note: { en: "One bar sits below the line and one above it, which is the whole decision: reject or do not reject.", ar: "عمود تحت الخط وعمود فوقه، وده القرار كله: ترفض ولا مترفضش." }
    }
  },

  "ANOVA correlation regression": {
    figures: [
      { kind: "compare", title: { en: "Three questions", ar: "تلات أسئلة" }, items: [
        { en: "Group means", ar: "متوسطات مجموعات", sub: { en: "ANOVA", ar: "ANOVA" } },
        { en: "Strength of a relation", ar: "قوة العلاقة", sub: { en: "correlation", ar: "الارتباط" } },
        { en: "A prediction", ar: "توقع", sub: { en: "regression", ar: "الانحدار" } }
      ], caption: { en: "Correlation is not cause, however strong the number looks.", ar: "الارتباط مش سبب، مهما كان الرقم قوي." } },
      { kind: "flow", title: { en: "Before trusting the result", ar: "قبل ما تثق في النتيجة" }, items: [
        { en: "Say the question", ar: "قول السؤال", sub: { en: "means, relation, or prediction", ar: "متوسطات ولا علاقة ولا توقع" } },
        { en: "Pick the method", ar: "اختار الطريقة", sub: { en: "that answers it", ar: "اللي بتجاوبه" } },
        { en: "Check assumptions", ar: "افحص الافتراضات", sub: { en: "before the result", ar: "قبل النتيجة" } },
        { en: "Report the size", ar: "اذكر الحجم", sub: { en: "not only significance", ar: "مش الدلالة بس" } }
      ], caption: { en: "A significant effect on a tiny difference can still be practically useless.", ar: "فرق دال إحصائيًا على فرق صغير ممكن يبقى بلا فايدة عمليًا." } }
    ],
    example: {
      table: {
        headers: { en: ["Class", "Mean mark"], ar: ["الفصل", "المتوسط"] },
        rows: [
          [{ en: "Class A", ar: "فصل أ" }, { en: "74", ar: "٧٤" }],
          [{ en: "Class B", ar: "فصل ب" }, { en: "78", ar: "٧٨" }],
          [{ en: "Class C", ar: "فصل ج" }, { en: "65", ar: "٦٥" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "A", ar: "أ" }, { en: "B", ar: "ب" }, { en: "C", ar: "ج" }],
        values: [74, 78, 65],
        max: 80,
        axisLabel: { en: "Mean mark of each class", ar: "متوسط كل فصل" }
      },
      note: { en: "ANOVA answers whether these three means differ by more than chance, and class C is the one pulling the answer.", ar: "ANOVA بترد إذا كان الفرق بين التلات متوسطات أكبر من الصدفة، وفصل ج هو اللي بيحرك الإجابة." }
    }
  },

  "Nonparametric multivariate Bayesian": {
    figures: [
      { kind: "compare", title: { en: "Two responses to broken assumptions", ar: "ردين على افتراضات مكسورة" }, items: [
        { en: "Nonparametric", ar: "لا معلمي", sub: { en: "a rank test instead of a t-test", ar: "اختبار رتبة بدل t" } },
        { en: "Multivariate", ar: "متعدد المتغيرات", sub: { en: "analyse variables together", ar: "حلل المتغيرات مع بعض" } }
      ], caption: { en: "Two variables examined apart can hide a pattern that appears together.", ar: "متغيرين لوحدهم ممكن يخفوا نمط بيبان لما يتجمعوا." } },
      { kind: "flow", title: { en: "A Bayesian update", ar: "تحديث بايزي" }, items: [
        { en: "Prior", ar: "الاعتقاد المسبق", sub: { en: "the coin is fair", ar: "العملة عادلة" } },
        { en: "Evidence", ar: "الدليل", sub: { en: "20 heads in a row", ar: "٢٠ صورة ورا بعض" } },
        { en: "Posterior", ar: "الاعتقاد بعد", sub: { en: "the updated belief", ar: "الاعتقاد المحدّث" } }
      ], caption: { en: "Stating the prior first keeps the reasoning open to review.", ar: "ذكر الاعتقاد المسبق الأول بيخلي التفكير قابل للمراجعة." } }
    ],
    example: {
      table: {
        headers: { en: ["Moment", "Heads seen"], ar: ["اللحظة", "الصور اللي ظهرت"] },
        rows: [
          [{ en: "If the coin is fair, expected in 20 flips", ar: "لو العملة عادلة، المتوقع في ٢٠ رمية" }, { en: "10", ar: "١٠" }],
          [{ en: "What we observed", ar: "اللي شفناه" }, { en: "20", ar: "٢٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "expected", ar: "المتوقع" }, { en: "observed", ar: "الملاحظ" }],
        values: [10, 20],
        max: 22,
        highlight: { value: 10, label: { en: "Fair coin = 10", ar: "عملة عادلة" } },
        axisLabel: { en: "Heads in 20 flips", ar: "صور في ٢٠ رمية" }
      },
      note: { en: "Twenty heads is double the fair expectation, so the evidence pulls the belief away from fair without proving anything by itself.", ar: "٢٠ صورة ضعف المتوقع من عملة عادلة، فالدليل بيبعد الاعتقاد عن العدالة من غير ما يثبت حاجة لوحده." }
    }
  },

  "Statistical case studies": {
    figures: [
      { kind: "flow", title: { en: "Five parts of a study", ar: "خمس أجزاء للدراسة" }, items: [
        { en: "Question", ar: "السؤال", sub: { en: "one a number can answer", ar: "سؤال رقم يقدر يجاوبه" } },
        { en: "Data", ar: "البيانات", sub: { en: "two comparable classes", ar: "فصلين قابلين للمقارنة" } },
        { en: "Method", ar: "الطريقة", sub: { en: "with its assumptions", ar: "بافتراضاتها" } },
        { en: "Result", ar: "النتيجة", sub: { en: "the difference and its size", ar: "الفرق وحجمه" } },
        { en: "Limits", ar: "الحدود", sub: { en: "one school, one term", ar: "مدرسة واحدة وفصل واحد" } }
      ], caption: { en: "The limits are part of the answer, not a footnote.", ar: "الحدود جزء من الإجابة مش حاشية." } },
      { kind: "compare", title: { en: "Two classes", ar: "فصلين" }, items: [
        { en: "Old plan", ar: "الخطة القديمة", sub: { en: "mean 74", ar: "متوسط ٧٤" } },
        { en: "New plan", ar: "الخطة الجديدة", sub: { en: "mean 81", ar: "متوسط ٨١" } }
      ], caption: { en: "Comparable classes mean similar size, same subject and the same term.", ar: "فصلين قابلين للمقارنة يعني نفس الحجم ونفس المادة ونفس الترم." } }
    ],
    example: {
      table: {
        headers: { en: ["Group", "Mean mark", "Students"], ar: ["المجموعة", "المتوسط", "الطلبة"] },
        rows: [
          [{ en: "Old plan", ar: "الخطة القديمة" }, { en: "74", ar: "٧٤" }, { en: "30", ar: "٣٠" }],
          [{ en: "New plan", ar: "الخطة الجديدة" }, { en: "81", ar: "٨١" }, { en: "30", ar: "٣٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "old plan", ar: "قديمة" }, { en: "new plan", ar: "جديدة" }],
        values: [74, 81],
        max: 90,
        axisLabel: { en: "Mean mark of each class", ar: "متوسط كل فصل" }
      },
      note: { en: "The difference is seven marks between two classes of thirty, which is the result; the limits are one school and one term.", ar: "الفرق ٧ درجات بين فصلين من ٣٠ طالب، ودي النتيجة؛ والحدود مدرسة واحدة وترم واحد." }
    }
  },

  "Data sourcing": {
    figures: [
      { kind: "flow", title: { en: "Four checks", ar: "أربع فحوص" }, items: [
        { en: "Fit", ar: "الملاءمة", sub: { en: "the variables you need", ar: "المتغيرات اللي محتاجها" } },
        { en: "Coverage", ar: "التغطية", sub: { en: "the period and the population", ar: "الفترة والمجتمع" } },
        { en: "Quality", ar: "الجودة", sub: { en: "how it was collected", ar: "اتجمعت إزاي" } },
        { en: "Permission", ar: "الإذن", sub: { en: "the licence allows it", ar: "الترخيص بيسمح" } }
      ], caption: { en: "A convenient sample can misrepresent the population it claims to describe.", ar: "عينة مريحة ممكن تمثل غلط المجتمع اللي بتقول عنه." } },
      { kind: "compare", title: { en: "Two sources", ar: "مصدرين" }, items: [
        { en: "Open licensed data", ar: "بيانات مرخصة", sub: { en: "usable and citable", ar: "ينفع تستخدمها وتنسبها" } },
        { en: "Scraped data", ar: "بيانات مسحوبة", sub: { en: "may not be allowed", ar: "ممكن ميكونش مسموح" } }
      ], caption: { en: "Record the source, the date and the licence for every dataset.", ar: "سجّل المصدر والتاريخ والترخيص لكل مجموعة بيانات." } }
    ],
    example: {
      table: {
        headers: { en: ["Source", "Fit", "Coverage", "Licence"], ar: ["المصدر", "ملاءمة", "تغطية", "ترخيص"] },
        rows: [
          [{ en: "Open school dataset", ar: "بيانات مدرسية مفتوحة" }, { en: "yes", ar: "أيوه" }, { en: "all schools", ar: "كل المدارس" }, { en: "yes", ar: "أيوه" }],
          [{ en: "Private schools only", ar: "مدارس خاصة بس" }, { en: "yes", ar: "أيوه" }, { en: "part only", ar: "جزء بس" }, { en: "yes", ar: "أيوه" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "open data", ar: "بيانات مفتوحة" }, { en: "private only", ar: "خاص بس" }],
        values: [4, 3],
        max: 4,
        axisLabel: { en: "Checks passed out of four", ar: "فحوص ناجحة من أربعة" }
      },
      note: { en: "The private-schools file passes on quality and permission but fails coverage, so it cannot answer a question about all schools.", ar: "ملف المدارس الخاصة بينجح في الجودة والترخيص وبيفشل في التغطية، فمينفعش يجاوب على سؤال عن كل المدارس." }
    }
  },

  "Data annotation": {
    figures: [
      { kind: "compare", title: { en: "Two shapes of label", ar: "شكلين للتسمية" }, items: [
        { en: "Whole item", ar: "العنصر كله", sub: { en: "one class for the image", ar: "كلاس واحد للصورة" } },
        { en: "Box inside it", ar: "مربع جواه", sub: { en: "class plus a position", ar: "كلاس مع موضع" } }
      ], caption: { en: "Use a box when the position matters, a label when only the class does.", ar: "استخدم المربع لو الموضع مهم، والتسمية لو الكلاس بس هو المهم." } },
      { kind: "flow", title: { en: "Before labelling", ar: "قبل التسمية" }, items: [
        { en: "Fix the classes", ar: "ثبّت الكلاسات", sub: { en: "an exact list", ar: "قائمة محددة" } },
        { en: "Choose the shape", ar: "اختار الشكل", sub: { en: "whole item or box", ar: "العنصر أو مربع" } },
        { en: "Label a pilot", ar: "سمّي عينة", sub: { en: "review it first", ar: "راجعها الأول" } },
        { en: "Export", ar: "صدّر", sub: { en: "the format the trainer reads", ar: "الصيغة اللي التدريب بيقراها" } }
      ], caption: { en: "Two spellings of one class split it in two and weaken the model.", ar: "كتابتين لكلاس واحد بيقسموه لاتنين ويضعفوا الموديل." } }
    ],
    example: {
      table: {
        headers: { en: ["Label type", "Images"], ar: ["نوع التسمية", "صور"] },
        rows: [
          [{ en: "Whole image, one class", ar: "الصورة كلها، كلاس واحد" }, { en: "60", ar: "٦٠" }],
          [{ en: "Box around the damage", ar: "مربع حول العيب" }, { en: "40", ar: "٤٠" }],
          [{ en: "Total", ar: "الإجمالي" }, { en: "100", ar: "١٠٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "whole image", ar: "الصورة كلها" }, { en: "box", ar: "مربع" }],
        values: [60, 40],
        max: 100,
        axisLabel: { en: "Out of 100 product photos", ar: "من ١٠٠ صورة منتج" }
      },
      note: { en: "Sixty photos need only a class and forty need a position as well, so the two groups cannot share one export format.", ar: "٦٠ صورة محتاجة كلاس بس و٤٠ محتاجة موضع كمان، فالمجموعتين مينفعش يشاركوا نفس صيغة التصدير." }
    }
  },

  "Annotation tools": {
    figures: [
      { kind: "flow", title: { en: "One box, done right", ar: "مربع واحد صح" }, items: [
        { en: "Zoom in", ar: "كبّر", sub: { en: "before you draw", ar: "قبل ما ترسم" } },
        { en: "Draw tight", ar: "ارسم بإحكام", sub: { en: "on the item, not around it", ar: "على العنصر مش حواليه" } },
        { en: "Pick the class", ar: "اختار الكلاس", sub: { en: "from the list", ar: "من القائمة" } },
        { en: "Check the export", ar: "افحص التصدير", sub: { en: "class and four numbers", ar: "الكلاس وأربع أرقام" } }
      ], caption: { en: "A loose box teaches the model that background belongs to the object.", ar: "المربع الواسع بيعلم الموديل إن الخلفية جزء من الجسم." } },
      { kind: "compare", title: { en: "Tight or loose", ar: "محكم ولا واسع" }, items: [
        { en: "Tight box", ar: "مربع محكم", sub: { en: "just the damage", ar: "العيب بس" } },
        { en: "Loose box", ar: "مربع واسع", sub: { en: "damage plus table and shadow", ar: "العيب مع الترابيزة والظل" } }
      ], caption: { en: "The class menu exists so two annotators cannot spell the same class differently.", ar: "قائمة الكلاسات موجودة عشان اتنين ميكتبوش نفس الكلاس بشكلين." } }
    ],
    example: {
      table: {
        headers: { en: ["Box", "Value"], ar: ["المربع", "القيمة"] },
        rows: [
          [{ en: "Image width", ar: "عرض الصورة" }, { en: "400 px", ar: "٤٠٠ بكسل" }],
          [{ en: "Box starts at x", ar: "المربع يبدأ عند x" }, { en: "120", ar: "١٢٠" }],
          [{ en: "Box ends at x", ar: "المربع ينتهي عند x" }, { en: "260", ar: "٢٦٠" }],
          [{ en: "Box width", ar: "عرض المربع" }, { en: "140", ar: "١٤٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "image", ar: "الصورة" }, { en: "box", ar: "المربع" }, { en: "rest", ar: "الباقي" }],
        values: [400, 140, 260],
        max: 420,
        axisLabel: { en: "Width in pixels", ar: "العرض بالبكسل" }
      },
      note: { en: "The box covers 140 of the 400 pixels, so any coordinate above 400 would be outside the image and a sign of a scaling mistake.", ar: "المربع بيغطي ١٤٠ من ٤٠٠ بكسل، فأي إحداثي فوق ٤٠٠ يبقى بره الصورة وعلامة على غلطة تحجيم." }
    }
  },
  "Annotation quality": {
    figures: [
      { kind: "flow", title: { en: "Making labels consistent", ar: "توحيد التسميات" }, items: [
        { en: "Short rules", ar: "قواعد قصيرة", sub: { en: "with hard examples", ar: "بأمثلة صعبة" } },
        { en: "Two annotators", ar: "اتنين يسمّوا", sub: { en: "on the same sample", ar: "نفس العينة" } },
        { en: "List disagreements", ar: "احصر الخلافات", sub: { en: "with the rule each touches", ar: "مع القاعدة اللي بتخصها" } },
        { en: "Fix the rule", ar: "صلّح القاعدة", sub: { en: "then relabel", ar: "وبعدها أعد التسمية" } }
      ], caption: { en: "High agreement on a wrong rule means both annotators are consistently wrong.", ar: "اتفاق عالي على قاعدة غلط معناه إن الاتنين غلط باستمرار." } },
      { kind: "compare", title: { en: "Agreement or correctness", ar: "اتفاق ولا صحة" }, items: [
        { en: "Agreement", ar: "اتفاق", sub: { en: "two people gave the same label", ar: "اتنين ادوا نفس التسمية" } },
        { en: "Correctness", ar: "صحة", sub: { en: "the label follows the rule", ar: "التسمية على القاعدة" } }
      ], caption: { en: "Two people who agree on a wrong rule still hand you wrong labels.", ar: "اتنين متفقين على قاعدة غلط لسه بيدوك تسميات غلط." } }
    ],
    example: {
      table: {
        headers: { en: ["Result", "Images"], ar: ["النتيجة", "صور"] },
        rows: [
          [{ en: "Both annotators agreed", ar: "الاتنين اتفقوا" }, { en: "40", ar: "٤٠" }],
          [{ en: "They disagreed", ar: "اختلفوا" }, { en: "10", ar: "١٠" }],
          [{ en: "Sample size", ar: "حجم العينة" }, { en: "50", ar: "٥٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "agreed", ar: "اتفقوا" }, { en: "disagreed", ar: "اختلفوا" }],
        values: [40, 10],
        max: 50,
        axisLabel: { en: "The same 50 images", ar: "نفس الـ٥٠ صورة" }
      },
      note: { en: "Ten disagreements are ten unclear rules, so the fix is the instruction sheet, not the annotators.", ar: "١٠ خلافات معناها ١٠ قواعد غير واضحة، فالإصلاح في ورقة التعليمات مش في اللي بيسمّوا." }
    }
  },

  "Transformation and consistency": {
    figures: [
      { kind: "flow", title: { en: "Resizing safely", ar: "التحجيم بأمان" }, items: [
        { en: "Record the size", ar: "سجّل الحجم", sub: { en: "before any change", ar: "قبل أي تغيير" } },
        { en: "Find the ratio", ar: "اعرف النسبة", sub: { en: "new width over old", ar: "العرض الجديد على القديم" } },
        { en: "Scale the labels", ar: "حجّم التسميات", sub: { en: "same ratio, every coordinate", ar: "نفس النسبة لكل إحداثي" } },
        { en: "Check the bounds", ar: "افحص الحدود", sub: { en: "nothing outside the image", ar: "مفيش حاجة بره الصورة" } }
      ], caption: { en: "A box that ends beyond the new width has been scaled wrongly.", ar: "المربع اللي بينتهي بعد العرض الجديد اتحجّم غلط." } },
      { kind: "compare", title: { en: "Pixels or fractions", ar: "بكسل ولا كسور" }, items: [
        { en: "Pixel coordinates", ar: "إحداثيات بكسل", sub: { en: "must be rescaled by hand", ar: "لازم تتحجّم بالإيد" } },
        { en: "Normalised fractions", ar: "كسور من الحجم", sub: { en: "survive a resize unchanged", ar: "بتفضل زي ما هي بعد التحجيم" } }
      ], caption: { en: "Storing a fraction of the size removes the rescaling step altogether.", ar: "تخزين كسر من الحجم بيشيل خطوة التحجيم خلاص." } }
    ],
    example: {
      table: {
        headers: { en: ["Before", "After (ratio 0.5)"], ar: ["قبل", "بعد (نسبة ٠٫٥)"] },
        rows: [
          [{ en: "Image width 1000 px", ar: "عرض الصورة ١٠٠٠ بكسل" }, { en: "500 px", ar: "٥٠٠ بكسل" }],
          [{ en: "Box starts at x = 200", ar: "المربع يبدأ عند ٢٠٠" }, { en: "x = 100", ar: "١٠٠" }],
          [{ en: "Box ends at x = 460", ar: "المربع ينتهي عند ٤٦٠" }, { en: "x = 230", ar: "٢٣٠" }],
          [{ en: "Box width 260", ar: "عرض المربع ٢٦٠" }, { en: "130", ar: "١٣٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "image before", ar: "الصورة قبل" }, { en: "image after", ar: "الصورة بعد" }, { en: "box before", ar: "المربع قبل" }, { en: "box after", ar: "المربع بعد" }],
        values: [1000, 500, 260, 130],
        max: 1050,
        axisLabel: { en: "Width in pixels", ar: "العرض بالبكسل" }
      },
      note: { en: "Both the image and the box were halved, so the box still sits on the same object after the resize.", ar: "الصورة والمربع اتصفّوا، فالمربع لسه على نفس الجسم بعد التحجيم." }
    }
  },

  "Annotation projects": {
    figures: [
      { kind: "flow", title: { en: "Running a project", ar: "إدارة مشروع" }, items: [
        { en: "Fix the classes", ar: "ثبّت الكلاسات", sub: { en: "with the person who uses them", ar: "مع اللي هيستخدمها" } },
        { en: "Write the rules", ar: "اكتب القواعد", sub: { en: "with hard examples", ar: "بأمثلة صعبة" } },
        { en: "Pilot", ar: "عينة تجريبية", sub: { en: "review before the batch", ar: "راجع قبل الدفعة" } },
        { en: "Full batch", ar: "الدفعة الكاملة", sub: { en: "then sample the output", ar: "وبعدها عيّن من الناتج" } }
      ], caption: { en: "Merging two confused classes early saves relabelling thousands of items later.", ar: "دمج كلاسين متلخبطين بدري بيوفر إعادة تسمية آلاف العناصر بعدين." } },
      { kind: "compare", title: { en: "Pilot or batch first", ar: "العينة ولا الدفعة الأول" }, items: [
        { en: "Pilot first", ar: "العينة الأول", sub: { en: "100 images reviewed", ar: "١٠٠ صورة تتراجع" } },
        { en: "Batch first", ar: "الدفعة الأول", sub: { en: "a wrong rule at full scale", ar: "قاعدة غلط على كل المقاس" } }
      ], caption: { en: "The delivered folder holds the images, the labels and the guidelines together.", ar: "المجلد المسلَّم فيه الصور والتسميات والتعليمات مع بعض." } }
    ],
    example: {
      table: {
        headers: { en: ["Stage", "Images"], ar: ["المرحلة", "صور"] },
        rows: [
          [{ en: "Pilot", ar: "العينة" }, { en: "100", ar: "١٠٠" }],
          [{ en: "Classes confused in the pilot", ar: "كلاسات اتلخبطت في العينة" }, { en: "2", ar: "٢" }],
          [{ en: "Full batch after the fix", ar: "الدفعة الكاملة بعد الإصلاح" }, { en: "5,000", ar: "٥٠٠٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "pilot", ar: "العينة" }, { en: "full batch", ar: "الدفعة" }],
        values: [100, 5000],
        max: 5200,
        axisLabel: { en: "Images at each stage", ar: "صور في كل مرحلة" }
      },
      note: { en: "A hundred images exposed the problem; finding it after five thousand would have cost fifty times the relabelling.", ar: "١٠٠ صورة كشفت المشكلة؛ اكتشافها بعد ٥٠٠٠ كان هيكلف ٥٠ ضعف في إعادة التسمية." }
    }
  },

  "AI system metrics": {
    figures: [
      { kind: "compare", title: { en: "Three different questions", ar: "تلات أسئلة مختلفة" }, items: [
        { en: "Speed", ar: "السرعة", sub: { en: "response time in ms", ar: "وقت الرد بالمللي" } },
        { en: "Reliability", ar: "الاعتمادية", sub: { en: "share of failed requests", ar: "نسبة الطلبات الفاشلة" } },
        { en: "Quality", ar: "الجودة", sub: { en: "accuracy on live samples", ar: "الدقة على عينات حقيقية" } }
      ], caption: { en: "A model can answer fast and still be wrong, so speed proves nothing about quality.", ar: "الموديل ممكن يرد بسرعة ويبقى غلط، فالسرعة مبتثبتش حاجة عن الجودة." } },
      { kind: "flow", title: { en: "From baseline to alert", ar: "من خط الأساس للتنبيه" }, items: [
        { en: "Baseline", ar: "خط الأساس", sub: { en: "recorded while healthy", ar: "مسجل وهو سليم" } },
        { en: "Threshold", ar: "الحد", sub: { en: "three times the baseline", ar: "تلات أضعاف الأساس" } },
        { en: "Alert", ar: "تنبيه", sub: { en: "instead of watching dashboards", ar: "بدل مراقبة الشاشات" } },
        { en: "Cause", ar: "السبب", sub: { en: "found before changing anything", ar: "يتلاقى قبل تغيير أي حاجة" } }
      ], caption: { en: "A threshold turns a dashboard nobody watches into a message somebody reads.", ar: "الحد بيحول شاشة محدش بيبصلها لرسالة حد بيقراها." } }
    ],
    example: {
      table: {
        headers: { en: ["Metric", "Value"], ar: ["المؤشر", "القيمة"] },
        rows: [
          [{ en: "Response time", ar: "وقت الرد" }, { en: "240 ms", ar: "٢٤٠ مللي" }],
          [{ en: "Error rate, baseline", ar: "معدل الأخطاء، الأساس" }, { en: "12 per 1,000", ar: "١٢ في ١٠٠٠" }],
          [{ en: "Alert threshold", ar: "حد التنبيه" }, { en: "36 per 1,000", ar: "٣٦ في ١٠٠٠" }],
          [{ en: "Accuracy on live samples", ar: "الدقة على عينات حقيقية" }, { en: "91%", ar: "٩١٪" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "baseline", ar: "الأساس" }, { en: "alert", ar: "التنبيه" }],
        values: [12, 36],
        max: 40,
        axisLabel: { en: "Errors per 1,000 requests", ar: "أخطاء في كل ١٠٠٠ طلب" }
      },
      note: { en: "The alert fires at three times the baseline, which is early enough to catch a regression before users report it.", ar: "التنبيه بيضرب عند تلات أضعاف الأساس، وده بدري كفاية تلاقي التراجع قبل ما المستخدمين يشتكوا." }
    }
  },

  "Performance monitoring tools": {
    figures: [
      { kind: "compare", title: { en: "When, what, where", ar: "إمتى، إيه، فين" }, items: [
        { en: "Metrics", ar: "المؤشرات", sub: { en: "tell you when it changed", ar: "بتقول إمتى اتغير" } },
        { en: "Logs", ar: "السجلات", sub: { en: "tell you what happened", ar: "بتقول إيه اللي حصل" } },
        { en: "Traces", ar: "التتبعات", sub: { en: "tell you where the time went", ar: "بتقول الوقت راح فين" } }
      ], caption: { en: "Without the trace, a fix is a guess about which step to change.", ar: "من غير التتبع، الإصلاح يبقى تخمين في الخطوة اللي تتغير." } },
      { kind: "flow", title: { en: "Following one slow request", ar: "تتبع طلب بطيء" }, items: [
        { en: "Notice", ar: "لاحظ", sub: { en: "response time doubles at 14:00", ar: "وقت الرد اتضاعف الساعة ٢" } },
        { en: "Read the logs", ar: "اقرا السجلات", sub: { en: "timeouts on the database", ar: "مهلات في قاعدة البيانات" } },
        { en: "Follow the trace", ar: "اتبع التتبع", sub: { en: "90% waiting on one call", ar: "٩٠٪ مستني نداء واحد" } },
        { en: "Fix and watch", ar: "اصلح وراقب", sub: { en: "the same metric recovers", ar: "نفس المؤشر يرجع" } }
      ], caption: { en: "The trace names the step, so the fix lands where the time was spent.", ar: "التتبع بيسمي الخطوة، فالإصلاح بيقع مكان ما الوقت اتصرف." } }
    ],
    example: {
      table: {
        headers: { en: ["Step in the request", "Share of the time"], ar: ["الخطوة في الطلب", "نصيبها من الوقت"] },
        rows: [
          [{ en: "Database call", ar: "نداء قاعدة البيانات" }, { en: "90%", ar: "٩٠٪" }],
          [{ en: "Everything else", ar: "الباقي" }, { en: "10%", ar: "١٠٪" }],
          [{ en: "Response time at 14:00", ar: "وقت الرد الساعة ٢" }, { en: "double the baseline", ar: "ضعف الأساس" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "database", ar: "قاعدة البيانات" }, { en: "other steps", ar: "خطوات تانية" }],
        values: [90, 10],
        max: 100,
        axisLabel: { en: "Share of one slow request", ar: "نصيب خطوة من طلب بطيء" }
      },
      note: { en: "Nine tenths of the request sat in one database call, which is where the index was needed.", ar: "تسعة أعشار الطلب قعدوا في نداء واحد لقاعدة البيانات، وهناك كان محتاج الفهرس." }
    }
  },

  "User activity and database health": {
    figures: [
      { kind: "flow", title: { en: "From peak to cause", ar: "من الذروة للسبب" }, items: [
        { en: "Group by hour", ar: "جمّع بالساعة", sub: { en: "find the peak", ar: "لاقي الذروة" } },
        { en: "Compare", ar: "قارن", sub: { en: "peak hours with query time", ar: "ساعات الذروة مع وقت الاستعلام" } },
        { en: "Find the query", ar: "لاقي الاستعلام", sub: { en: "the one that slows under load", ar: "اللي بيبطأ تحت الحمل" } },
        { en: "Change one thing", ar: "غير حاجة واحدة", sub: { en: "then measure again", ar: "وقيس تاني" } }
      ], caption: { en: "Two events happening together is a lead, not proof of a cause.", ar: "حدثين حاصلين مع بعض يبقوا خيط، مش دليل على سبب." } },
      { kind: "compare", title: { en: "Related in time", ar: "مرتبط في الوقت" }, items: [
        { en: "Peak at 10:00 to 12:00", ar: "ذروة من ١٠ لـ١٢", sub: { en: "requests at their highest", ar: "أعلى عدد طلبات" } },
        { en: "Query time rises then", ar: "وقت الاستعلام بيزيد", sub: { en: "same window, not a cause yet", ar: "نفس الفترة، مش سبب لسه" } }
      ], caption: { en: "The slow query log names the statement that scans a large table.", ar: "سجل الاستعلامات البطيئة بيسمي الاستعلام اللي بيمسح جدول كبير." } }
    ],
    example: {
      table: {
        headers: { en: ["Hour", "Requests"], ar: ["الساعة", "الطلبات"] },
        rows: [
          [{ en: "08:00", ar: "٨" }, { en: "400", ar: "٤٠٠" }],
          [{ en: "10:00", ar: "١٠" }, { en: "1,800", ar: "١٨٠٠" }],
          [{ en: "12:00", ar: "١٢" }, { en: "1,200", ar: "١٢٠٠" }],
          [{ en: "14:00", ar: "٢" }, { en: "600", ar: "٦٠٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "08:00", ar: "٨:٠٠" }, { en: "10:00", ar: "١٠:٠٠" }, { en: "12:00", ar: "١٢:٠٠" }, { en: "14:00", ar: "٢:٠٠" }],
        values: [400, 1800, 1200, 600],
        max: 2000,
        highlight: { value: 1800, label: { en: "Peak 1,800", ar: "الذروة" } },
        axisLabel: { en: "Requests per hour", ar: "طلبات في الساعة" }
      },
      note: { en: "The peak hour carries four times the quiet hour, and the slow report query runs inside that same window.", ar: "ساعة الذروة فيها ٤ أضعاف الساعة الهادية، واستعلام التقرير البطيء بيشتغل في نفس الفترة." }
    }
  },

  "Backup restoration and optimization": {
    figures: [
      { kind: "flow", title: { en: "Proving a backup", ar: "إثبات النسخة" }, items: [
        { en: "Schedule", ar: "جدولة", sub: { en: "nightly at 02:00", ar: "كل ليلة الساعة ٢" } },
        { en: "Separate place", ar: "مكان منفصل", sub: { en: "off the database server", ar: "بره سيرفر قاعدة البيانات" } },
        { en: "Restore", ar: "استرجع", sub: { en: "into a training copy", ar: "في نسخة تدريب" } },
        { en: "Check", ar: "افحص", sub: { en: "row counts and a few values", ar: "عدد السطور وشوية قيم" } }
      ], caption: { en: "A change that is not measured cannot be shown to have helped.", ar: "التغيير اللي مش مقيس مينفعش تثبت إنه ساعد." } },
      { kind: "compare", title: { en: "Backup or restore", ar: "نسخة ولا استرجاع" }, items: [
        { en: "Backup taken", ar: "نسخة اتاخدت", sub: { en: "an untested assumption", ar: "افتراض مش متجرب" } },
        { en: "Restore tested", ar: "استرجاع اتجرب", sub: { en: "a backup you can trust", ar: "نسخة ينفع تتوثق بيها" } }
      ], caption: { en: "The restore test rebuilds yesterday's copy and compares the order count.", ar: "اختبار الاسترجاع بيعيد بناء نسخة إمبارح ويقارن عدد الطلبات." } }
    ],
    example: {
      table: {
        headers: { en: ["Measure", "Before", "After"], ar: ["القياس", "قبل", "بعد"] },
        rows: [
          [{ en: "Report query", ar: "استعلام التقرير" }, { en: "4 s", ar: "٤ ثواني" }, { en: "0.4 s", ar: "٠٫٤ ثانية" }],
          [{ en: "Orders restored", ar: "طلبات اتسترجعت" }, { en: "1,200", ar: "١٢٠٠" }, { en: "1,200", ar: "١٢٠٠" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "before", ar: "قبل" }, { en: "after", ar: "بعد" }],
        values: [4, 0.4],
        max: 4.5,
        axisLabel: { en: "Report query time in seconds", ar: "وقت استعلام التقرير بالثواني" }
      },
      note: { en: "The index took the query from 4 seconds to 0.4 on the same data, and the restored copy still holds all 1,200 orders.", ar: "الفهرس نزّل الاستعلام من ٤ ثواني لـ٠٫٤ على نفس البيانات، والنسخة المسترجعة لسه فيها كل الـ١٢٠٠ طلب." }
    }
  },

  "System updates testing verification": {
    figures: [
      { kind: "flow", title: { en: "Shipping an update", ar: "إطلاق تحديث" }, items: [
        { en: "Staging", ar: "بيئة تجريب", sub: { en: "a copy of the real structure", ar: "نسخة من التركيبة الحقيقية" } },
        { en: "Regression", ar: "اختبارات الرجوع", sub: { en: "the old features still work", ar: "القديم لسه شغال" } },
        { en: "Watch metrics", ar: "راقب المؤشرات", sub: { en: "first minutes and hours", ar: "أول دقايق وساعات" } },
        { en: "Rollback", ar: "الرجوع", sub: { en: "exact steps and version", ar: "خطوات محددة ونسخة" } }
      ], caption: { en: "Without a rollback plan a bad release turns into a long outage.", ar: "من غير خطة رجوع الإصدار الوحش بيبقى انقطاع طويل." } },
      { kind: "compare", title: { en: "Where the update runs first", ar: "التحديث بيشتغل فين الأول" }, items: [
        { en: "Staging copy", ar: "نسخة تجريب", sub: { en: "nobody depends on it", ar: "محدش بيعتمد عليها" } },
        { en: "Production", ar: "الإنتاج", sub: { en: "every mistake is public", ar: "أي غلطة بتبان للناس" } }
      ], caption: { en: "Regression tests check that login, saving and reports still work after the change.", ar: "اختبارات الرجوع بتتأكد إن الدخول والحفظ والتقارير لسه شغالين بعد التغيير." } }
    ],
    example: {
      table: {
        headers: { en: ["Check after the update", "Result"], ar: ["الفحص بعد التحديث", "النتيجة"] },
        rows: [
          [{ en: "Login", ar: "الدخول" }, { en: "works", ar: "شغال" }],
          [{ en: "Saving a record", ar: "حفظ سجل" }, { en: "works", ar: "شغال" }],
          [{ en: "Running a report", ar: "تشغيل تقرير" }, { en: "works", ar: "شغال" }],
          [{ en: "Error rate", ar: "معدل الأخطاء" }, { en: "1.1% vs 1.2% baseline", ar: "١٫١٪ مقابل ١٫٢٪" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "login", ar: "الدخول" }, { en: "save", ar: "الحفظ" }, { en: "report", ar: "التقرير" }],
        values: [1, 1, 1],
        max: 1,
        axisLabel: { en: "Checks that passed after the update", ar: "فحوص نجحت بعد التحديث" }
      },
      note: { en: "All three old checks pass and the error rate stayed under the baseline, which is the evidence that the update did not break what worked.", ar: "التلات فحوص القديمة نجحت ومعدل الأخطاء فضل تحت الأساس، وده الدليل إن التحديث مكسرش اللي كان شغال." }
    }
  },

  "User feedback": {
    figures: [
      { kind: "compare", title: { en: "Two measures", ar: "مقياسين" }, items: [
        { en: "Frequency", ar: "التكرار", sub: { en: "how many users are affected", ar: "كام مستخدم متأثر" } },
        { en: "Severity", ar: "الخطورة", sub: { en: "how badly it hurts", ar: "بيأذي قد إيه" } }
      ], caption: { en: "One data-loss report can outrank many cosmetic requests.", ar: "تقرير واحد عن ضياع بيانات ممكن يتقدم على طلبات شكلية كتير." } },
      { kind: "flow", title: { en: "Turning notes into fixes", ar: "من الملاحظات لإصلاح" }, items: [
        { en: "Collect", ar: "اجمع", sub: { en: "without exposing personal data", ar: "من غير كشف بيانات شخصية" } },
        { en: "Group", ar: "جمّع", sub: { en: "into themes", ar: "في موضوعات" } },
        { en: "Rank", ar: "رتّب", sub: { en: "by frequency and harm", ar: "بالتكرار والضرر" } },
        { en: "Check back", ar: "ارجع اسأل", sub: { en: "the same users", ar: "نفس المستخدمين" } }
      ], caption: { en: "The fix is not finished until the person who reported it confirms it.", ar: "الإصلاح مبيخلصش غير لما اللي بلّغ يأكد." } }
    ],
    example: {
      table: {
        headers: { en: ["Report", "Users", "Severity"], ar: ["التقرير", "مستخدمين", "الخطورة"] },
        rows: [
          [{ en: "Broken button", ar: "زرار مش شغال" }, { en: "12", ar: "١٢" }, { en: "low", ar: "منخفضة" }],
          [{ en: "Save deletes data", ar: "الحفظ بيمسح بيانات" }, { en: "1", ar: "١" }, { en: "high", ar: "عالية" }],
          [{ en: "Cosmetic change", ar: "تغيير شكلي" }, { en: "8", ar: "٨" }, { en: "low", ar: "منخفضة" }]
        ]
      },
      chart: {
        kind: "bar",
        labels: [{ en: "broken button", ar: "زرار" }, { en: "data loss", ar: "ضياع بيانات" }, { en: "cosmetic", ar: "شكلي" }],
        values: [12, 1, 8],
        max: 14,
        highlight: { value: 1, label: { en: "Fixed first", ar: "بيتصلح الأول" } },
        axisLabel: { en: "Users who reported each issue", ar: "مستخدمين بلّغوا عن كل مشكلة" }
      },
      note: { en: "The shortest bar is fixed first because a lost record costs more than a button that looks wrong.", ar: "أقصر عمود بيتصلح الأول لأن سجل ضايع أغلى من زرار شكله غلط." }
    }
  }
};
