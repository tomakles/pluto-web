const picker = document.querySelector('.language select')
const supported = Array.from(picker.options, option => option.value)
const url = new URL(location.href)
const preferenceKey = 'gocharli.language'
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
if (language !== 'sk') {
  document.documentElement.lang = language
  document.title = 'GoCharli – ' + messages.title
  document.querySelector('meta[name="description"]').content = messages.intro
  picker.setAttribute('aria-label', messages.language)
  document.querySelector('nav').setAttribute('aria-label', messages.nav)
  document.querySelector('.menu').setAttribute('aria-label', messages.menu)
  document.querySelector('dialog form button').setAttribute('aria-label', messages.close)
  document.querySelectorAll('[data-text]').forEach(element => {
    element.textContent = messages[element.dataset.text]
  })
  document.querySelectorAll('.choices button').forEach(button => {
    button.textContent = new Intl.NumberFormat(language, {
      style: 'unit', unit: 'minute', unitDisplay: 'short'
    }).format(parseInt(button.textContent, 10))
  })
}
