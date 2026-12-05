/* AXION Remote Services – site behaviour (loaded before Alpine). */
(function () {
  'use strict';
  var A = window.AXION || {};
  var track = function (name, params) {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {}
  };
  window.axionTrack = track;

  // ── First-touch attribution (stored for the session, sent with enquiries) ──
  try {
    if (!sessionStorage.getItem('axion_attr')) {
      var q = new URLSearchParams(location.search);
      sessionStorage.setItem('axion_attr', JSON.stringify({
        landing_page: location.pathname,
        referrer: document.referrer || '(direct)',
        utm_source: q.get('utm_source') || '', utm_medium: q.get('utm_medium') || '',
        utm_campaign: q.get('utm_campaign') || '', utm_term: q.get('utm_term') || '',
        gclid: q.get('gclid') || '',
      }));
    }
  } catch (e) {}
  var attribution = function () { try { return JSON.parse(sessionStorage.getItem('axion_attr') || '{}'); } catch (e) { return {}; } };

  // ── Click tracking: email / phone / WhatsApp / CTAs ──
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a,button');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('mailto:') === 0) track('contact_click', { method: 'email', link_url: href, page_path: location.pathname });
    else if (href.indexOf('tel:') === 0) track('contact_click', { method: 'phone', link_url: href, page_path: location.pathname });
    else if (href.indexOf('wa.me') > -1) track('contact_click', { method: 'whatsapp', page_path: location.pathname });
    if (a.dataset && a.dataset.track) track('cta_click', { cta_id: a.dataset.track, link_url: href, page_path: location.pathname });
  }, { passive: true });


  // ── Live clocks: [data-clock="<IANA zone>"] shows that zone's local time ──
  var fmtCache = {};
  var timeIn = function (tz) {
    try {
      fmtCache[tz] = fmtCache[tz] || new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: tz });
      return fmtCache[tz].format(new Date());
    } catch (e) { return ''; }
  };
  var tick = function () {
    var i, el, list = document.querySelectorAll('[data-clock]');
    for (i = 0; i < list.length; i++) { el = list[i]; var t = timeIn(el.getAttribute('data-clock')); if (t) el.textContent = t; }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', tick); else tick();
  setInterval(tick, 15000);

  document.addEventListener('alpine:init', function () {
    // ── Cookie / analytics consent (Google Consent Mode v2) ──
    window.Alpine.data('consent', function () {
      var stored = null;
      try { stored = localStorage.getItem('axion_consent'); } catch (e) {}
      return {
        show: !stored && !!A.ga,
        save: function (v) {
          try { localStorage.setItem('axion_consent', v); } catch (e) {}
          if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: v });
          this.show = false;
        },
        accept: function () { this.save('granted'); },
        decline: function () { this.save('denied'); },
      };
    });

    // ── Homepage hero slider: crossfade every 6s; pauses on hover, off-screen, hidden tab or reduced motion ──
    window.Alpine.data('heroSlider', function (count) {
      var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      return {
        n: 0, paused: calm, visible: true, tx: 0, timer: null,
        init: function () {
          var self = this;
          if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { self.visible = e[0].isIntersecting; }).observe(this.$el);
          this.timer = setInterval(function () { if (!self.paused && self.visible && !document.hidden) self.next(); }, 6000);
        },
        go: function (i) {
          this.n = (i + count) % count;
          // Restart the timer so a manual change gets a full slide duration.
          var self = this; clearInterval(this.timer);
          this.timer = setInterval(function () { if (!self.paused && self.visible && !document.hidden) self.next(); }, 6000);
        },
        next: function () { this.n = (this.n + 1) % count; },
        swipe: function (x) { var d = x - this.tx; if (Math.abs(d) > 40) this.go(this.n + (d < 0 ? 1 : -1)); },
      };
    });

    // ── Enquiry form ──
    window.Alpine.data('enquiryForm', function (opts) {
      return {
        f: { name: '', email: '', company: '', phone: '', country: '', service: '', message: '', website: '', consent: false },
        busy: false, error: '', started: false,
        init: function () {
          var self = this;
          this.$el.addEventListener('focusin', function () {
            if (!self.started) { self.started = true; track('form_start', { form_id: opts.source }); }
          }, { once: true });
        },
        submit: function () {
          var f = this.f;
          this.error = '';
          if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email) || !f.country || f.message.trim().length < 10) {
            this.error = 'Please complete your name, a valid email, your country and a short message (10+ characters).';
            return;
          }
          if (!f.consent) { this.error = 'Please tick the consent box so we can reply to your enquiry.'; return; }
          this.busy = true;
          var payload = Object.assign({}, f, attribution(), { form_source: opts.source, page: location.pathname,
            _subject: 'Website enquiry: ' + (f.service || 'General') + ' – ' + f.name + ' (' + f.country + ')', _replyto: f.email, _gotcha: f.website });
          var self = this;
          fetch(A.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })
            .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok !== false, j: j }; }); })
            .then(function (res) {
              if (!res.ok) throw new Error((res.j && res.j.error) || 'Request failed');
              track('generate_lead', { form_id: opts.source, service: f.service || '(not set)', country: f.country, page_path: location.pathname });
              try { sessionStorage.setItem('axion_lead', '1'); } catch (e) {}
              setTimeout(function () { location.href = '/thank-you/'; }, 300);
            })
            .catch(function () {
              self.busy = false;
              self.error = 'Sorry, your message could not be sent. Please email us directly — we will respond promptly.';
              track('form_error', { form_id: opts.source });
            });
        },
      };
    });
  });
})();

/* ── Motion layer: scroll reveals, counters, progress bar, parallax, back-to-top ──
   Progressive enhancement: nothing is hidden unless this script runs, and it does
   nothing at all for visitors who ask for reduced motion. */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  function ready(fn) { document.readyState !== 'loading' ? fn() : document.addEventListener('DOMContentLoaded', fn); }

  ready(function () {
    // Reading-progress bar (also useful with reduced motion: it only tracks the scroll position).
    var bar = document.createElement('div');
    bar.className = 'scroll-progress'; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    // Back-to-top button.
    var top = document.createElement('button');
    top.type = 'button'; top.className = 'to-top'; top.setAttribute('aria-label', 'Back to top');
    top.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
    top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
    document.body.appendChild(top);

    var parallax = reduce ? [] : [].slice.call(document.querySelectorAll('[data-parallax]'));
    var ticking = false;
    function onScroll() {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY, h = root.scrollHeight - innerHeight;
        bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
        top.classList.toggle('show', y > 700);
        for (var i = 0; i < parallax.length; i++) {
          var r = parallax[i].parentElement.getBoundingClientRect();
          if (r.bottom > 0 && r.top < innerHeight) parallax[i].style.transform = 'translate3d(0,' + (y * 0.25).toFixed(1) + 'px,0)';
        }
        ticking = false;
      });
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    if (reduce || !('IntersectionObserver' in window)) return;
    root.classList.add('js-motion');

    // Wrap each word of a heading in a mask so words can rise in one after another.
    // Only text nodes are touched, so inline markup (coloured spans, links) is kept.
    function splitWords(el) {
      var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [], n, i = 0;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(function (t) {
        var frag = document.createDocumentFragment();
        t.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          var w = document.createElement('span'), inner = document.createElement('span');
          w.className = 'wd'; inner.textContent = part; inner.style.setProperty('--i', i++);
          w.appendChild(inner); frag.appendChild(w);
        });
        t.parentNode.replaceChild(frag, t);
      });
      el.classList.add('split');
    }
    [].forEach.call(document.querySelectorAll('[data-split-now]'), function (h) {
      splitWords(h);
      setTimeout(function () { h.classList.add('in'); }, 60); // timer, not rAF: still fires if the tab starts in the background
    });

    // 1) Tag what should reveal. Ancestors are tagged first, so nested items never double-animate.
    var main = document.getElementById('main');
    if (!main) return;
    var sections = [].slice.call(main.children).filter(function (s) { return s.tagName === 'SECTION'; });
    var sel = 'h2, .h2, h2 + p, .lead, .grid > *, ol > li, ul.grid > li, dl > div, details, table, [data-reveal]';
    var items = [];
    sections.forEach(function (sec, si) {
      if (si === 0) return; // the banner has its own entrance
      [].forEach.call(sec.querySelectorAll(sel), function (el) {
        if (el.closest('form') || el.closest('.reveal') || el.closest('.split') || el.closest('[data-no-reveal]')) return;
        if (el.matches('h2, .h2')) { splitWords(el); items.push(el); return; }
        el.classList.add('reveal'); items.push(el);
      });
      [].forEach.call(sec.querySelectorAll('.overflow-hidden > img, .overflow-hidden > picture'), function (im) {
        im.classList.add('reveal-img'); items.push(im);
        // The curtain is drawn by the frame, so the observed image itself is never clipped.
        var f = im.parentElement; f.classList.add('curtain');
        if (getComputedStyle(f).position === 'static') f.style.position = 'relative';
      });
    });

    // Stagger siblings that share a parent.
    items.forEach(function (el) {
      if (!el.classList.contains('reveal')) return;
      var sib = [].filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal'); });
      var i = sib.indexOf(el);
      el.style.setProperty('--d', Math.min(i * 90, 450) + 'ms');
    });

    // 2) Anything already on screen stays put (no flash); the rest waits for the viewport.
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; io.unobserve(el);
        el.classList.add('in');
        if (el.classList.contains('reveal-img')) { el.parentElement.style.setProperty('--d', el.style.getPropertyValue('--d') || '0ms'); el.parentElement.classList.add('in'); }
        var d = parseInt(el.style.getPropertyValue('--d'), 10) || 0;
        // Hand the element back to its own styles (hover transitions etc.) once it has arrived.
        if (el.classList.contains('split')) return; // words stay in their final place
        setTimeout(function () {
          el.classList.remove('reveal', 'reveal-img', 'in'); el.style.removeProperty('--d');
          if (el.parentElement.classList.contains('curtain')) el.parentElement.classList.remove('curtain', 'in');
        }, d + 1500);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.92 && r.bottom > 0) {
        if (el.classList.contains('reveal-img')) el.parentElement.classList.remove('curtain');
        el.classList.remove('reveal', 'reveal-img', 'split'); return;
      }
      io.observe(el);
    });

    // 3) Count-up numbers: <b data-count="2021" data-from="2000">2021</b>
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; cio.unobserve(el);
        var to = +el.getAttribute('data-count'), from = +(el.getAttribute('data-from') || 0), t0 = performance.now(), dur = 1600;
        (function step(t) {
          var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(from + (to - from) * e);
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.6 });
    [].forEach.call(document.querySelectorAll('[data-count]'), function (el) { cio.observe(el); });

    // 4) Gentle 3D tilt on marked photos (fine pointers only).
    if (matchMedia('(pointer: fine)').matches) {
      [].forEach.call(document.querySelectorAll('[data-tilt]'), function (el) {
        el.addEventListener('mousemove', function (e) {
          var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
          el.style.transform = 'perspective(900px) rotateY(' + (x * 6).toFixed(2) + 'deg) rotateX(' + (-y * 6).toFixed(2) + 'deg)';
        });
        el.addEventListener('mouseleave', function () { el.style.transform = ''; });
      });

      // 5) Cursor spotlight: a soft glow follows the pointer across cards.
      [].forEach.call(document.querySelectorAll('#main .grid > *'), function (el) {
        var cs = getComputedStyle(el);
        if (cs.overflow !== 'hidden' || parseFloat(cs.borderTopLeftRadius) < 8) return;
        el.classList.add('spot');
        el.addEventListener('pointermove', function (e) {
          var r = el.getBoundingClientRect();
          el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
      });

      // 6) Magnetic call-to-action buttons: they lean slightly towards the pointer.
      [].forEach.call(document.querySelectorAll('#main .btn-accent, #main .btn-primary, #main .btn-white'), function (b) {
        b.addEventListener('pointermove', function (e) {
          var r = b.getBoundingClientRect();
          b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px';
        });
        b.addEventListener('pointerleave', function () { b.style.translate = ''; });
      });
    }
  });
})();
