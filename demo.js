const menu = document.querySelector('.menu')
const nav = document.querySelector('nav')
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', open)
  nav.classList.toggle('open', open)
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'))
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})

const availability = document.querySelector('#dostupnost')
document.querySelector('a[href="#dostupnost"]').onclick = () => availability.open = true
if (location.hash === '#dostupnost') availability.open = true

const demo = document.querySelector('dialog')
const request = demo.querySelector('#request')
const answer = demo.querySelector('#answer')
function resetDemo() {
  request.hidden = false
  answer.hidden = true
}
document.querySelectorAll('.preview').forEach(button => {
  button.onclick = () => {
    resetDemo()
    demo.showModal()
  }
})
request.querySelectorAll('button').forEach(button => {
  button.onclick = () => {
    request.hidden = true
    answer.hidden = false
    answer.querySelector('p').textContent = button.id === 'deny'
      ? messages.denied
      : messages.approved.replace('{n}', parseInt(button.textContent, 10))
    answer.querySelector('button').focus()
  }
})
answer.querySelector('button').onclick = () => {
  resetDemo()
  request.querySelector('button').focus()
}
