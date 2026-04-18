import styles from './Contato.module.css'

const WHATSAPP = '5551993944565'
const INSTAGRAM = 'https://www.instagram.com/dozetabacaria/'
const MAPS_LINK = 'https://www.google.com/maps/search/Av.+Dorival+Cândido+Luz+de+Oliveira,+5175,+Gravataí,+RS'

const items = [
  {
    icon: '📍',
    label: 'Endereço',
    value: <>Av. Dorival Cândido Luz de Oliveira, 5175<br />São Vicente — Gravataí, RS<br />CEP 94060-001</>,
  },
  {
    icon: '🕐',
    label: 'Horário',
    value: <>Segunda a Sábado: 08h às 22h<br />Domingos e Feriados: 10h às 20h</>,
  },
  {
    icon: '📱',
    label: 'WhatsApp',
    value: <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">(51) 99394-4565</a>,
  },
  {
    icon: '📸',
    label: 'Instagram',
    value: <a href={INSTAGRAM} target="_blank" rel="noreferrer">@dozetabacaria</a>,
  },
]

export default function Contato() {
  return (
    <section id="contato" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div>
            <p className={styles.eyebrow}>Fale conosco</p>
            <h2 className={styles.title}>Contato & Localização</h2>
            <div className={styles.line} />

            {items.map(({ icon, label, value }) => (
              <div key={label} className={styles.item}>
                <div className={styles.itemIcon}>{icon}</div>
                <div>
                  <p className={styles.itemLabel}>{label}</p>
                  <p className={styles.itemValue}>{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className={styles.mapWrapper}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.867!2d-50.9913!3d-29.9238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x951977e6b5b5b5b5%3A0x0!2sAv.+Dorival+C%C3%A2ndido+Luz+de+Oliveira%2C+5175+-+S%C3%A3o+Vicente%2C+Gravata%C3%AD+-+RS!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="300"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Do Zé Tabacaria"
              />
            </div>
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noreferrer"
              className={styles.mapsBtn}
            >
              Ver no Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
