// GR / EN switch at the top right of every page. The English text is in the HTML; an element with data-el
// carries its Greek text (data-el-content and data-el-title for the meta description and the tab title).
// A page with both languages written out (the privacy policies) marks each block with data-lang-block.
// The choice is kept in localStorage; the first visit follows the browser's language.
(() => {
  const KEY = 'gkgames.lang';
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) { /* storage blocked: follow the browser */ }
  const browser = /^el\b/i.test((navigator.languages && navigator.languages[0]) || navigator.language || '') ? 'el' : 'en';
  const root = document.documentElement;

  // remember each element's English text once, so switching back restores it
  const texts = [...document.querySelectorAll('[data-el]')];
  texts.forEach((el) => { el.dataset.en = el.textContent; });
  const titleEl = document.querySelector('title');
  const descEl = document.querySelector('meta[name="description"]');
  const titleEn = titleEl.textContent;
  const descEn = descEl && descEl.content;

  const apply = (lang) => {
    root.lang = lang;
    texts.forEach((el) => { el.textContent = lang === 'el' ? el.dataset.el : el.dataset.en; });
    if (root.dataset.elTitle) titleEl.textContent = lang === 'el' ? root.dataset.elTitle : titleEn;
    if (descEl && descEl.dataset.elContent) descEl.content = lang === 'el' ? descEl.dataset.elContent : descEn;
    document.querySelectorAll('[data-lang-block]').forEach((b) => { b.hidden = b.dataset.langBlock !== lang; });
    document.querySelectorAll('.langs button').forEach((b) => {
      const on = b.dataset.lang === lang;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', String(on));
    });
  };

  // either button flips the language, like the switch in the app
  document.querySelectorAll('.langs button').forEach((b) => b.addEventListener('click', () => {
    const lang = root.lang === 'el' ? 'en' : 'el';
    try { localStorage.setItem(KEY, lang); } catch (e) { /* not kept: fine */ }
    apply(lang);
  }));

  apply(saved === 'el' || saved === 'en' ? saved : browser);
})();
