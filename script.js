'use strict';

/* Inspire Home Improvement — site behavior
   Loaded with `defer`, so the DOM is ready at top level.
   The theme is set before first paint by an inline script in <head>. */

document.documentElement.classList.add('js');

/* ---------- Theme toggle ---------- */
(function () {
  var toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;
  var root = document.documentElement;
  var themeColor = document.querySelector('meta[name="theme-color"]');

  var syncUI = function () {
    var dark = root.getAttribute('data-theme') === 'dark';
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    if (themeColor) themeColor.setAttribute('content', dark ? '#0a0908' : '#fbfaf7');
  };

  toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.classList.add('theme-anim');
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    syncUI();
  });

  syncUI();
})();

/* ---------- Scroll reveals (blocks + self-drawing section hairlines) ---------- */
(function () {
  var targets = document.querySelectorAll('.reveal, .section-line');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

  targets.forEach(function (el) { io.observe(el); });
})();

/* ---------- Nav backdrop on scroll ---------- */
(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;
  var ticking = false;

  var update = function () {
    ticking = false;
    nav.classList.toggle('scrolled', document.documentElement.scrollTop > 24);
  };

  addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();

/* ---------- Services explorer (tabs + sliding indicator) ---------- */
(function () {
  var tablist = document.querySelector('.svc-tabs');
  if (!tablist) return;
  var tabs = Array.prototype.slice.call(tablist.querySelectorAll('.svc-tab'));
  var panels = tabs.map(function (tab) {
    return document.getElementById(tab.getAttribute('aria-controls'));
  });

  /* thin ink bar that slides to the selected tab */
  var ind = document.createElement('span');
  ind.className = 'svc-ind';
  ind.setAttribute('aria-hidden', 'true');
  tablist.appendChild(ind);
  var current = 0;

  var placeIndicator = function () {
    var tab = tabs[current];
    if (!tab) return;
    ind.style.top = tab.offsetTop + 'px';
    ind.style.height = tab.offsetHeight + 'px';
  };

  var select = function (index, focus) {
    current = index;
    placeIndicator();
    tabs.forEach(function (tab, i) {
      var on = i === index;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if (panels[i]) {
        panels[i].hidden = !on;
        panels[i].classList.remove('swap');
      }
    });
    var panel = panels[index];
    if (panel) {
      void panel.offsetWidth; /* restart the entrance animation */
      panel.classList.add('swap');
    }
    if (focus) tabs[index].focus();
  };

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(i, false); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next !== null) { e.preventDefault(); select(next, true); }
    });
  });

  /* keep the indicator honest across layout shifts (font load, resize) */
  addEventListener('resize', placeIndicator);
  addEventListener('load', placeIndicator);
  placeIndicator();
})();

/* ---------- Magnetic primary buttons ---------- */
(function () {
  if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  document.querySelectorAll('.cta').forEach(function (btn) {
    btn.addEventListener('pointermove', function (e) {
      var r = btn.getBoundingClientRect();
      var x = (e.clientX - r.left - r.width / 2) * 0.14;
      var y = (e.clientY - r.top - r.height / 2) * 0.3;
      x = Math.max(-7, Math.min(7, x));
      y = Math.max(-5, Math.min(5, y));
      btn.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
    });
    btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
  });
})();

/* ---------- FAQ: animate open and close ---------- */
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.faq').forEach(function (faq) {
    var summary = faq.querySelector('summary');
    var body = faq.querySelector('p');
    if (!summary || !body || !body.animate || reduce) return;

    summary.addEventListener('click', function (e) {
      e.preventDefault();
      if (faq.open) {
        var closing = body.animate(
          { height: [body.offsetHeight + 'px', '0px'], opacity: [1, 0] },
          { duration: 280, easing: 'ease-out' }
        );
        closing.onfinish = function () { faq.open = false; };
      } else {
        faq.open = true;
        body.animate(
          { height: ['0px', body.offsetHeight + 'px'], opacity: [0, 1] },
          { duration: 340, easing: 'ease-out' }
        );
      }
    });
  });
})();

/* ---------- Season calendar ---------- */
(function () {
  var cal = document.querySelector('.cal');
  var caption = document.querySelector('.cal-caption');
  if (!cal || !caption) return;

  var DEFAULT = caption.textContent;
  var MONTHS = { 3: 'March', 4: 'April', 5: 'May', 6: 'June', 7: 'July',
                 8: 'August', 9: 'September', 10: 'October', 11: 'November' };
  var buttons = Array.prototype.slice.call(cal.querySelectorAll('.cal-month'));
  var rows = Array.prototype.slice.call(cal.querySelectorAll('.cal-row'));
  var pinned = null; /* month locked in by click/tap */

  var listNames = function (names) {
    if (names.length === rows.length) return 'all services are running';
    if (!names.length) return 'the crew is off the road';
    if (names.length === 1) return names[0].toLowerCase();
    return names.slice(0, -1).join(', ').toLowerCase() + ' and ' +
           names[names.length - 1].toLowerCase();
  };

  var showMonth = function (m) {
    var active = [];
    rows.forEach(function (row) {
      var on = m >= +row.dataset.from && m <= +row.dataset.to;
      row.classList.toggle('dim', !on);
      if (on) active.push(row.dataset.name);
    });
    buttons.forEach(function (b) { b.classList.toggle('active', +b.dataset.m === m); });
    caption.textContent = MONTHS[m] + ': ' + listNames(active) + '.';
  };

  var clear = function () {
    if (pinned !== null) { showMonth(pinned); return; }
    rows.forEach(function (row) { row.classList.remove('dim'); });
    buttons.forEach(function (b) { b.classList.remove('active'); });
    caption.textContent = DEFAULT;
  };

  buttons.forEach(function (b) {
    var m = +b.dataset.m;
    b.addEventListener('pointerenter', function () { showMonth(m); });
    b.addEventListener('focus', function () { showMonth(m); });
    b.addEventListener('click', function () {
      pinned = (pinned === m) ? null : m;
      buttons.forEach(function (x) {
        x.setAttribute('aria-pressed', +x.dataset.m === pinned ? 'true' : 'false');
      });
      pinned === null ? clear() : showMonth(pinned);
    });
    b.addEventListener('blur', clear);
  });

  rows.forEach(function (row) {
    row.addEventListener('pointerenter', function () {
      if (pinned !== null) return;
      rows.forEach(function (r) { r.classList.toggle('dim', r !== row); });
      caption.textContent = row.dataset.name + ': ' +
        MONTHS[+row.dataset.from] + ' through ' + MONTHS[+row.dataset.to] + '.';
    });
  });

  cal.addEventListener('pointerleave', clear);
})();

/* ---------- "Quote this service" links pre-fill the form ---------- */
(function () {
  var select = document.getElementById('qf-service');
  if (!select) return;
  document.querySelectorAll('.svc-quote').forEach(function (link) {
    link.addEventListener('click', function () {
      select.value = link.dataset.service;
      select.classList.add('flash');
      setTimeout(function () { select.classList.remove('flash'); }, 1600);
    });
  });
})();

/* ---------- Quote form ---------- */
(function () {
  var form = document.getElementById('quote-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var setStatus = function (msg) { if (status) status.textContent = msg; };

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = form.querySelector('#qf-name');
    var phone = form.querySelector('#qf-phone');
    var firstEmpty = null;
    if (name && !name.value.trim()) firstEmpty = name;
    else if (phone && !phone.value.trim()) firstEmpty = phone;

    if (firstEmpty) {
      setStatus('Please add your name and phone number so we can reach you.');
      firstEmpty.focus();
      return;
    }

    var val = function (id) {
      var el = form.querySelector('#' + id);
      return el ? el.value.trim() : '';
    };

    var subject = 'Quote request — ' + val('qf-service');
    var body = [
      'Name: '    + val('qf-name'),
      'Phone: '   + val('qf-phone'),
      'Email: '   + (val('qf-email') || '—'),
      'Service: ' + val('qf-service'),
      '',
      val('qf-message') || '(no message)'
    ].join('\n');

    window.location.href = 'mailto:improvewithinspire@gmail.com'
      + '?subject=' + encodeURIComponent(subject)
      + '&body='    + encodeURIComponent(body);

    setStatus('Opening your email app…');
    form.reset();
  });
})();

