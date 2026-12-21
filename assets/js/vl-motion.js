/* Verdant motion layer
   1. Scroll progress bar: a 3px rail on the top edge that fills as the page
      scrolls down and empties on the way back up.
   2. Hero-to-section transition: the full-bleed hero fades into the colour of
      the section below it, and its copy drifts up and dims as it scrolls out
      (pattern adapted from Osmo's "Parallax Scrolling" on 21st.dev, rebuilt
      on the site's vendored GSAP ScrollTrigger instead of React and Lenis).
   Reduced motion: the bar still reports position; the drift is switched off. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- 1. progress bar ------------------------------------------------- */
  var bar = document.createElement('div');
  bar.className = 'vl-progress';
  bar.setAttribute('aria-hidden', 'true');
  bar.innerHTML = '<span class="vl-progress__fill"></span>';
  document.body.appendChild(bar);
  var fill = bar.firstChild;
  var queued = false;

  function paint() {
    queued = false;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    fill.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
  }
  function queue() {
    if (!queued) { queued = true; window.requestAnimationFrame(paint); }
  }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);
  paint();

  /* ---- 2. hero transition --------------------------------------------- */
  var HEROES = '.home-hero, .about-profile-hero, .publications-hero, .portfolio-hero, ' +
    '.skills-hero, .community-hero, .certificates-hero, .press-hero, .map9-hero, .gallery-morph, main.video-watch';
  var hero = document.querySelector(HEROES);
  if (!hero) return;
  hero.classList.add('vl-hero-seam');
  /* a child element, so heroes that already use ::before/::after keep them */
  var fade = document.createElement('div');
  fade.className = 'vl-hero-seam__fade';
  fade.setAttribute('aria-hidden', 'true');
  hero.appendChild(fade);

  function solidBackground(el) {
    while (el && el !== document.documentElement) {
      var bg = window.getComputedStyle(el).backgroundColor;
      var alpha = bg.match(/rgba\([^)]*,\s*([\d.]+)\)$/);
      if (bg && bg !== 'transparent' && !(alpha && parseFloat(alpha[1]) < 0.9)) {
        if (!alpha) return bg;
        /* near-opaque: blend over the page colour so the fade ends exactly */
        var a = parseFloat(alpha[1]), top = rgb(bg), base = rgb(window.getComputedStyle(document.body).backgroundColor);
        return 'rgb(' + [0, 1, 2].map(function (k) { return Math.round(top[k] * a + base[k] * (1 - a)); }).join(', ') + ')';
      }
      el = el.parentElement;
    }
    return window.getComputedStyle(document.body).backgroundColor;
  }
  function nextSection() {
    var el = hero.nextElementSibling;
    while (el && (el.offsetHeight === 0 || /^(SCRIPT|STYLE|TEMPLATE)$/.test(el.tagName))) {
      el = el.nextElementSibling;
    }
    return el || hero.parentElement;
  }
  /* ---- 3. section-to-section seams ------------------------------------
     Every join between two stacked sections whose backgrounds differ gets a
     soft fade from the upper section into the lower one's colour. The
     footer counts as the last section. Recomputed on theme change. */
  function rgb(str) {
    var m = (str || '').match(/[\d.]+/g);
    return m ? m.slice(0, 3).map(Number) : [0, 0, 0];
  }
  function luminance(str) {
    var c = rgb(str).map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function differs(a, b) {
    var x = rgb(a), y = rgb(b);
    return Math.abs(x[0] - y[0]) + Math.abs(x[1] - y[1]) + Math.abs(x[2] - y[2]) > 18;
  }
  function stack() {
    var list = [];
    var el = hero;
    while (el) {
      if (el.offsetHeight > 0 && !/^(SCRIPT|STYLE|TEMPLATE)$/.test(el.tagName) &&
          window.getComputedStyle(el).position !== 'fixed') list.push(el);
      el = el.nextElementSibling;
    }
    var footer = document.querySelector('footer#contact');
    if (footer && list.indexOf(footer) === -1) list.push(footer);
    return list;
  }
  function host(el) {
    el.classList.add('vl-seam-host');
    if (window.getComputedStyle(el).position === 'static') el.style.position = 'relative';
    return el;
  }
  function setSeams() {
    hero.style.setProperty('--vl-seam', solidBackground(nextSection()));
    var list = stack();
    for (var i = 1; i < list.length - 1; i++) {
      var upper = list[i];
      var upperBg = solidBackground(upper);
      var lowerBg = solidBackground(list[i + 1]);
      var lower = list[i + 1];
      var seam = upper.querySelector(':scope > .vl-seam');
      var edge = lower.querySelector(':scope > .vl-edge');
      var contrast = Math.abs(luminance(upperBg) - luminance(lowerBg)) > 0.5;
      /* light<->dark joins get a crisp edge with a mint hairline; a colour
         fade between them passes through grey. Same-family joins fade. */
      var wantFade = differs(upperBg, lowerBg) && !contrast;
      if (seam) seam.hidden = !wantFade;
      if (edge) edge.hidden = !contrast;
      if (wantFade && !seam) {
        seam = document.createElement('div');
        seam.className = 'vl-seam';
        seam.setAttribute('aria-hidden', 'true');
        host(upper).appendChild(seam);
      }
      if (contrast && !edge) {
        edge = document.createElement('div');
        edge.className = 'vl-edge';
        edge.setAttribute('aria-hidden', 'true');
        host(lower).insertBefore(edge, lower.firstChild);
      }
      if (edge) edge.setAttribute('data-on', luminance(lowerBg) < 0.2 ? 'dark' : 'light');
      /* the lower section rises over the upper one as a rounded sheet, when it
         paints its own background (a transparent one would show nothing) */
      var ownBg = window.getComputedStyle(lower).backgroundColor;
      var ownSolid = ownBg && ownBg !== 'transparent' && !/,\s*0\)$/.test(ownBg);
      lower.classList.toggle('vl-sheet', contrast && ownSolid);
      lower.classList.toggle('vl-sheet--on-dark', luminance(upperBg) < 0.2);
      upper.style.setProperty('--vl-seam', lowerBg);
    }
  }
  setSeams();
  window.addEventListener('load', setSeams);
  /* theme switches animate background-color, so read again once they settle */
  new MutationObserver(function () {
    window.requestAnimationFrame(setSeams);
    window.setTimeout(setSeams, 450);
    window.setTimeout(setSeams, 1000);
  })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['data-v2-theme', 'class'] });

  function drift() {
    if (reduce.matches || !window.gsap || !window.ScrollTrigger) return;
    window.gsap.registerPlugin(window.ScrollTrigger);
    var copy = hero.querySelector(
      '.home-hero__content, .about-profile-hero__copy, .publications-hero__copy, .portfolio-hero__copy, ' +
      '.skills-hero__copy, .community-hero__copy, .certificates-hero__copy, .press-hero__content, .map9-hero__content'
    );
    if (!copy) return;
    window.gsap.to(copy.classList.contains('reveal') ? copy.children : copy, {
      y: -56,
      opacity: 0.35,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.4 }
    });
  }
  if (document.readyState === 'complete') drift();
  else window.addEventListener('load', drift);
})();
