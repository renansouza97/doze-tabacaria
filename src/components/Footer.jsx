import styles from './Footer.module.css'

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.logo}>Do <em>Zé</em></p>
        <p className={styles.tagline}>Tabacaria · Headshop · Conveniência</p>

        <ul className={styles.links}>
          {['sobre', 'menu', 'contato'].map(id => (
            <li key={id}>
              <button onClick={() => scrollTo(id)}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </button>
            </li>
          ))}
          <li>
            <a href="https://www.instagram.com/dozetabacaria/" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </li>
        </ul>

        <p className={styles.copy}>© {new Date().getFullYear()} Do Zé Tabacaria. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
