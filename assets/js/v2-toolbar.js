// Floating toolbar: four-way theme cycle (dark/dim/light/bright),
// soft classical piano ambient audio with mute, and scroll-to-top. Replaces
// the old dark/light-only toggle + jazz-chord ambient audio in the pre-v2 site.js.
(function () {
  // "light" is the default/no-attribute theme (bright, vibrant seasonal
  // palette on a cream background) -- dark/dim/bright are all explicit
  // [data-v2-theme] overrides now, dark included.
  var THEME_KEY = 'vg-v2-theme';
  var THEMES = ['light', 'bright', 'dim', 'dark'];
  var DEFAULT_THEME = 'light';
  var THEME_LABELS = { dark: 'Dark', dim: 'Dim', light: 'Light', bright: 'Bright' };
  var saved = localStorage.getItem(THEME_KEY);
  var currentTheme = THEMES.indexOf(saved) !== -1 ? saved : DEFAULT_THEME;
  if (currentTheme !== DEFAULT_THEME) document.documentElement.setAttribute('data-v2-theme', currentTheme);

  // Background piano music: shared player in bg-music.js.
  var vgAudioV2 = (function () {
    var button = null;
    function syncButton(isOn) {
      if (!button) return;
      button.setAttribute('aria-pressed', isOn ? 'true' : 'false');
      var onIcon = button.querySelector('.icon-audio-on');
      var offIcon = button.querySelector('.icon-audio-off');
      if (onIcon) onIcon.hidden = !isOn;
      if (offIcon) offIcon.hidden = isOn;
      var label = button.querySelector('.v2-toolbar__label');
      if (label) label.textContent = isOn ? 'Mute piano' : 'Play piano';
    }
    var player = window.VGBackgroundMusic ? window.VGBackgroundMusic(syncButton) : null;
    return {
      toggle: function () { if (player) player.toggle(); },
      setButton: function (btn) { button = btn; if (player) syncButton(player.isOn()); }
    };
  })();

  function buildToolbar() {
    var toolbar = document.createElement('div');
    toolbar.className = 'v2-toolbar';
    toolbar.innerHTML =
      '<button type="button" class="v2-toolbar__btn v2-toolbar__btn--audio" aria-label="Toggle piano audio" aria-pressed="false">' +
        '<span class="v2-toolbar__label">Play piano</span>' +
        '<svg class="icon-audio-off" width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M18 9l4 6M22 9l-4 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' +
        '<svg class="icon-audio-on" width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true" hidden><path d="M4 9v6h4l5 4V5L8 9H4z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M17 8.5a5 5 0 0 1 0 7M19.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' +
      '</button>' +
      '<button type="button" class="v2-toolbar__btn v2-toolbar__btn--theme" aria-label="Cycle theme">' +
        '<span class="v2-toolbar__label" data-theme-label></span>' +
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.6"/><path d="M12 2.5v2M12 19.5v2M21.5 12h-2M4.5 12h-2M18.4 5.6l-1.4 1.4M7 17l-1.4 1.4M18.4 18.4l-1.4-1.4M7 7 5.6 5.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>' +
      '</button>' +
      '<button type="button" class="v2-toolbar__btn v2-toolbar__btn--top" aria-label="Back to top">' +
        '<span class="v2-toolbar__label">Top</span>' +
        '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '</button>';
    document.body.appendChild(toolbar);

    var audioBtn = toolbar.querySelector('.v2-toolbar__btn--audio');
    var themeBtn = toolbar.querySelector('.v2-toolbar__btn--theme');
    var topBtn = toolbar.querySelector('.v2-toolbar__btn--top');
    var themeLabel = toolbar.querySelector('[data-theme-label]');

    vgAudioV2.setButton(audioBtn);
    audioBtn.addEventListener('click', function () { vgAudioV2.toggle(); });

    function updateThemeLabel() { themeLabel.textContent = THEME_LABELS[currentTheme] + ' theme'; }
    updateThemeLabel();
    themeBtn.addEventListener('click', function () {
      var idx = (THEMES.indexOf(currentTheme) + 1) % THEMES.length;
      currentTheme = THEMES[idx];
      if (currentTheme === DEFAULT_THEME) document.documentElement.removeAttribute('data-v2-theme');
      else document.documentElement.setAttribute('data-v2-theme', currentTheme);
      localStorage.setItem(THEME_KEY, currentTheme);
      updateThemeLabel();
    });

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });

    // Dock the toolbar above the footer instead of letting a fixed
    // bottom-right position sit permanently on top of it -- once the
    // footer's top edge scrolls above the toolbar's resting spot, lift
    // the toolbar by exactly how much of the footer is now showing.
    var footer = document.querySelector('.site-footer');
    function updateToolbarPosition() {
      topBtn.classList.toggle('is-visible', window.scrollY > 480);
      if (!footer) return;
      var baseGap = window.innerWidth <= 640 ? 14 : 20;
      var footerVisible = window.innerHeight - footer.getBoundingClientRect().top;
      toolbar.style.bottom = (footerVisible > 0 ? footerVisible + baseGap : baseGap) + 'px';
    }
    window.addEventListener('scroll', updateToolbarPosition, { passive: true });
    window.addEventListener('resize', updateToolbarPosition);
    updateToolbarPosition();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildToolbar);
  } else {
    buildToolbar();
  }
})();
