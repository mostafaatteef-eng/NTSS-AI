# NTSS AI Academy — video-first production report

Run date: 9 Dec 2026, ~21:30–22:05 Cairo. Branch work not started yet (no write access — see blockers).

## 1. Capability audit (each line checked live, not assumed)

| Capability | Result | Evidence |
|---|---|---|
| Browser automation | Yes | Cloud browser lease on notebook.google.com, signed in as mostafa.atteef@gmail.com, no bot wall |
| Computer use (desktop apps) | No | No desktop-control surface; only the cloud browser |
| Google account auth via user interaction | Already signed in | "PLUS" badge shown in the Gemini Notebook UI |
| NotebookLM / Gemini Notebook access | Yes | Created 3 notebooks; Drive sources attached and processed |
| Uploading curriculum files | Yes, two routes | Drive picker inside NotebookLM works with the official SB PDFs; direct file upload via the file input was not exercised (the chooser opens a native dialog) |
| Generating Video Overviews | Yes | 6 generations started, no rejection |
| Downloading the generated video files | Not yet proven | No tool moves a browser download into the workspace; must be checked on the first finished video |
| Managing video assets | Partial | Drive + local workspace; 25 MB cap on google-drive download |
| GitHub integration | Read + PR only | Connected as mostafaatteef-eng; no file-write tool, so no commits yet |
| Video hosting / deployment | Not started | GitHub Pages cannot host 108 videos; hosting choice needs his decision |

## 2. What exists now

Three unit notebooks, one per grade, each holding the official student book as its source:

- G1-U1 — Introduction to Programming — https://notebook.google.com/notebook/1af91562-b788-4476-824d-5fd9589dacb3 (source: AI Data Engineering SB.pdf)
- G2-U1 — Programming and Scripting for Automation — https://notebook.google.com/notebook/15e424d8-746c-4123-b8a9-b590c22ccf75 (source: AI in Data Engineering(SB).pdf)
- G3-U1 — Statistical Analysis for Data Science — https://notebook.google.com/notebook/3ba6a7c3-cc93-44fb-a067-ddcbd5676edf (source: U1 AI DATA Enginearing TERM1Y3 SB.pdf)

Six pilot generations, one per grade in each language (Explainer format, custom topic prompt scoped to Lesson 1 of the unit, Arabic ones in Egyptian Arabic):

- G01-U1-L01 Computer systems — AR + EN
- G02-U1-L01 Python scripting — AR + EN
- G03-U1-L01 Descriptive and inferential statistics — AR + EN

Video language and style were set through the UI's own customize dialog; the Arabic list includes both "العربية" and "العربية (العامية المصرية)".

## 3. Files in this folder

- curriculum-coverage.json — all 54 sessions, grade/unit/lesson codes, Arabic and English titles, source PDF and start page. Learning outcomes, concepts and terms are still null: they must come from the official books, not from the site's short summaries.
- production-tracker.json — 108 rows (54 lessons x AR/EN) with status, file naming per the master prompt, review fields.
- terminology-glossary.json — 10 seed terms from G3 Lesson 1, each verified to appear in the lesson text; validation status marked draft.
- VIDEO-PRODUCTION-REPORT.md — this file.

## 4. Limits that decide the schedule

- His plan is Google AI Plus. Google's own page (support.google.com/gemininotebook/answer/17670842) says limits are compute-based, refresh every 5 hours up to a weekly cap, and Plus is twice the standard limits. There is no published per-day video count on that page.
- Third-party trackers checked against Google's tier table list Video Overviews/day as: Standard 3, Plus 6, Pro 20, Ultra 100-200. Treat 6/day as the planning number, flagged as unofficial.
- Google's Video Overview page says a generation "may take a while (sometimes, more than 30 minutes)". Measured in this run: see section 6.

## 5. Blockers that need his authorization

1. GitHub write access for the video-first-learning branch (files: videos-manifest.json, video-player.js/css, curriculum-coverage.json, terminology-glossary.json, production-tracker.json, report, test report). Options: he adds the files himself, or a fine-grained token limited to NTSS-AI for one day, or a device login.
2. Hosting decision for the video files (unlisted YouTube, Cloudflare R2/Stream, Bunny, Firebase). Any paid option is his call; nothing has been purchased.
3. Large source books: google-drive download caps at 25 MB, so the G1 (62 MB) and G2 (31 MB) books could only be read inside NotebookLM, not extracted page-by-page here. Per-lesson source extracts need either the books split into unit files or the same Drive picker route.

## 6. Measured generation times

Filled from the first completed videos; start times were 21:35:49 (G3 AR), 21:36:31 (G3 EN), 21:38:13 (G1 AR), 21:40:40 (G2 AR), 21:42:50 (G1 EN), 21:43:20 (G2 EN).

## 7. Update at 21:48 — English only, and the measured quota

The user's instruction at 21:44 ("خلي كله انجليزي") drops the Arabic versions. Scope is now 54 English videos.

Pilot results so far:
- G03-U7-L01 (Grade 3, Statistical Analysis for Data Science, Lesson 1) — English video finished, 7:33 minutes, Explainer format, one source.
- G01-U1-L01 (Grade 1, Introduction to Programming, Lesson 1) — English video still generating.
- G02-U4-L01 (Grade 2, Programming and Scripting for Automation, Lesson 1) — English video still generating.
- Three Arabic generations started before the instruction; the Grade 3 one finished at 6:00 and is now out of scope.

Measured quota: after six generations the UI showed "You're almost at your AI usage limit. Limit resets at 1:31 AM". That is roughly six video generations per five-hour window on Google AI Plus, with the next window opening at 1:31 AM Cairo. Google publishes no weekly number.

Measured generation time: roughly 8-10 minutes per video, with six generating at once.

Naming note: the three notebooks are labelled G1-U1, G2-U4 and G3-U7 by the master prompt's continuous unit numbering, but the notebooks themselves were created as "G1-U1", "G2-U1", "G3-U1" before that numbering was applied. The coverage matrix and tracker use the master-prompt codes; the notebook titles need one rename pass to match.

## 8. Blocker found: the finished video cannot be pulled out of the browser

The studio item's menu has "تنزيل" (Download) and I clicked it. No tab opened and nothing landed in the workspace: the MP4 is saved on the cloud browser's own disk, and no available tool moves a browser download into the workspace. Until that is solved (Drive export through Google Vids, a smaller file that fits the 25 MB Drive download cap, or a hosting account that accepts the upload from the browser itself), we can generate videos but cannot host or embed them.

## 9. Update at 21:50 — GitHub and YouTube routes

GitHub: a device login or token does not help. The connected GitHub integration exposes read actions and pull-request creation only; it has no action that creates or updates a file, and `github add-account` reports the account already connected with no new link. The github.com session in the cloud browser is signed out. Two workable routes: the user adds the files himself, or we sign into github.com in the cloud browser through his Google account and use the web editor to create branch video-first-learning and open a draft PR (needs his explicit go-ahead).

YouTube: unlisted playback needs no student login, costs nothing and adapts to weak connections. The cloud browser already holds a working YouTube Studio session, so the upload step exists. It is blocked only by the same extraction gap: an upload needs the MP4 in the workspace, and NotebookLM saves the download onto the cloud browser's disk.

Pilot status at 21:50: G03-U7-L01 English 7:33 ready; G01-U1-L01 Arabic 5:16 ready (out of scope); G01-U1-L01 English and G02-U4-L01 English still generating, final state unconfirmed.

A wake is scheduled for 1:35 AM Cairo (wakeschedule-01M9E5JVYRXSXP8ZNQ6HGGMJAN) to record the pilots and start up to six more English lessons in the next quota window.
