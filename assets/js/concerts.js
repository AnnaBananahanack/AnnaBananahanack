const upcoming = document.querySelector('#proximos');
const archive = document.querySelector('#archivo');
const upcomingLinks = upcoming.querySelectorAll('[data-href-en]');
for (const link of upcomingLinks) {
  link.dataset.hrefEs = link.getAttribute('href');
}

// Use the venue's calendar day even when the visitor is in another time zone.
const madridDate = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit'
});
const today = madridDate.format(new Date());
const pastShows = [...upcoming.children].filter(show => show.querySelector('time').dateTime < today);
for (const show of pastShows.reverse()) {
  const link = show.querySelector('.button');
  if (link) {
    link.className = 'text-link';
    link.querySelector('[data-translate]').dataset.translate = 'eventInfo';
  }
  archive.prepend(show);
}
document.querySelector('#sin-fechas').hidden = upcoming.children.length > 0;

const fullArchive = document.querySelector('#archivo-completo');
const olderShows = [...archive.children].slice(3);
fullArchive.querySelector('ul').append(...olderShows);
fullArchive.hidden = olderShows.length === 0;

function localizeConcerts() {
  const language = document.documentElement.lang;
  const locale = { ca: 'ca-ES', en: 'en-GB', es: 'es-ES' }[language];
  const monthYear = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric', timeZone: 'UTC' });
  const fullDate = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

  for (const time of document.querySelectorAll('#conciertos time')) {
    const date = new Date(time.dateTime);
    const visualMonth = time.querySelector('span');
    if (visualMonth) {
      visualMonth.textContent = monthYear.format(date);
    } else {
      time.textContent = fullDate.format(date);
    }
    time.setAttribute('aria-label', fullDate.format(date));
  }
  for (const link of upcomingLinks) {
    link.href = link.getAttribute('data-href-' + language) || link.dataset.hrefEs;
  }
  for (const show of pastShows) {
    const label = show.querySelector('[data-translate="eventInfo"]');
    if (label) {
      label.textContent = dictionaries[language]().eventInfo;
    }
  }
}

localizeConcerts();
document.addEventListener('site:language', localizeConcerts);
