/* NTSS AI Academy - lesson video player
 * English-only Video Overviews, played from unlisted YouTube links.
 * Usage: <script src="video-player.js"></script>
 *        NTSSVideoPlayer.mount(document.querySelector('#lesson-video'), 'G01-U01-L01');
 */
(function (global) {
  'use strict';

  var FALLBACK_TEXT = 'Video for this lesson is being produced.';

  function index() {
    return global.NTSS_VIDEO_INDEX || {};
  }

  function lookup(lessonId) {
    var entry = index()[lessonId];
    if (!entry) return null;
    if (typeof entry === 'string') return { youtubeId: entry };
    return entry;
  }

  function thumbnailUrl(youtubeId) {
    return 'https://i.ytimg.com/vi/' + encodeURIComponent(youtubeId) + '/hqdefault.jpg';
  }

  function formatDuration(seconds) {
    if (!seconds && seconds !== 0) return '';
    var m = Math.floor(seconds / 60);
    var s = Math.floor(seconds % 60);
    return m + ':' + (s < 10 ? '0' + s : s);
  }

  function buildFrame(youtubeId, title) {
    var iframe = document.createElement('iframe');
    iframe.className = 'ntss-video__frame';
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(youtubeId) + '?autoplay=1&rel=0&modestbranding=1';
    iframe.title = title || 'Lesson video';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    iframe.setAttribute('loading', 'lazy');
    return iframe;
  }

  function buildPoster(entry, title, onPlay) {
    var poster = document.createElement('button');
    poster.type = 'button';
    poster.className = 'ntss-video__poster';
    poster.setAttribute('aria-label', 'Play video: ' + title);

    var img = document.createElement('img');
    img.className = 'ntss-video__thumb';
    img.src = thumbnailUrl(entry.youtubeId);
    img.alt = '';
    img.loading = 'lazy';
    poster.appendChild(img);

    var overlay = document.createElement('span');
    overlay.className = 'ntss-video__play';
    overlay.setAttribute('aria-hidden', 'true');
    poster.appendChild(overlay);

    var duration = formatDuration(entry.durationSeconds);
    if (duration) {
      var badge = document.createElement('span');
      badge.className = 'ntss-video__duration';
      badge.textContent = duration;
      poster.appendChild(badge);
    }

    poster.addEventListener('click', onPlay);
    return poster;
  }

  function mount(container, lessonId, options) {
    if (!container) return null;
    var opts = options || {};
    var title = opts.title || container.getAttribute('data-title') || 'Lesson video';
    container.innerHTML = '';
    container.classList.add('ntss-video');

    var entry = lookup(lessonId);
    if (!entry || !entry.youtubeId) {
      var note = document.createElement('p');
      note.className = 'ntss-video__pending';
      note.textContent = opts.fallbackText || FALLBACK_TEXT;
      container.appendChild(note);
      container.setAttribute('data-video-state', 'pending');
      return null;
    }

    container.setAttribute('data-video-state', 'ready');

    var poster = buildPoster(entry, title, function () {
      var frame = buildFrame(entry.youtubeId, title);
      container.innerHTML = '';
      container.appendChild(frame);
      container.setAttribute('data-video-state', 'playing');
      if (typeof opts.onPlay === 'function') opts.onPlay(entry);
    });

    container.appendChild(poster);

    if (opts.caption !== false) {
      var caption = document.createElement('p');
      caption.className = 'ntss-video__caption';
      caption.textContent = title;
      container.appendChild(caption);
    }
    return entry;
  }

  function lessonIdFromPath(pathname) {
    var match = /(G\d{2}-U\d{2}-L\d{2})/.exec(pathname || '');
    return match ? match[1] : null;
  }

  function autoMount() {
    var nodes = document.querySelectorAll('[data-lesson-video]');
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var lessonId = node.getAttribute('data-lesson-id') || lessonIdFromPath(global.location.pathname);
      if (lessonId) mount(node, lessonId);
    }
  }

  global.NTSSVideoPlayer = { mount: mount, autoMount: autoMount };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount);
  } else {
    autoMount();
  }
})(window);
