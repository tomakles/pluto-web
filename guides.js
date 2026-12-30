// The guides of the app, drawn again for the web. The texts come from guides-data.js.
const drawings = {
  gear: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.8"/><path stroke-width="3" d="M12 2.6v1.6m0 15.6v1.6M2.6 12h1.6m15.6 0h1.6M5.35 5.35l1.15 1.15m11 11 1.15 1.15M5.35 18.65l1.15-1.15m11-11 1.15-1.15"/>',
  keyboard: '<rect x="1.5" y="5" width="21" height="14" rx="3"/><path d="M6 9.5h.01M10 9.5h.01M14 9.5h.01M18 9.5h.01M7.5 14.5h9"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18.5h2"/>',
  call: '<path d="M7 3 4 5c0 8 7 15 15 15l2-3-4-3-3 2c-2-1-4-3-5-5l2-3Z"/>',
  people: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M16 4.3a4 4 0 0 1 0 7.4M18.5 15.5c2.3.9 3.5 2.7 3.5 5.5"/>',
  person: '<circle cx="12" cy="8" r="4"/><path d="M5 21c0-4 3-6 7-6s7 2 7 6"/>',
  invite: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6 2 0 4 .6 5.3 1.700M19 9v6m-3-3h6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  mail: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m3 7 9 7 9-7"/>',
  check: '<path d="m5 13 4.5 4.500L19 7"/>',
  done: '<circle cx="12" cy="12" r="9.5"/><path d="m8 12.5 2.8 2.800L16 9.5"/>',
  circle: '<circle cx="12" cy="12" r="9.5"/>',
  code: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3m4-3v.01M14 21h.01M18 21h3v-3"/>',
  camera: '<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>',
  download: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7v9m-3.5-3.500L12 16l3.5-3.5"/>',
  map: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2ZM9 4v14m6-12v14"/>',
  pin: '<path d="M12 22C8 17.5 5 13.5 5 9.500a7 7 0 0 1 14 0c0 4-3 8-7 12.500Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  arrow: '<path d="M21 3 3 10l8 3 3 8Z"/>',
  lock: '<rect x="4" y="10.5" width="16" height="11" rx="3"/><path d="M8 10.500V7a4 4 0 0 1 8 0v3.5"/>',
  unlock: '<rect x="3" y="10.5" width="14" height="11" rx="3"/><path d="M13 10.500V7a4 4 0 0 1 8 0v1.5"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6.500V12l4 2"/>',
  bag: '<path d="M5 21V10a7 7 0 0 1 14 0v11ZM9 3.500V2h6v1.500M8 21v-6h8v6M10 9h4"/>',
  moon: '<path d="M20 14A8.5 8.5 0 0 1 10 4a8.5 8.5 0 1 0 10 10Z"/>',
  tap: '<path d="M9 12V5a2 2 0 0 1 4 0v6l5 1.500c1.5.5 2 1.5 1.7 3L19 21H10l-5-6c1-1.5 2.5-1.5 4 0Z"/>',
  game: '<path d="M7 7h10c4 0 5 11 3 12-2 .5-3-3-5-3H9c-2 0-3 3.5-5 3C2 18 3 7 7 7ZM8 10v3m-1.5-1.500h3M16 11.500h.01"/>',
  video: '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3Z"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/>',
  hourglass: '<path d="M6 2h12M6 22h12M7 2c0 6 5 7 5 10S7 16 7 22M17 2c0 6-5 7-5 10s5 4 5 10"/>',
  heart: '<path d="M12 21C9 18 2 14 2 8.5 2 3 8 1 12 6c4-5 10-3 10 2.500C22 14 15 18 12 21Z"/>',
  hand: '<path d="M7 13V6a1.5 1.5 0 0 1 3 0V4a1.5 1.5 0 0 1 3 0v1.500a1.5 1.5 0 0 1 3 0V8a1.5 1.5 0 0 1 3 0v7c0 4-3 7-6.5 7S7 20 4 15c1-1.5 2-1.5 3-2Z"/>',
  key: '<circle cx="8" cy="8" r="5"/><path d="m11.5 11.5 9 9M16 16l3-3"/>',
  sun: '<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.500m13 13L20 20M4 20l1.5-1.500m13-13L20 4"/>',
  guard: '<path d="M12 2C9.5 4 7 5 4 5.5 4 14 6 19 12 22c6-3 8-8 8-16.500C17 5 14.5 4 12 2Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  screen: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  record: '<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="4"/>',
  bubble: '<path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/>',
  star: '<path d="m12 2.5 3 6.2 6.8.9-5 4.7 1.3 6.7-6.1-3.300L5.9 21l1.3-6.7-5-4.7 6.8-.900Z"/>',
  bed: '<path d="M2 20v-6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v6M2 17h20M5 12V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5"/>',
  fork: '<path d="M7 2v20M4 2v5a3 3 0 0 0 6 0V2m7 20V2c-3 1-4 5-4 11h4"/>',
  paw: '<circle cx="5" cy="11" r="1.8"/><circle cx="9.5" cy="6" r="1.8"/><circle cx="14.5" cy="6" r="1.8"/><circle cx="19" cy="11" r="1.8"/><path d="M12 11c-3 0-6 4-6 7 0 4 4 2 6 2s6 2 6-2c0-3-3-7-6-7Z"/>',
  sign: '<path d="M3 20h18M4 15c4-1 8-11 5-12-3 0-3 12 0 12 2 0 3-5 4-5s0 4 1.5 4 1.5-3 3-3 .5 3 3.5 2"/>',
  share: '<path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/>',
  switches: '<rect x="2" y="4" width="20" height="7" rx="3.5"/><circle cx="18" cy="7.5" r="1"/><rect x="2" y="14" width="20" height="7" rx="3.5"/><circle cx="6" cy="17.5" r="1"/>',
  search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
  smile: '<circle cx="12" cy="12" r="9.5"/><path d="M8 14c2 3 6 3 8 0M9 9h.01M15 9h.01"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  home: '<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
  grid: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  chart: '<path stroke-width="4" d="M5 20v-6m7 6V8m7 12V4"/>',
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10"/>',
  flag: '<path d="M5 22V3m0 1h14l-3 5 3 5H5"/>',
  brush: '<path d="M20 3c-6 3-10 7-11 10l2 2c3-1 7-5 9-12ZM8 14c-3 0-3 4-6 5 3 2 9 1 9-2Z"/>',
  note: '<circle cx="6.5" cy="18" r="3"/><circle cx="17.5" cy="16" r="3"/><path d="M9.5 18V5l11-2v13"/>',
  ban: '<circle cx="12" cy="12" r="9.5"/><path d="m5.3 5.3 13.4 13.4"/>'
}
const icons = {
  'gearshape.fill': 'gear', gear: 'gear', 'keyboard.fill': 'keyboard', keyboard: 'keyboard', iphone: 'phone', 'apps.iphone': 'phone', 'phone.fill': 'call',
  'person.3.fill': 'people', 'person.2.fill': 'people', 'person.2': 'people', 'person.crop.circle.fill': 'person', 'person.badge.plus': 'invite',
  'plus.circle.fill': 'plus', 'plus.circle': 'plus', plus: 'plus', 'envelope.fill': 'mail', checkmark: 'check', 'checkmark.circle.fill': 'done', circle: 'circle',
  qrcode: 'code', 'qrcode.viewfinder': 'code', 'camera.fill': 'camera', 'arrow.down.circle.fill': 'download', 'map.fill': 'map', 'mappin.circle.fill': 'pin',
  'location.fill': 'arrow', 'lock.fill': 'lock', 'lock.open.fill': 'unlock', timer: 'clock', 'backpack.fill': 'bag', 'moon.stars.fill': 'moon', 'hand.tap.fill': 'tap',
  'gamecontroller.fill': 'game', 'play.rectangle.fill': 'video', 'book.fill': 'book', hourglass: 'hourglass', 'heart.fill': 'heart', 'hand.raised.fill': 'hand',
  'key.fill': 'key', 'sun.max.fill': 'sun', 'checkmark.shield.fill': 'guard', display: 'screen', 'record.circle': 'record', 'bubble.left.fill': 'bubble',
  'star.fill': 'star', 'bed.double.fill': 'bed', 'fork.knife': 'fork', 'dog.fill': 'paw', signature: 'sign', 'square.and.arrow.up': 'share', 'switch.2': 'switches',
  magnifyingglass: 'search', 'face.smiling': 'smile', 'chevron.left': 'back',
  'clock.fill': 'clock', 'chart.bar.fill': 'chart', 'cube.fill': 'cube', 'flag.checkered': 'flag', 'paintbrush.fill': 'brush', 'music.note': 'note', nosign: 'ban'
}
const texts = guides.words[language]
const tabs = ['clock', 'grid', 'home', 'map', 'gear']
const unit = (name, count) => new Intl.NumberFormat(language, { style: 'unit', unit: name, unitDisplay: 'short' }).format(count)
const time = minutes => new Intl.DateTimeFormat(language, { hour: 'numeric', minute: '2-digit' }).format(new Date(2026, 0, 1, 0, minutes))
// A number of a text, a sign, minutes or hours of the day.
function say(value) {
  if (typeof value === 'number') return texts[value]
  if (value.clock) return value.clock.map(time).join(' – ')
  if (!value.min) return value
  const hours = Math.floor(value.min / 60)
  return [hours && unit('hour', hours), value.min % 60 && unit('minute', value.min % 60)].filter(Boolean).join(' ')
}

function make(tag, name, text) {
  const element = document.createElement(tag)
  if (name) element.className = name
  if (text !== undefined) element.textContent = text
  return element
}
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  svg.innerHTML = drawings[name] || drawings.circle
  return svg
}
function draw([kind, ...rest]) {
  const box = make('div', kind)
  let tapped = false
  // The page has its own .hero and .button.
  if (kind === 'hero') box.className = 'big'
  if (kind === 'button') box.className = 'press'
  if (kind === 'hero') box.append(icon(icons[rest[0]]), make('b', '', texts[rest[1]]))
  if (kind === 'card' || kind === 'button' || kind === 'row') {
    box.append(icon(icons[rest[0]]), make('span', '', texts[rest[1]]))
    tapped = rest[2]
    if (rest[3] !== undefined) box.append(make('em', '', say(rest[3])))
  }
  if (kind === 'toggle') {
    box.className = 'row'
    box.append(icon(icons[rest[0]]), make('span', '', texts[rest[1]]), make('u'))
    tapped = rest[2]
  }
  if (kind === 'heading') box.textContent = texts[rest[0]]
  if (kind === 'modes') {
    box.append(make('b', '', texts[rest[0]]))
    rest[1].forEach((name, i) => {
      const mode = make('span', (i === rest[2] ? 'on' : '') + (i === rest[2] && rest[3] ? ' tap' : ''))
      mode.append(icon(icons[name]))
      box.append(mode)
    })
  }
  if (kind === 'notice') {
    box.className = 'message'
    const logo = make('img')
    logo.src = 'logo.png'
    logo.alt = ''
    box.append(logo, make('span', '', texts[rest[0]]))
    tapped = rest[1]
  }
  if (kind === 'choices') rest[0].forEach((text, i) => box.append(make('span', i === rest[1] ? 'tap' : '', texts[text])))
  if (kind === 'choices') box.className = 'times'
  if (kind === 'dock') tabs.forEach((name, i) => {
    const tab = make('span', (i === rest[0] ? 'on' : '') + (i === rest[0] && rest[1] ? ' tap' : ''))
    tab.append(icon(name))
    box.append(tab)
  })
  if (kind === 'back') {
    box.append(icon('back'), make('span', '', 'Pluto'))
    tapped = true
  }
  if (tapped) box.classList.add('tap')
  return box
}

const list = document.querySelector('.topics')
const player = document.querySelector('.player')
const mobile = player.querySelector('.mobile')
const label = player.querySelector('.whose')
const steps = player.querySelector('ol')
const toggle = player.querySelector('.toggle')
const word = key => player.dataset[key]
let topic, index = 0, timer
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches

function show(next) {
  clearTimeout(timer)
  index = (next + topic.frames.length) % topic.frames.length
  const frame = topic.frames[index]
  mobile.classList.toggle('kid', frame.child)
  mobile.classList.toggle('full', frame.items.length > 5)
  mobile.replaceChildren(...frame.items.map(draw))
  label.textContent = word(frame.child ? 'child' : 'parent')
  label.classList.toggle('kid', frame.child)
  Array.from(steps.children, (step, i) => i === index
    ? step.setAttribute('aria-current', 'step') : step.removeAttribute('aria-current'))
  toggle.replaceChildren(icon('blank'))
  toggle.firstChild.innerHTML = playing ? '<path d="M8 5v14M16 5v14"/>' : '<path d="M7 4v16l13-8Z"/>'
  toggle.setAttribute('aria-label', word(playing ? 'pause' : 'play'))
  if (playing) timer = setTimeout(() => show(index + 1), 3200)
}
function open(id) {
  topic = guides.topics.find(item => item.id === id) || guides.topics.find(item => item.id === 'ban')
  list.querySelectorAll('a').forEach(link => link.hash === '#' + topic.id
    ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current'))
  player.querySelector('h2').textContent = texts[topic.title]
  steps.replaceChildren(...topic.frames.map((frame, i) => {
    const step = make('li')
    const button = make('button', '', texts[frame.text])
    if (frame.name !== undefined) button.prepend(make('b', '', texts[frame.name]))
    button.onclick = () => { playing = false; show(i) }
    step.append(button)
    return step
  }))
  show(0)
}

guides.topics.forEach(item => {
  const link = make('a', item.color)
  link.href = '#' + item.id
  const badge = make('i')
  badge.append(icon(icons[item.icon]))
  link.append(badge, make('span', '', texts[item.title]))
  list.append(link)
})
player.querySelector('.previous').onclick = () => { playing = false; show(index - 1) }
player.querySelector('.next').onclick = () => { playing = false; show(index + 1) }
toggle.onclick = () => { playing = !playing; show(index) }
document.addEventListener('visibilitychange', () => {
  clearTimeout(timer)
  if (!document.hidden && playing) show(index)
})
addEventListener('hashchange', () => {
  open(location.hash.slice(1))
  // On a phone the list is long and the guide is below it.
  player.scrollIntoView({ block: 'nearest' })
})
open(location.hash.slice(1))
if (location.hash) player.scrollIntoView({ block: 'nearest' })
player.hidden = false
