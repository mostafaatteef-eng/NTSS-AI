# EBDA AI Academy

منصة تعليمية للطلاب دون تسجيل دخول — الصفوف الثلاثة، الفصل الدراسي الأول.

## التشغيل

```bash
python -m http.server 8000
```
افتح http://localhost:8000. استخدم HTTP/HTTPS لتشغيل Web Workers. الوظائف الأساسية تعمل محليًا؛ معامل Python وSQLite تحتاج اتصالًا لتحميل المحركات من jsDelivr.

## GitHub Pages

1. أنشئ مستودعًا جديدًا وارفع **محتويات هذا المجلد** إلى جذر المستودع.
2. Settings → Pages → Build and deployment → Deploy from a branch.
3. اختر main و / (root) ثم Save. استخدم عنوان Pages الذي يظهر بعد اكتمال النشر.
4. قبل النشر العام، احصل على إذن استخدام شعار المدرسة والمحتوى والمراجع التعليمية. لا ترفع ملفات الكتب أو الإجابات السرية.

## Structure

- `index.html` — interface, navigation, local progress, quizzes, base labs.
- `data.js` — 9 units, 54 lesson summaries and original practice questions, references and embedded logo.
- `lesson-details.js` — original supplemental explanations, concept flows and reflection prompts for 54 sessions.
- `labs-extra.js` — 7 additional lab interfaces and logic.
- `python-worker.js`, `sql-worker.js` — browser-based runtime execution, termination timeouts.
- `.nojekyll` — static GitHub Pages support.

## Scope and limits

54 sessions contain concise original explanations and references to source pages, not complete digitizations of the books. The full question banks, academic approval, full bilingual UI, full PWA/offline caching, AI tutor and comprehensive practical assessment are not included. The SQL lab uses SQLite, not the entire database dialect in the course. Browser-side workers are not hardened security sandboxes; do not use private data or host alongside sensitive same-origin applications. Progress/notes are saved in browser storage; clearing browser data removes them. Backup and restore are available. No server, database, login or tracking scripts are required. External runtime CDN requests are made only when a runtime lab is executed.

## References

- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Pyodide](https://pyodide.org/)
- [sql.js](https://sql.js.org/)
- Source curriculum: the supplied EBDA / Ta'heal student books and teacher guides (not redistributed here).
