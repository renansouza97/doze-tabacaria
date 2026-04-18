import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const InstagramIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#inicio" className={styles.logo} onClick={e => handleNavClick(e, 'inicio')}>
        Do <em>Zé</em>
      </a>

      <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
        {['sobre', 'menu', 'contato'].map(id => (
          <li key={id}>
            <a href={`#${id}`} onClick={e => handleNavClick(e, id)}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          </li>
        ))}
      </ul>

      <a
        href="https://www.instagram.com/dozetabacaria/"
        target="_blank"
        rel="noreferrer"
        className={styles.insta}
      >
        <InstagramIcon />
        @dozetabacaria
      </a>

      <button
        className={`${styles.toggle} ${menuOpen ? styles.toggleOpen : ''}`}
        onClick={() => setMenuOpen(v => !v)}
        aria-label="Menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  )
}
