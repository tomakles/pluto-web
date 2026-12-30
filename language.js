const picker = document.querySelector('.language select')
const supported = Array.from(picker.options, option => option.value)
const url = new URL(location.href)
const preferenceKey = 'pluto.language'
let savedLanguage
try {
  savedLanguage = localStorage.getItem(preferenceKey)
} catch {
  // Storage may be disabled in private browsing.
}
const preferred = navigator.languages.map(code => code.split('-')[0])
const language = [url.searchParams.get('lang'), savedLanguage, ...preferred]
  .find(code => supported.includes(code)) || 'sk'

picker.value = language
document.querySelector('.language span').textContent = language.toUpperCase()
picker.onchange = () => {
  try {
    localStorage.setItem(preferenceKey, picker.value)
  } catch {
    // The URL still keeps the selected language.
  }
  url.searchParams.set('lang', picker.value)
  location.assign(url)
}

const messages = translations[language] || {
  denied: 'Žiadosť ste zamietli. Pre Alexa naďalej platí pôvodný limit.',
  approved: 'Alex má na hru ďalších {n} minút. Potom sa hra znova zamkne.'
}
document.documentElement.lang = language
// The privacy and support pages hold every language, so they can be read without scripts.
const sections = document.querySelectorAll('.legal section')
sections.forEach(section => { section.hidden = section.lang !== language })
if (sections.length) document.title = document.querySelector('.legal section:not([hidden]) h1').textContent
if (url.searchParams.has('lang')) {
  document.querySelectorAll('a[href*=".html"]').forEach(link => { link.search = '?lang=' + language })
}
if (language !== 'sk') {
  picker.setAttribute('aria-label', messages.language)
  document.querySelectorAll('[data-text]').forEach(element => {
    element.textContent = messages[element.dataset.text]
  })
  document.querySelectorAll('[data-label]').forEach(element => {
    element.setAttribute('aria-label', messages[element.dataset.label])
  })
  document.querySelectorAll('[data-shot]').forEach(image => {
    image.src = 'shots/' + image.dataset.shot + '-' + language + '.webp'
  })
  const player = document.querySelector('.player')
  if (player) {
    document.title = messages.guides + ' – Pluto'
    document.querySelector('meta[name="description"]').content = messages.guidesIntro
    Object.assign(player.dataset, {
      parent: messages.parentPhone, child: messages.childPhone, pause: messages.pause, play: messages.play
    })
  } else if (!sections.length) {
    document.title = 'Pluto – ' + messages.title
    document.querySelector('meta[name="description"]').content = messages.intro
    document.querySelector('nav').setAttribute('aria-label', messages.nav)
    document.querySelector('.menu').setAttribute('aria-label', messages.menu)
    document.querySelector('dialog form button').setAttribute('aria-label', messages.close)
    document.querySelectorAll('.choices button').forEach(button => {
      button.textContent = new Intl.NumberFormat(language, {
        style: 'unit', unit: 'minute', unitDisplay: 'short'
      }).format(parseInt(button.textContent, 10))
    })
  }
}
