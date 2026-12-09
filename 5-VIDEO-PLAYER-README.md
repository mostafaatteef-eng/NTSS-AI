# Lesson video player

Small, dependency-free player for the English Video Overviews. It shows a poster frame, then swaps in a `youtube-nocookie` iframe on click. A lesson with no published video yet shows a short "being produced" note instead of a broken box.

## Files

- `video-player.js` — the component. Exposes `NTSSVideoPlayer.mount(el, lessonId)` and auto-mounts any element carrying `data-lesson-video`.
- `video-player.css` — styles using the NTSS palette (`#1CA29A`, `#FFD700`, `#FFEAAF`, `#CBC0A3`).
- `video-index.js` — lesson code to YouTube id map. Update it as videos go up.

## Add it to a lesson screen

```html
<link rel="stylesheet" href="video-player.css">
<script src="video-index.js"></script>
<script src="video-player.js"></script>

<div data-lesson-video data-lesson-id="G01-U01-L01"></div>
```

`data-lesson-id` is optional when the page URL contains the lesson code (for example `.../G01-U01-L01.html`).

## Behaviour with no video yet

`mount()` sets `data-video-state="pending"` on the container and renders the fallback line, so the lesson page never shows an empty frame. When a `youtubeId` is added to `video-index.js`, the same container renders the poster and plays inline.
