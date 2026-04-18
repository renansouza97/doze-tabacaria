import styles from './InstagramCTA.module.css'

export default function InstagramCTA() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>Siga nossa jornada</p>
        <a
          href="https://www.instagram.com/dozetabacaria/"
          target="_blank"
          rel="noreferrer"
          className={styles.handle}
        >
          @dozetabacaria
        </a>
        <p className={styles.sub}>Novidades, promoções e muito mais no Instagram</p>
        <a
          href="https://www.instagram.com/dozetabacaria/"
          target="_blank"
          rel="noreferrer"
          className={styles.btn}
        >
          Seguir no Instagram
        </a>
      </div>
    </section>
  )
}
