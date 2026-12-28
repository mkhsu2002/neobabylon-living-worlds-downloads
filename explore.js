const scene = document.querySelector('.hero picture')
const modes = document.querySelector('.modes')
let request = 0
modes.hidden = false
for (const button of modes.querySelectorAll('button')) {
  button.addEventListener('click', async () => {
    const id = ++request
    const next = scene.cloneNode(true)
    const src = 'assets/' + button.dataset.scene
    next.querySelector('source').srcset = src + '-mobile.webp'
    const image = next.querySelector('img')
    image.src = src + '.webp'
    image.alt = button.dataset.alt
    try { await image.decode() } catch { return }
    if (id !== request) return
    scene.replaceChildren(...next.childNodes)
    for (const item of modes.querySelectorAll('button')) item.setAttribute('aria-pressed', item === button)
  })
}
const film = document.querySelector('video')
for (const chapter of document.querySelectorAll('.wildlife a')) {
  chapter.addEventListener('click', event => {
    event.preventDefault()
    film.currentTime = Number(chapter.dataset.at)
    film.focus({preventScroll:true})
    film.scrollIntoView({block:'center'})
    film.play().catch(() => film.focus())
  })
}
