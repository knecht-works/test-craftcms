import '../css/app.css'

const toggle = document.getElementById('theme-toggle')

if (toggle) {
  const sync = () => {
    toggle.setAttribute('aria-pressed', String(!document.body.classList.contains('kit-light')))
  }

  toggle.addEventListener('click', () => {
    const dark = document.body.classList.contains('kit-light')
    document.body.classList.toggle('kit-light', !dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch (e) {}
    sync()
  })

  sync()
}

const languageSwitcher = document.getElementById('language-switcher')

if (languageSwitcher) {
  languageSwitcher.addEventListener('change', () => {
    let theme = null
    try {
      theme = localStorage.getItem('theme')
    } catch (e) {}
    // Sites can live on different origins, which don't share localStorage.
    window.location.href = languageSwitcher.value + (theme ? `#theme=${theme}` : '')
  })
}
