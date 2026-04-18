import { useState } from 'react'
import { menuData } from '../data/menu'
import styles from './Menu.module.css'

function MenuCard({ icon, name, desc, badge }) {
  return (
    <div className={styles.card}>
      <span className={styles.cardIcon}>{icon}</span>
      <h3 className={styles.cardName}>{name}</h3>
      <p className={styles.cardDesc}>{desc}</p>
      {badge && <span className={styles.badge}>{badge}</span>}
    </div>
  )
}

export default function Menu() {
  const [active, setActive] = useState('tabacaria')
  const keys = Object.keys(menuData)

  return (
    <section id="menu" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>O que oferecemos</p>
          <h2 className={styles.title}>Nossos Produtos</h2>
          <div className={styles.line} />
        </div>

        <div className={styles.tabs}>
          {keys.map(key => (
            <button
              key={key}
              className={`${styles.tab} ${active === key ? styles.tabActive : ''}`}
              onClick={() => setActive(key)}
            >
              {menuData[key].label}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {menuData[active].items.map(item => (
            <MenuCard key={item.name} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}
