// 日本語と英語の切替。選んだ言語は、この端末のブラウザに覚えておく（次に開いたとき・ほかのページでも同じ言語にする）。
// 覚えるのは「ja」か「en」の 2 文字だけで、どこにも送らない。
(function () {
  var KEY = 'tripdeck.lang';
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function remember(lang) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
  function apply(lang) {
    var en = lang === 'en';
    document.documentElement.classList.toggle('en', en);
    document.documentElement.lang = en ? 'en' : 'ja';
    var button = document.getElementById('langBtn');
    if (button) {
      button.textContent = en ? '日本語' : 'English';
      button.setAttribute('aria-label', en ? '日本語で表示' : 'Show in English');
    }
    var title = document.documentElement.getAttribute(en ? 'data-title-en' : 'data-title-ja');
    if (title) { document.title = title; }
  }
  var fromQuery = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
  var initial = fromQuery === 'en' || fromQuery === 'ja' ? fromQuery
    : stored() || ((navigator.language || 'ja').toLowerCase().indexOf('ja') === 0 ? 'ja' : 'en');
  apply(initial);
  window.toggleLang = function () {
    var next = document.documentElement.classList.contains('en') ? 'ja' : 'en';
    remember(next);
    apply(next);
  };
  document.addEventListener('DOMContentLoaded', function () { apply(document.documentElement.classList.contains('en') ? 'en' : 'ja'); });
})();
