/* Background piano music shared by every page template (Dec 2026).
 *
 * Plays /assets/audio/piano-instrumental.mp3, made from
 * apalonbeats-piano-instrumental-597106.mp3 (supplied by Valentine, Dec 2026).
 * This replaces the two Web Audio synth engines that used to live in
 * v3-template.js and v2-toolbar.js.
 *
 * Loudness (fixed 11 Dec 2026, "music far too quiet"):
 *  - The source master is quiet: -20.3 LUFS integrated, peaks -1.5 dBTP.
 *    The asset is now +4.5 dB with a 5 ms lookahead limiter catching the
 *    few piano hammer peaks (0.045% of samples, max 4.6 dB), measured at
 *    -16.0 LUFS / -1.7 dBTP / LRA 9.9 LU, encoded 128 kbps from the original.
 *  - TARGET_VOLUME was 0.32, a further -9.9 dB, so playback sat near
 *    -30 LUFS. It is now 0.85 (-1.4 dB): about -17.4 LUFS, comfortably
 *    audible, with headroom left so the device volume keys stay in charge.
 *  - iOS Safari ignores element.volume (always 1.0); there the asset's own
 *    -16 LUFS level applies and the fades are skipped, which is fine.
 *
 * Behaviour kept from the old engines:
 *  - the mute choice persists under the same localStorage key;
 *  - browsers block autoplay, so if the visitor has not muted, playback
 *    starts on their first click, key press or touch;
 *  - a click on the toggle within 650 ms of that first gesture is ignored,
 *    so the same click cannot start and immediately stop the music.
 * Added:
 *  - the file is only downloaded once playback is wanted (preload="none");
 *  - fades in and out instead of cutting, and fades across the loop seam;
 *  - the playback position carries over between pages in the same tab.
 *
 * Usage: var player = window.VGBackgroundMusic(onChange);
 *        player.toggle(); player.isOn();
 * onChange(isOn) runs whenever the on/off state changes, so each template
 * can update its own button.
 */
(function () {
  'use strict';

  var SRC = '/assets/audio/piano-instrumental.mp3?v=20261211-lufs16';
  var MUTE_KEY = 'vg-v2-audio-muted';
  var POSITION_KEY = 'vg-bg-music-position';
  var TARGET_VOLUME = 0.85;
  var FADE_IN_MS = 1200;
  var FADE_OUT_MS = 700;
  var LOOP_FADE_SECONDS = 2.5;

  var instance = null;

  function readMuted() {
    try { return localStorage.getItem(MUTE_KEY) === 'true'; } catch (e) { return false; }
  }
  function writeMuted(muted) {
    try { localStorage.setItem(MUTE_KEY, muted ? 'true' : 'false'); } catch (e) { /* storage blocked */ }
  }

  function create(onChange) {
    var listeners = [];
    var audio = null;
    var isOn = !readMuted();
    var fadeFrame = 0;
    var startedFromGestureAt = 0;
    var loopFading = false;

    function notify() {
      listeners.forEach(function (fn) { try { fn(isOn); } catch (e) { /* listener error */ } });
    }

    function ensureAudio() {
      if (audio) return audio;
      audio = new Audio();
      audio.preload = 'none';
      audio.loop = false;
      audio.volume = 0;
      audio.src = SRC;
      try {
        var saved = parseFloat(sessionStorage.getItem(POSITION_KEY));
        if (saved > 0) {
          audio.addEventListener('loadedmetadata', function () {
            if (saved < audio.duration - LOOP_FADE_SECONDS) audio.currentTime = saved;
          }, { once: true });
        }
      } catch (e) { /* storage blocked */ }
      audio.addEventListener('timeupdate', function () {
        if (!isOn || loopFading || !audio.duration) return;
        if (audio.duration - audio.currentTime <= LOOP_FADE_SECONDS) {
          loopFading = true;
          fadeTo(0, LOOP_FADE_SECONDS * 1000 - 200);
        }
      });
      audio.addEventListener('ended', function () {
        loopFading = false;
        if (!isOn) return;
        audio.currentTime = 0;
        play();
      });
      return audio;
    }

    function fadeTo(target, duration, done) {
      cancelAnimationFrame(fadeFrame);
      var start = audio.volume;
      var startedAt = performance.now();
      function step(now) {
        var t = Math.min(1, (now - startedAt) / Math.max(1, duration));
        audio.volume = Math.max(0, Math.min(1, start + (target - start) * t));
        if (t < 1) fadeFrame = requestAnimationFrame(step);
        else if (done) done();
      }
      fadeFrame = requestAnimationFrame(step);
    }

    function play() {
      var a = ensureAudio();
      var attempt = a.play();
      if (attempt && attempt.catch) {
        attempt.catch(function () { /* blocked until a user gesture; the gesture listener retries */ });
      }
      fadeTo(TARGET_VOLUME, FADE_IN_MS);
    }

    function pause() {
      if (!audio) return;
      fadeTo(0, FADE_OUT_MS, function () { if (!isOn) audio.pause(); });
    }

    function isWaitingForUnlock() {
      return isOn && (!audio || audio.paused);
    }

    function setOn(next) {
      isOn = next;
      writeMuted(!isOn);
      if (isOn) play(); else pause();
      notify();
    }

    function toggle() {
      if (isWaitingForUnlock()) { play(); notify(); return; }
      if (isOn && startedFromGestureAt && Date.now() - startedFromGestureAt < 650) return;
      setOn(!isOn);
    }

    if (isOn) {
      var startOnFirstGesture = function () {
        startedFromGestureAt = Date.now();
        play();
        ['pointerdown', 'keydown', 'touchstart'].forEach(function (type) {
          document.removeEventListener(type, startOnFirstGesture);
        });
      };
      document.addEventListener('pointerdown', startOnFirstGesture, { once: true });
      document.addEventListener('keydown', startOnFirstGesture, { once: true });
      document.addEventListener('touchstart', startOnFirstGesture, { once: true, passive: true });
    }

    window.addEventListener('pagehide', function () {
      if (!audio) return;
      try { sessionStorage.setItem(POSITION_KEY, String(audio.currentTime || 0)); } catch (e) { /* storage blocked */ }
    });

    instance = {
      toggle: toggle,
      isOn: function () { return isOn; },
      subscribe: function (fn) { listeners.push(fn); fn(isOn); }
    };
    if (onChange) instance.subscribe(onChange);
    return instance;
  }

  window.VGBackgroundMusic = function (onChange) {
    if (instance) { if (onChange) instance.subscribe(onChange); return instance; }
    return create(onChange);
  };
})();
