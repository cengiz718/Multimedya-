/* Vakit tema seçici: seçimi localStorage'da saklar ve <html data-theme> ayarlar. */
(function () {
  var KEY = 'vakit-theme';
  var saved = 'gold';
  try { saved = localStorage.getItem(KEY) || 'gold'; } catch (e) {}
  document.documentElement.setAttribute('data-theme', saved);

  function markChoices(theme) {
    document.querySelectorAll('[data-theme-choice]').forEach(function (btn) {
      var on = btn.getAttribute('data-theme-choice') === theme;
      btn.setAttribute('aria-checked', on ? 'true' : 'false');
      var badge = btn.querySelector('.theme-check');
      if (badge) badge.textContent = on ? 'Aktif' : '';
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    markChoices(saved);
    document.querySelectorAll('[data-theme-choice]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var theme = btn.getAttribute('data-theme-choice');
        document.documentElement.setAttribute('data-theme', theme);
        try { localStorage.setItem(KEY, theme); } catch (e) {}
        markChoices(theme);
      });
    });
  });
})();
