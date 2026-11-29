/*
 * Meteor TV Lite —— 遥控器交互（ES5，不依赖任何框架）。
 *
 * 电视 WebView 可能停在 Chrome 6x：这里不用箭头函数、let/const、fetch。
 * 页面本身是服务端渲染好的，这段脚本只负责三件事：
 *   1. 方向键在卡片/按钮之间做空间导航；
 *   2. 详情、播放器两层遮罩的打开与关闭；
 *   3. 记住播放进度（localStorage 不可用时静默跳过）。
 */
(function () {
  'use strict';

  var doc = document;
  if (doc.querySelector('.tv-login-root')) return;

  var root = doc.querySelector('.tv-root');
  var player = doc.getElementById('tv-player');
  var video = doc.getElementById('tv-video');
  var playerTitle = doc.getElementById('tv-player-title');
  var lastTrigger = null;
  var detailTrigger = null;
  var currentFilm = '';
  var lastSavedAt = 0;

  function isVisible(el) {
    return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length));
  }

  function each(list, fn) {
    for (var i = 0; i < list.length; i++) fn(list[i], i);
  }

  function openOverlay() {
    return doc.querySelector('.tv-overlay.is-open, .tv-player.is-open');
  }

  function scope() {
    return openOverlay() || doc;
  }

  function focusables() {
    var s = scope();
    var nodes = s.querySelectorAll('[data-focusable]');
    var out = [];
    each(nodes, function (el) {
      if (isVisible(el)) out.push(el);
    });
    return out;
  }

  function scrollIntoViewIfNeeded(el) {
    try {
      el.scrollIntoView(false);
    } catch (e) {
      /* 旧内核个别版本会抛，忽略即可 */
    }
  }

  function setFocus(el) {
    if (!el) return;
    try {
      el.focus();
    } catch (e) {
      return;
    }
    scrollIntoViewIfNeeded(el);
  }

  function move(dir) {
    var list = focusables();
    if (!list.length) return;

    var active = doc.activeElement;
    if (!active || !isVisible(active) || !active.getAttribute('data-focusable')) {
      setFocus(list[0]);
      return;
    }

    var ar = active.getBoundingClientRect();
    var ax = ar.left + ar.width / 2;
    var ay = ar.top + ar.height / 2;
    var best = null;
    var bestScore = 1e9;

    each(list, function (el) {
      if (el === active) return;
      var r = el.getBoundingClientRect();
      var dx = r.left + r.width / 2 - ax;
      var dy = r.top + r.height / 2 - ay;
      var primary;
      var secondary;
      var THRESHOLD = 6;

      if (dir === 'left') {
        if (dx > -THRESHOLD) return;
        primary = -dx;
        secondary = Math.abs(dy);
      } else if (dir === 'right') {
        if (dx < THRESHOLD) return;
        primary = dx;
        secondary = Math.abs(dy);
      } else if (dir === 'up') {
        if (dy > -THRESHOLD) return;
        primary = -dy;
        secondary = Math.abs(dx);
      } else {
        if (dy < THRESHOLD) return;
        primary = dy;
        secondary = Math.abs(dx);
      }

      // 主方向距离为主，垂直偏移加罚，避免斜着跳到隔壁行。
      var score = primary + secondary * 2.4;
      if (score < bestScore) {
        bestScore = score;
        best = el;
      }
    });

    if (best) setFocus(best);
  }

  function syncOverlayState() {
    var open = !!openOverlay();
    window.__meteorOverlay = open;
    doc.body.style.overflow = open ? 'hidden' : '';
    if (window.MeteorNative && window.MeteorNative.setPlayerMode) {
      try {
        window.MeteorNative.setPlayerMode(!!(player && player.className.indexOf('is-open') >= 0));
      } catch (e) {
        /* 没有原生桥时忽略 */
      }
    }
  }

  function hideDetail() {
    var open = doc.querySelector('.tv-overlay.is-open');
    if (!open) return false;
    open.className = 'tv-overlay';
    syncOverlayState();
    if (lastTrigger) setFocus(lastTrigger);
    return true;
  }

  function openDetail(id, trigger) {
    var panel = doc.getElementById('detail-' + id);
    if (!panel) return;
    lastTrigger = trigger || doc.activeElement;
    detailTrigger = lastTrigger;
    hidePlayer(true);
    panel.className = 'tv-overlay is-open';
    syncOverlayState();
    setFocus(panel.querySelector('[data-focusable]'));
  }

  function closePlayer() {
    if (!player || player.className.indexOf('is-open') < 0) return false;
    try {
      video.pause();
    } catch (e) {
      /* ignore */
    }
    savePosition(true);
    player.className = 'tv-player';
    try {
      video.removeAttribute('src');
      video.load();
    } catch (e) {
      /* ignore */
    }
    syncOverlayState();
    if (lastTrigger) setFocus(lastTrigger);
    return true;
  }

  // 关播放器但不抢焦点（准备打开详情时用）。
  function hidePlayer(silent) {
    if (!player || player.className.indexOf('is-open') < 0) return false;
    try {
      video.pause();
    } catch (e) {
      /* ignore */
    }
    savePosition(true);
    player.className = 'tv-player';
    try {
      video.removeAttribute('src');
      video.load();
    } catch (e) {
      /* ignore */
    }
    if (!silent) syncOverlayState();
    return true;
  }

  function readPositions() {
    try {
      var raw = window.localStorage.getItem('meteor-tv-pos-v1');
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function writePositions(map) {
    try {
      window.localStorage.setItem('meteor-tv-pos-v1', JSON.stringify(map));
    } catch (e) {
      /* 存不下就只影响续播，不影响播放 */
    }
  }

  function savePosition(force) {
    if (!currentFilm || !video || !video.duration) return;
    var now = new Date().getTime();
    if (!force && now - lastSavedAt < 5000) return;
    lastSavedAt = now;
    var map = readPositions();
    map[currentFilm] = { current: video.currentTime, duration: video.duration, at: now };
    writePositions(map);
  }

  function openPlayer(btn) {
    var url = btn.getAttribute('data-url');
    if (!url) return;
    lastTrigger = btn;
    currentFilm = btn.getAttribute('data-play') || '';
    hidePlayer(true);
    var detail = doc.querySelector('.tv-overlay.is-open');
    if (detail) detail.className = 'tv-overlay';

    if (playerTitle) playerTitle.innerHTML = '';
    if (playerTitle) playerTitle.appendChild(doc.createTextNode(btn.getAttribute('data-title') || ''));

    player.className = 'tv-player is-open';
    syncOverlayState();

    video.setAttribute('poster', btn.getAttribute('data-poster') || '');
    video.setAttribute('src', url);
    try {
      video.load();
      video.play();
    } catch (e) {
      /* 自动播放被拒时，用户还可以按确认键 */
    }

    // 把焦点交给 video，方向键才能交给原生控件做快进/音量。
    try {
      video.focus();
    } catch (e) {
      /* ignore */
    }
  }

  function activate(el) {
    if (!el) return;
    var detail = el.getAttribute('data-detail');
    if (detail) {
      openDetail(detail, el);
      return;
    }
    var play = el.getAttribute('data-play');
    if (play) {
      openPlayer(el);
      return;
    }
    if (el.getAttribute('data-close') !== null) {
      if (!closePlayer()) hideDetail();
    }
  }

  doc.addEventListener(
    'click',
    function (event) {
      var node = event.target;
      while (node && node !== doc) {
        if (node.getAttribute) {
          if (
            node.getAttribute('data-detail') ||
            node.getAttribute('data-play') ||
            node.getAttribute('data-close') !== null
          ) {
            event.preventDefault();
            activate(node);
            return;
          }
        }
        node = node.parentNode;
      }
    },
    false
  );

  doc.addEventListener(
    'keydown',
    function (event) {
      var code = event.keyCode;
      var key = event.key || '';
      var playerOpen = player && player.className.indexOf('is-open') >= 0;

      if (code === 27 || key === 'Escape' || key === 'GoBack') {
        if (closePlayer() || hideDetail()) {
          if (event.preventDefault) event.preventDefault();
        }
        return;
      }

      if (playerOpen) {
        // 播放时不抢方向键，交给 <video> 的原生控件。
        return;
      }

      if (code === 37 || key === 'ArrowLeft') {
        move('left');
      } else if (code === 39 || key === 'ArrowRight') {
        move('right');
      } else if (code === 38 || key === 'ArrowUp') {
        move('up');
      } else if (code === 40 || key === 'ArrowDown') {
        move('down');
      } else if (code === 13 || key === 'Enter') {
        var active = doc.activeElement;
        if (active && active.getAttribute && active.getAttribute('data-focusable')) {
          activate(active);
        }
      } else {
        return;
      }

      if (event.preventDefault) event.preventDefault();
      if (event.stopPropagation) event.stopPropagation();
    },
    true
  );

  if (video) {
    video.addEventListener('timeupdate', function () {
      savePosition(false);
    });
    video.addEventListener('loadedmetadata', function () {
      var map = readPositions();
      var saved = map[currentFilm];
      if (!saved || !saved.current || !video.duration) return;
      if (saved.current > 5 && saved.current < video.duration - 10) {
        try {
          video.currentTime = saved.current;
        } catch (e) {
          /* ignore */
        }
      }
    });
    video.addEventListener('ended', function () {
      savePosition(true);
    });
  }

  // 首屏没有焦点时，方向键不会有反应；主动落到第一个可操作元素上。
  window.setTimeout(function () {
    var first = doc.querySelector('[data-focusable]');
    if (first) setFocus(first);
  }, 260);

  if (root) {
    root.setAttribute('data-tv-lite-ready', '1');
  }
})();
