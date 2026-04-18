import styles from './Sobre.module.css'

const stats = [
  { num: '500+', label: 'Produtos' },
  { num: '100%', label: 'Qualidade' },
  { num: '24h', label: 'Atendimento' },
  { num: '★ 5', label: 'Avaliação' },
]

const tags = ['Tabacaria', 'Headshop', 'Conveniência', 'Acessórios', 'Bebidas']

export default function Sobre() {
  return (
    <section id="sobre" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.text}>
            <p className={styles.eyebrow}>Quem somos</p>
            <h2 className={styles.title}>Referência em tabacaria e conveniência</h2>
            <div className={styles.line} />
            <p className={styles.desc}>
              A Do Zé é o seu destino completo para tabacaria fina, headshop e conveniência.
              Com curadoria apurada, trazemos o que há de melhor em produtos para fumantes,
              acessórios exclusivos e muito mais.
            </p>
            <p className={styles.desc}>
              Aqui você encontra variedade, atendimento personalizado e um ambiente acolhedor
              — do produto mais simples ao mais sofisticado.
            </p>
            <div className={styles.tags}>
              {tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
            </div>
          </div>

          <div className={styles.visual}>
            {stats.map(({ num, label }) => (
              <div key={label} className={styles.stat}>
                <span className={styles.statNum}>{num}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
