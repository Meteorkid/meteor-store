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

  // 登录页：记住上次输入的邮箱，减少遥控器打字。登录本身仍是原生表单，不依赖这段脚本。
  if (doc.querySelector('.tv-login-root')) {
    var emailInput = doc.getElementById('tv-email');
    var passwordInput = doc.getElementById('tv-password');
    // 只在扫码获批时跳转，避免轮询整页刷新抢走输入法或清空表单。
    if (doc.querySelector('.tv-quick-code')) {
      var polling = false;
      var edited = false;
      doc.addEventListener('input', function () { edited = true; });
      var pairingTimer = window.setInterval(function () {
        if (polling) return;
        var xhr = new XMLHttpRequest();
        xhr.open('GET', window.location.href);
        xhr.setRequestHeader('X-Meteor-TV-Pairing', 'poll');
        xhr.timeout = 8000;
        xhr.onloadend = function () {
          polling = false;
          var state = xhr.getResponseHeader('X-Meteor-TV-Pairing');
          if (state === 'approved' || (state === 'expired' && !edited)) {
            window.clearInterval(pairingTimer);
            window.location.reload();
          }
        };
        polling = true;
        xhr.send();
      }, 4000);
    }
    try {
      var savedEmail = window.localStorage.getItem('meteor-tv-email');
      if (emailInput && savedEmail && !emailInput.value) {
        emailInput.value = savedEmail;
        if (passwordInput) passwordInput.focus();
      }
    } catch (e) {
      /* 无 localStorage 时忽略 */
    }
    if (emailInput && emailInput.form) {
      emailInput.form.addEventListener(
        'submit',
        function () {
          try {
            window.localStorage.setItem('meteor-tv-email', emailInput.value);
          } catch (e) {
            /* ignore */
          }
        },
        false
      );
    }

    // 登录页也要能用遥控器上下移动焦点：Android 壳会把方向键转成合成事件，
    // 这里不接管的话，焦点会永远停在第一个输入框。
    function loginFields() {
      var nodes = doc.querySelectorAll('input:not([type="hidden"]),button,a[href]');
      var list = [];
      for (var i = 0; i < nodes.length; i++) {
        if (nodes[i].offsetParent !== null && !nodes[i].disabled) list.push(nodes[i]);
      }
      return list;
    }

    window.addEventListener(
      'keydown',
      function (event) {
        var key = event.key || '';
        var code = event.keyCode;
        var down = code === 40 || key === 'ArrowDown';
        var up = code === 38 || key === 'ArrowUp';
        if (!down && !up) return;
        var list = loginFields();
        if (!list.length) return;
        var index = list.indexOf(doc.activeElement);
        if (index < 0) index = -1;
        index = (index + (down ? 1 : -1) + list.length) % list.length;
        try {
          list[index].focus();
        } catch (e) {
          /* ignore */
        }
        if (event.preventDefault) event.preventDefault();
        if (event.stopPropagation) event.stopPropagation();
      },
      true
    );

    return;
  }

  var root = doc.querySelector('.tv-root');
  var player = doc.getElementById('tv-player');
  var video = doc.getElementById('tv-video');
  var playerTitle = doc.getElementById('tv-player-title');
  var playerToast = doc.getElementById('tv-player-toast');
  var toastTimer = 0;
  var fallbackTried = false;
  var hls = null;
  var preview = false;
  var lastTrigger = null;
  var detailTrigger = null;
  var currentFilm = '';
  var lastSavedAt = 0;

  // 主片源报错（Archive 下载节点不可达等）时自动切备用直连。
  if (video) {
    video.addEventListener(
      'error',
      function () {
        var fallback = video.getAttribute('data-fallback');
        if (!fallback || !isSafeMediaUrl(fallback) || fallbackTried) {
          if (preview) toast('试播地址暂不可用');
          return;
        }
        fallbackTried = true;
        toast('主片源不可用，切换备用线路');
        video.setAttribute('src', encodeURI(fallback));
        try {
          video.load();
          video.play();
        } catch (e) {
          /* ignore */
        }
      },
      false
    );
  }

  function isVisible(el) {
    return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length));
  }

  function each(list, fn) {
    for (var i = 0; i < list.length; i++) fn(list[i], i);
  }

  // data-url 来自服务端渲染的片单，但仍只放行 http(s)/站内路径，
  // 避免 DOM 属性里的 javascript:/data: 被当作媒体地址重新解释。
  function isSafeMediaUrl(url) {
    if (!url) return false;
    if (/^https?:\/\//i.test(url)) return true;
    return url.charAt(0) === '/' && url.charAt(1) !== '/' && url.charAt(1) !== '\\';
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
      if (hls) { hls.destroy(); hls = null; }
      video.removeAttribute('src');
      video.removeAttribute('data-fallback');
      video.load();
    } catch (e) {
      /* ignore */
    }
    fallbackTried = false;
    syncOverlayState();
    // 从详情里起播时，lastTrigger 是已经隐藏的详情按钮，focus 会掉到 body；
    // 这时退回打开详情的那张卡片，遥控器才不会“失联”。
    if (lastTrigger && isVisible(lastTrigger)) {
      setFocus(lastTrigger);
    } else if (detailTrigger && isVisible(detailTrigger)) {
      setFocus(detailTrigger);
    }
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
      if (hls) { hls.destroy(); hls = null; }
      video.removeAttribute('src');
      video.removeAttribute('data-fallback');
      video.load();
    } catch (e) {
      /* ignore */
    }
    fallbackTried = false;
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

  function formatTime(value) {
    if (!value || !isFinite(value)) return '00:00';
    var total = Math.floor(value);
    var minutes = Math.floor(total / 60);
    var seconds = total % 60;
    return (minutes < 10 ? '0' : '') + minutes + ':' + (seconds < 10 ? '0' : '') + seconds;
  }

  function toast(message) {
    if (!playerToast) return;
    playerToast.textContent = message;
    playerToast.className = 'tv-player-toast is-on';
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      playerToast.className = 'tv-player-toast';
    }, 1500);
  }

  function seekBy(delta) {
    try {
      var duration = video.duration;
      if (!duration || !isFinite(duration)) {
        toast('还在缓冲，稍等一下');
        return;
      }
      var next = Math.max(0, Math.min(duration - 1, video.currentTime + delta));
      video.currentTime = next;
      toast((delta > 0 ? '快进 10 秒 · ' : '快退 10 秒 · ') + formatTime(next) + ' / ' + formatTime(duration));
    } catch (e) {
      /* ignore */
    }
  }

  function changeVolume(delta) {
    try {
      var next = Math.max(0, Math.min(1, (video.volume || 1) + delta));
      video.volume = next;
      video.muted = next === 0;
      toast('音量 ' + Math.round(next * 100) + '%');
    } catch (e) {
      /* ignore */
    }
  }

  function togglePlay() {
    try {
      if (video.paused) {
        video.play();
        toast('播放');
      } else {
        video.pause();
        toast('暂停');
      }
    } catch (e) {
      /* ignore */
    }
  }

  function openPlayer(btn) {
    var url = btn.getAttribute('data-url');
    if (!url || !isSafeMediaUrl(url)) return;
    lastTrigger = btn;
    currentFilm = btn.getAttribute('data-play') || '';
    hidePlayer(true);
    var detail = doc.querySelector('.tv-overlay.is-open');
    if (detail) detail.className = 'tv-overlay';

    var playerSub = doc.querySelector('.tv-player-sub');
    if (playerSub) playerSub.textContent = btn.getAttribute('data-preview') === '1' ? 'Meteor TV · Preview' : 'Internet Archive';
    if (playerTitle) playerTitle.innerHTML = '';
    if (playerTitle) playerTitle.appendChild(doc.createTextNode(btn.getAttribute('data-title') || ''));

    player.className = 'tv-player is-open';
    syncOverlayState();

    fallbackTried = false;
    video.setAttribute('poster', btn.getAttribute('data-poster') || '');
    video.setAttribute('data-fallback', isSafeMediaUrl(btn.getAttribute('data-url-alt')) ? btn.getAttribute('data-url-alt') : '');
    preview = btn.getAttribute('data-preview') === '1';
    if (btn.getAttribute('data-hls') === '1' && window.Hls && window.Hls.isSupported()) {
      hls = new window.Hls({ enableWorker: false });
      hls.on(window.Hls.Events.ERROR, function (_, event) {
        if (event.fatal) toast('试播地址暂不可用');
      });
      hls.on(window.Hls.Events.MANIFEST_PARSED, function () {
        var pending = video.play();
        if (pending && pending.catch) pending.catch(function () {});
      });
      hls.loadSource(encodeURI(url));
      hls.attachMedia(video);
    } else try {
      video.setAttribute('src', encodeURI(url));
      video.load();
      var pending = video.play();
      if (pending && pending.catch) pending.catch(function () {});
    } catch (e) {
      /* 自动播放被拒时，用户还可以按确认键 */
    }

    // 焦点交给播放器容器而不是 <video>：确认键由 tv.js 统一处理，
    // 避免原生控件和脚本各响应一次导致暂停/播放互相抵消。
    try {
      player.focus();
    } catch (e) {
      /* ignore */
    }
    // 部分内核在 play() 之后会把焦点抢回 video，延迟再收一次。
    window.setTimeout(function () {
      try {
        player.focus();
      } catch (e) {
        /* ignore */
      }
    }, 120);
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
        // 播放时接管遥控器：左右快进/快退、上下调音量、确认暂停。
        // 这些按键在 Android 壳里被转成合成 KeyboardEvent，原生控件收不到，
        // 所以必须在脚本这一层做完整映射。
        if (code === 37 || key === 'ArrowLeft') {
          seekBy(-10);
        } else if (code === 39 || key === 'ArrowRight') {
          seekBy(10);
        } else if (code === 38 || key === 'ArrowUp') {
          changeVolume(0.1);
        } else if (code === 40 || key === 'ArrowDown') {
          changeVolume(-0.1);
        } else if (code === 13 || key === 'Enter' || code === 32 || code === 179) {
          togglePlay();
        } else {
          return;
        }
        if (event.preventDefault) event.preventDefault();
        if (event.stopPropagation) event.stopPropagation();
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
