/* Dark or beige colors. Loaded in <head> so the page never flashes the wrong ones. */
(function () {
  'use strict';

  const KEY = 'site.theme';
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
  let choice = null; // null until the visitor picks one: follow the system setting

  function read() {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'dark' || saved === 'beige') choice = saved;
    } catch (e) {
      /* storage unavailable: follow the system setting */
    }
  }

  function apply() {
    const theme = choice || (systemDark.matches ? 'dark' : 'beige');
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('[data-theme-choice]').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.themeChoice === theme))
    );
  }

  function choose(theme) {
    choice = theme;
    try {
      localStorage.setItem(KEY, theme);
    } catch (e) {
      /* storage unavailable: the choice lasts until the page closes */
    }
    apply();
  }

  read();
  apply();
  systemDark.addEventListener('change', apply);
  // Going back can show a page kept in memory from before the choice changed.
  window.addEventListener('pageshow', () => { read(); apply(); });
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.theme-switch').forEach((s) => { s.hidden = false; });
    document.querySelectorAll('[data-theme-choice]').forEach((b) =>
      b.addEventListener('click', () => choose(b.dataset.themeChoice))
    );
    apply();
  });
})();
