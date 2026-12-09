# NTSS AI Academy — video-first production report

Updated 9 December 2026, 22:20 Cairo.

## Scope

54 lessons, English only. One Video Overview per lesson, generated in Gemini Notebook from the official student book in Drive, one notebook per unit. Playback on unlisted YouTube, Drive as the archive, no paid hosting. All work on branch `video-first-learning`; nothing merges until the owner says so.

## Pilot results

| Lesson | Video | Duration | State |
| --- | --- | --- | --- |
| G01-U01-L01 Computer systems | "User to Creator" (auto title) | 6:53 | ready, needs rename |
| G02-U04-L01 | — | — | English video never generated |
| G03-U07-L01 Introduction to statistics | "Statistical Analysis" (auto title) | 7:33 | ready, needs rename |

The three Arabic videos generated in the same pilot are out of scope.

## What the pilots proved

1. Lesson-level scoping works when the custom topic prompt names the lesson. The Grade 1 video shows the data journey (Input, Storage, Processing, Output) at 1:35, which is exactly its lesson. Grade 3 shows population versus sample.
2. The generator still invents its own title ("User to Creator", "Statistical Analysis") instead of using the lesson title, so every video must be renamed to `<lesson code> <lesson title>` after generation.
3. The Grade 1 video closes on a motivational scene ("Will you just play, or will you build it?") that is not lesson content. That framing is why the auto title drifts. The prompt template now forbids it.

## Prompt template (v2)

See `PROMPT-TEMPLATE.md`. It fixes the lesson title, forbids motivational or career framing, lists the eight scenes as an ordered requirement, and limits the video to the named pages.

## Production rate

NotebookLM on the owner's plan gives roughly six video generations per five-hour window, about eight to ten minutes each, six at a time. Windows fall at about 1:31 AM, 6:31 AM, 11:31 AM, 4:31 PM and 9:31 PM Cairo. Fifty-four lessons therefore need several days, not one sitting. The weekly cap is unpublished.

## Open blocker: getting the MP4 out

NotebookLM saves the download to the cloud browser's disk. No tool moves that file into the workspace, and no video file has appeared in Drive. Until this is solved there is nothing to upload to YouTube, so playback, captions and archival all wait on it. Next attempt: search Drive for a new video file, download it if it is under 25 MB, and upload it to unlisted YouTube from the browser.

## Captions

English and Arabic as separate tracks, never burned in. YouTube accepts one subtitle file per language with its own timestamps; its automatic captions only appear in the video's default language, so Arabic must be uploaded. Timings come from the audio itself (YouTube's speech recognition on the unlisted video, or a local speech-to-text run), never invented. Technical terms stay in English per the glossary. Arabic is machine-translated, then reviewed by a subject teacher, 10 to 15 minutes per video, with the first two reviewed in full before the pipeline is trusted. All of this waits on the MP4 extraction.

## Site integration

`video-player.js`, `video-player.css` and `video-index.js` are on the branch. The player shows a poster, loads `youtube-nocookie` only after a click, and shows a "video being produced" line when a lesson has no video id yet. `VIDEO-PLAYER-README.md` has the markup. Not yet wired into a lesson page.
