import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.copy}>© 2026 Rasika Yeolekar</span>
      <span className={styles.mid}>
        All rights resereved
      </span>
    </footer>
  )
}
