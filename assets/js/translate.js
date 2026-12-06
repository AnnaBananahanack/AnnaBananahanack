const dictionaries = { es: getLangES, en: getLangEN, ca: getLangCA };

function loadLang(requestedLanguage) {
  const language = Object.hasOwn(dictionaries, requestedLanguage) ? requestedLanguage : 'es';
  const strings = dictionaries[language]();
  document.documentElement.lang = language;

  for (const element of document.querySelectorAll('[data-translate]')) {
    element.textContent = strings[element.dataset.translate];
  }
  for (const [marker, attribute] of [
    ['data-translate-alt', 'alt'],
    ['data-translate-label', 'aria-label'],
    ['data-translate-title', 'title'],
    ['data-translate-content', 'content']
  ]) {
    for (const element of document.querySelectorAll(`[${marker}]`)) {
      element.setAttribute(attribute, strings[element.getAttribute(marker)]);
    }
  }
  for (const button of document.querySelectorAll('[data-lang]')) {
    button.setAttribute('aria-pressed', button.dataset.lang === language);
  }

  try {
    localStorage.setItem('lang', language);
  } catch {
    // The displayed language is independent of storage.
  }
  document.dispatchEvent(new Event('site:language'));
}
