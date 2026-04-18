import styles from './Hero.module.css'

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.bg} />
      <div className={styles.decoration} />

      <div className={styles.content}>
        <p className={styles.eyebrow}>Tabacaria · Headshop · Conveniência</p>
        <h1 className={styles.title}>
          Do <em>Zé</em><br />Tabacaria
        </h1>
        <p className={styles.sub}>Qualidade & Variedade para todos os gostos</p>
        <div className={styles.divider} />
        <div className={styles.cta}>
          <button className={styles.btnPrimary} onClick={() => scrollTo('menu')}>
            Ver Produtos
          </button>
          <button className={styles.btnOutline} onClick={() => scrollTo('contato')}>
            Como Chegar
          </button>
        </div>
      </div>
    </section>
  )
}
