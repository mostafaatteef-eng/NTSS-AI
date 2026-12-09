# Video Overview topic prompt — template (v2, 9 Dec 2026)

Use inside Gemini Notebook's Video Overview dialog: format Explainer, language English, visual style Auto. Paste the lesson's own pages as the source when the file is available; otherwise the prompt carries the scoping.

## v2 text

Lesson {LESSON_NUMBER} of Unit {UNIT_NUMBER}: "{LESSON_TITLE}" — pages {PAGES} of the student book.

Teach this lesson from zero to an Egyptian technical secondary student who has never seen the topic.

Follow this order, one scene each, and nothing else:
1. A real situation from daily life that shows why this lesson matters.
2. The prerequisite ideas, explained before any technical term is used.
3. One concept at a time, each with a diagram or visual metaphor.
4. How it actually works, shown step by step with changing values.
5. A worked example with real numbers: inputs, the steps, the output.
6. Where it is used in industry, data engineering or AI.
7. The mistakes students usually make, and the correction.
8. A short visual recap of the concepts.

Hard rules:
- Use the lesson title exactly as written above.
- Teach only the concepts on pages {PAGES}. Do not introduce later lessons.
- No motivational, career or "become a creator" framing. No closing pep talk.
- Keep the English technical term visible whenever a concept is named.
- Short sentences. Minimal text per scene.

## Why v2

The v1 prompt produced correct lesson teaching and then an inspirational closing scene ("Will you just play, or will you build it?"), and the generator titled the videos by theme ("User to Creator") instead of the lesson. v2 forbids the framing and fixes the title.

## After each generation

Rename the studio item to `{LESSON_CODE} {LESSON_TITLE}` so the library stays searchable, then record duration and status in production-tracker.json.
