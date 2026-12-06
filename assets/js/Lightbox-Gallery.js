if (document.querySelector('[data-bss-baguettebox]')) {
  baguetteBox.run('[data-bss-baguettebox]', { animation: 'slideIn' });
  const strings = dictionaries[document.documentElement.lang]();
  for (const [id, key] of [
    ['previous-button', 'galleryPrevious'],
    ['next-button', 'galleryNext'],
    ['close-button', 'galleryClose']
  ]) {
    const button = document.querySelector('#baguetteBox-overlay #' + id);
    if (button) {
      button.dataset.translateLabel = key;
      button.setAttribute('aria-label', strings[key]);
    }
  }
}
