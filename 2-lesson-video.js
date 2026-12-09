/* Mounts the lesson video card on the EBDA AI Academy lesson screen.
 * Reads the lesson code from the breadcrumb the lesson view already renders:
 *   Grade G / Unit U / Session L  ->  G{G}-U{(G-1)*3+U}-L{L}
 * That maps the book's per-grade unit number onto the platform's global unit number.
 */
(function () {
  'use strict';

  function lessonCode() {
    var crumb = document.querySelector('.lesson-breadcrumb span');
    if (!crumb) return null;
    var m = /Grade\s*(\d+)\s*\/\s*Unit\s*(\d+)\s*\/\s*Session\s*(\d+)/.exec(crumb.textContent || '');
    if (!m) return null;
    var grade = parseInt(m[1], 10);
    var bookUnit = parseInt(m[2], 10);
    var session = parseInt(m[3], 10);
    var globalUnit = (grade - 1) * 3 + bookUnit;
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    return 'G' + pad(grade) + '-U' + pad(globalUnit) + '-L' + pad(session);
  }

  function inject() {
    var main = document.querySelector('.lesson-main');
    if (!main || main.querySelector('[data-lesson-video]')) return;
    var code = lessonCode();
    if (!code) return;

    var titleEl = document.querySelector('.lesson-banner h1');
    var section = document.createElement('section');
    section.className = 'card lesson-section';
    var eyebrow = document.createElement('div');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = 'LESSON VIDEO';
    var holder = document.createElement('div');
    holder.setAttribute('data-lesson-video', '');
    holder.setAttribute('data-lesson-id', code);
    section.appendChild(eyebrow);
    section.appendChild(holder);
    main.insertBefore(section, main.firstChild);

    if (window.NTSSVideoPlayer) {
      window.NTSSVideoPlayer.mount(holder, code, { title: titleEl ? titleEl.textContent.trim() : '' });
    }
  }

  function start() {
    var observer = new MutationObserver(function () { inject(); });
    observer.observe(document.body, { childList: true, subtree: true });
    inject();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
