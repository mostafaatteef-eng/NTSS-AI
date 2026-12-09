/* Original English learning summaries; academic review pending. */
const BILINGUAL_LESSONS = [
  [
    "أنظمة الحاسب",
    "A computer receives input, processes it, stores information and produces output. RAM is temporary working memory; storage keeps files.",
    "A bit has two possible values, 0 and 1. Eight bits form a byte.",
    "13 = 8 + 4 + 1 = 1101 in binary.",
    "Input, processing, memory and output have distinct roles."
  ],
  [
    "أساسيات بايثون والتحكم في التدفق",
    "A variable is a name that refers to a value. Conditions choose a path and loops repeat instructions.",
    "Python uses indentation to group instructions. The range function excludes its stop value.",
    "for i in range(3): print(i) prints 0, 1, 2.",
    "Variables hold references to values; conditions choose; loops repeat."
  ],
  [
    "الدوال وتصحيح الأخطاء",
    "A function groups instructions into a reusable task. Debugging means finding and fixing errors.",
    "Parameters receive inputs; return sends a value back to the caller.",
    "def square(x): return x*x — square(4) returns 16.",
    "Printing a value is not the same as returning it."
  ],
  [
    "مكتبات ووحدات بايثون",
    "A module is an importable unit of code. Libraries provide reusable tools.",
    "Import a module, then call its functions using the appropriate name.",
    "import math; math.sqrt(25) returns 5.0.",
    "Reuse tested functions and check library availability."
  ],
  [
    "لبنات البيانات الأساسية",
    "A list stores ordered elements. A dictionary maps keys to values.",
    "List positions start at zero; dictionary keys identify values.",
    "scores=[70,90,80]; scores[1] is 90.",
    "Choose a structure based on how you need to access data."
  ],
  [
    "إدارة البيانات والمخاطر",
    "Validate inputs, handle expected errors and protect sensitive data.",
    "Use try and except for specific exceptions. Validation checks whether input meets a rule.",
    "int('abc') raises ValueError; catch it and explain the problem.",
    "Do not silently ignore errors or collect unnecessary personal data."
  ],
  [
    "أساسيات البرمجة كائنية التوجه",
    "A class describes data and behavior. An object is an instance of a class.",
    "Attributes represent state; methods describe behavior. self refers to the current instance.",
    "class Product: pass; p=Product() creates an instance.",
    "A class is a definition, not an individual object."
  ],
  [
    "مبادئ البرمجة كائنية التوجه",
    "Inheritance lets a subclass reuse behavior. Polymorphism allows different objects to implement a shared interface.",
    "A subclass can override a method to provide its own behavior.",
    "A Sensor subclass can implement read differently from Device.",
    "Inheritance and overriding are different but related ideas."
  ],
  [
    "تطوير المشروعات",
    "Define the problem, design a solution, implement it, test it and document it.",
    "Decide what inputs are valid and what outputs are expected before coding.",
    "A grade-average program should handle both [60,80] and an empty list.",
    "Test normal, boundary and invalid inputs."
  ],
  [
    "الاحتمالات والإحصاء",
    "Probability measures how likely an event is. Statistics helps describe and interpret data.",
    "Probabilities range from zero to one inclusive; equally likely outcomes can be counted.",
    "A fair die has three even faces out of six, so P(even)=0.5.",
    "Experimental and theoretical probabilities can differ."
  ],
  [
    "أساسيات إكسل",
    "A spreadsheet organizes data into cells, rows and columns.",
    "A formula starts with = and can refer to cells. A relative reference changes when copied.",
    "=AVERAGE(A1:A3) gives 20 for values 12, 18 and 30.",
    "Formulas recalculate when referenced values change."
  ],
  [
    "المنطق ونظرية المجموعات",
    "Sets contain distinct elements. Boolean logic operates on true and false values.",
    "Union combines elements; intersection keeps shared elements. AND requires both conditions.",
    "A={1,2} and B={2,3}; intersection={2}; union={1,2,3}.",
    "OR and XOR are not the same operation."
  ],
  [
    "الجبر الخطي",
    "A vector is an ordered collection of numbers. A matrix arranges numbers in rows and columns.",
    "Addition requires matching dimensions. Matrix multiplication has different dimension rules.",
    "[1,2]+[3,4]=[4,6]; the dot product is 11.",
    "Check dimensions before choosing an operation."
  ],
  [
    "التفاضل والتكامل للذكاء الاصطناعي",
    "A derivative describes the instantaneous rate of change of a function.",
    "The derivative of x squared is 2x. Its sign indicates the slope direction.",
    "For f(x)=x², the slope at x=3 is 6.",
    "A zero derivative does not always mean a minimum."
  ],
  [
    "الانحدار التدريجي",
    "Gradient descent updates parameters to reduce a loss function.",
    "Subtract the learning rate multiplied by the gradient from the current parameter.",
    "For f(w)=w², w=5 and rate=0.1, the next w is 4 and loss falls from 25 to 16.",
    "A very large learning rate may cause divergence."
  ],
  [
    "تصوير البيانات باستخدام إكسل",
    "Charts help turn tables into visual comparisons.",
    "Use bars for categories, lines for time trends and suitable labels for units.",
    "Compare sales of 20, 40 and 30 with three bars.",
    "Select a chart to answer a specific question."
  ],
  [
    "التصوير المتقدم للبيانات",
    "Different visualizations answer different questions.",
    "A scatter plot shows pairs of numeric values; a histogram groups numerical values into intervals.",
    "Plot training hours against grades to explore an association.",
    "A visible association does not establish causation."
  ],
  [
    "سرد القصص بالبيانات باستخدام بايثون",
    "Data storytelling connects a question, visual evidence and a clear conclusion.",
    "Clean data, choose a chart and describe what the evidence supports.",
    "Production of 100,120,90 shows a rise followed by a fall.",
    "Do not claim a cause without additional evidence."
  ],
  [
    "البرمجة النصية ببايثون",
    "A script automates a defined sequence of tasks.",
    "Identify inputs, processing steps and outputs; handle errors and preserve original data.",
    "Read a sales file, calculate totals and write a separate report.",
    "Automation still requires verification."
  ],
  [
    "معالجة الملفات",
    "File modes determine whether you read, replace or append content.",
    "In Python, r reads, w writes and may truncate, and a appends. with closes the file automatically.",
    "Open a training file in append mode to add a new line.",
    "Do not use write mode on important original files without care."
  ],
  [
    "التعبيرات النمطية",
    "A regular expression describes a pattern in text.",
    "Character classes match a set of characters; quantifiers specify repetition.",
    "[0-9]+ matches 12 and 45 in 'A12 B45'.",
    "Regex engines differ in some features."
  ],
  [
    "المعالجة المسبقة للبيانات",
    "Prepare data by checking missing values, duplicates, types and formats.",
    "Choose cleaning rules based on the meaning of the records.",
    "For prices 20, missing, 30, the mean of observed values is 25.",
    "A missing value is not automatically zero."
  ],
  [
    "تقسيم البرامج والاستدعاء الذاتي والفرز",
    "Modularity divides code into reusable units. Recursion solves smaller versions of a problem.",
    "Recursion needs a base case and progress toward it. Sorting rearranges values by a rule.",
    "factorial(3)=3×2×1=6; sorted([3,1,2]) gives [1,2,3].",
    "Without a base case, recursion can exceed the call-depth limit."
  ],
  [
    "معالجة الأخطاء",
    "Handle expected exceptions and use tests to diagnose failures.",
    "Distinguish syntax errors, runtime errors and incorrect logic.",
    "Dividing by zero raises ZeroDivisionError in ordinary Python numeric division.",
    "Handle specific errors rather than hiding every exception."
  ],
  [
    "نمذجة البيانات",
    "A data model describes entities, attributes and relationships.",
    "Cardinality describes how many instances may be related.",
    "A customer can have multiple orders in a typical sales system.",
    "Relationships depend on business rules."
  ],
  [
    "تطبيع قواعد البيانات",
    "Normalization organizes relational data to reduce redundancy and anomalies.",
    "Separate facts according to functional dependencies and keys.",
    "Store a customer address in Customers and refer to the customer from Orders.",
    "Splitting tables randomly is not normalization."
  ],
  [
    "مخططات قواعد البيانات",
    "A schema defines tables, columns, data types and constraints.",
    "Constraints protect rules: primary keys identify rows and CHECK can restrict values.",
    "A price column can use CHECK(price >= 0).",
    "Data types alone cannot express every business rule."
  ],
  [
    "مفاتيح قواعد البيانات",
    "A primary key uniquely identifies a row; a foreign key references a valid key.",
    "A composite key contains more than one column.",
    "Enrollment can use (student_id, course_id) as a composite key.",
    "Foreign keys may repeat in a one-to-many relationship."
  ],
  [
    "التطبيع المتقدم",
    "A functional dependency X→Y means X determines Y.",
    "Analyze dependencies and candidate keys before decomposing tables.",
    "StudentID determines DepartmentID, which determines DepartmentName.",
    "Do not infer a dependency solely from a small sample."
  ],
  [
    "لغة SQL عمليًا",
    "SQL retrieves and manipulates relational data.",
    "SELECT specifies output, WHERE filters rows and ORDER BY sorts results.",
    "SELECT * FROM students WHERE score >= 80;",
    "WHERE filters rows before grouping; HAVING filters groups."
  ],
  [
    "التصميم المتقدم لقواعد البيانات",
    "Design tables and relationships to represent business rules and preserve integrity.",
    "A junction table represents many-to-many relationships.",
    "Enrollment connects Students and Courses with foreign keys.",
    "Test how updates and deletions affect related records."
  ],
  [
    "الفهارس وإلغاء التطبيع",
    "An index can speed up access but adds storage and maintenance costs.",
    "Denormalization may improve selected reads while increasing redundancy.",
    "Test an index on a frequently filtered customer_id column.",
    "Measure query plans and performance before making changes."
  ],
  [
    "لغة SQL المتقدمة",
    "JOIN combines rows using a relationship condition.",
    "INNER JOIN keeps matches; LEFT JOIN also keeps unmatched left rows.",
    "Customers LEFT JOIN Orders returns customers even if they have no order.",
    "Stored procedure syntax and availability depend on the database engine."
  ],
  [
    "العروض والمشغلات",
    "A view defines a query-based representation. A trigger reacts to a specified database event.",
    "Use views to simplify access and triggers for appropriate event-driven actions.",
    "A completed-orders view filters rows whose status is done.",
    "A view and a trigger serve different purposes."
  ],
  [
    "أمان قواعد البيانات",
    "Authentication verifies identity. Authorization determines permitted actions.",
    "Encryption protects data confidentiality; least privilege limits access.",
    "A reporting account may only need SELECT permissions.",
    "Password hashing and encryption are not interchangeable."
  ],
  [
    "مراقبة وإدارة قواعد البيانات",
    "Monitor query performance, capacity, connections and audit events.",
    "Audit logs support investigation; backups support recovery.",
    "Compare query plans and logs before changing an index.",
    "A backup should be tested through restoration."
  ],
  [
    "الإحصاء الوصفي والاستدلالي",
    "Descriptive statistics summarizes observed data. Inferential statistics draws conclusions about a population from a sample.",
    "A population is the full group of interest. A sample is a subset.",
    "The mean of 10,12,14 is 12. Estimating a population mean adds uncertainty.",
    "A biased sample can lead to misleading inference."
  ],
  [
    "التوزيعات الاحتمالية",
    "A random variable assigns numbers to outcomes. It may be discrete or continuous.",
    "A PMF assigns probabilities to discrete values. A PDF represents continuous density.",
    "For a fair die, each face has probability 1/6 and all six probabilities sum to one.",
    "For a continuous variable, probability at one exact point is zero."
  ],
  [
    "اختبار الفرضيات",
    "A hypothesis test evaluates sample evidence against a null hypothesis.",
    "Choose a test and significance level based on assumptions and study design.",
    "With mean 96, null mean 100, population SD 10 and n=25, Z=-2.",
    "A p-value is not the probability that the null hypothesis is true."
  ],
  [
    "تحليل التباين والارتباط والانحدار",
    "ANOVA tests equality of group means. Correlation measures association; regression models a relationship.",
    "ANOVA compares variation between and within groups; regression can estimate an outcome.",
    "For ŷ=10+2x, x=3 gives a predicted value of 16.",
    "Association is not proof of causation."
  ],
  [
    "الاختبارات اللامعلمية والتحليل متعدد المتغيرات والاستدلال البايزي",
    "Nonparametric methods suit certain data and assumptions. Multivariate methods analyze multiple variables. Bayesian inference updates probabilities with evidence.",
    "Prior probability is updated using likelihood to obtain a posterior probability.",
    "Prior 0.2, likelihood 0.8 versus 0.1: posterior = 0.16/0.24 ≈ 0.667.",
    "Nonparametric tests still have assumptions."
  ],
  [
    "دراسات حالة للتحليل الإحصائي",
    "Begin with a practical question, collect suitable data and choose an appropriate method.",
    "Check assumptions, interpret uncertainty and assess practical importance.",
    "Compare two independent production lines using a suitable test such as Welch's t-test.",
    "Statistical significance does not necessarily imply practical importance."
  ],
  [
    "مصادر البيانات",
    "Data sourcing begins with a clear goal and suitable sources.",
    "Check licensing, representation, bias, quality and privacy before collecting data.",
    "Collect diverse product images for defect detection under permitted conditions.",
    "Publicly accessible data is not necessarily freely licensed."
  ],
  [
    "توسيم البيانات",
    "Data annotation attaches labels or other information to data for a defined task.",
    "Image classification labels an image; object detection uses locations and classes.",
    "Draw a bounding box around a visible product defect and assign its class.",
    "Labels need clear rules and quality review."
  ],
  [
    "أدوات توسيم البيانات",
    "Annotation tools record classes and positions in specific export formats.",
    "Bounding box formats differ: corner coordinates and center coordinates are not interchangeable.",
    "For a 100×100 image, x=10,y=20,w=30,h=40 gives normalized center (0.25,0.40).",
    "Document the coordinate system and export format."
  ],
  [
    "جودة توسيم البيانات",
    "Annotation quality depends on accurate and consistent application of guidelines.",
    "Inter-annotator agreement describes consistency between annotators.",
    "If annotators agree on 18 of 20 items, raw agreement is 90%.",
    "Raw agreement does not account for chance agreement."
  ],
  [
    "تحويل البيانات واتساق الوسوم",
    "Transformations must preserve alignment between data and labels.",
    "Resizing an image requires consistent coordinate transformations.",
    "Doubling image dimensions changes box (10,20,30,40) to (20,40,60,80).",
    "Cropping and rotation require different transformations."
  ],
  [
    "مشروعات توسيم البيانات",
    "Define the objective, labels, guidelines, review process and delivery format.",
    "Run a pilot annotation task and resolve ambiguous cases before scaling.",
    "Create normal and defect labels, review a sample and document quality.",
    "Keep evaluation data separate from training decisions."
  ],
  [
    "مؤشرات أنظمة الذكاء الاصطناعي",
    "Monitoring measures system health and model performance after deployment.",
    "Metrics include latency, error rate and resource use.",
    "20 failed requests out of 1000 gives a 2% error rate.",
    "Model accuracy alone does not describe system health."
  ],
  [
    "أدوات مراقبة الأداء",
    "Metrics summarize measurements, logs record events and traces follow requests.",
    "Compare these signals to investigate an observed problem.",
    "High latency can be investigated using request traces and resource metrics.",
    "An alert is evidence of a symptom, not necessarily its cause."
  ],
  [
    "نشاط المستخدم وصحة قواعد البيانات",
    "Aggregated activity data helps identify peak load and performance problems.",
    "Compare request counts with latency, database connections and resources.",
    "Request counts of 100,300,150 show a peak in the second period.",
    "Protect user privacy and avoid logging secrets."
  ],
  [
    "النسخ الاحتياطي والاستعادة والتحسين",
    "Backups support recovery; query optimization improves measured performance.",
    "Test restoration in a separate environment and inspect query plans.",
    "Restore a training backup, verify row counts and run functional checks.",
    "Creating a backup does not prove it can be restored."
  ],
  [
    "تحديث الأنظمة والاختبار والتحقق",
    "A system update should be tested before deployment and monitored afterward.",
    "Regression testing checks existing behavior; rollback restores a safe state when feasible.",
    "Test an existing feature before and after a training update.",
    "Database compatibility matters when planning rollback."
  ],
  [
    "ملاحظات المستخدمين",
    "User feedback helps identify problems and improvement opportunities.",
    "Classify feedback by severity, impact, frequency and risk.",
    "One data-loss report may deserve higher priority than many cosmetic requests.",
    "Frequency alone does not determine priority."
  ]
];
