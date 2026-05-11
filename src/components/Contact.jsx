import styles from './Contact.module.css'

const links = [
  { label: 'email', value: 'yeolekar.r@northeastern.edu', href: 'mailto:yeolekar.r@northeastern.edu' },
  { label: 'linkedin', value: 'in/rasika-yeolekar/', href: 'https://www.linkedin.com/in/rasika-yeolekar/' },
  { label: 'github', value: '/rasika-0102', href: 'https://github.com/rasika-0102' },
  { label: 'domain', value: 'rasika0102.me', href: 'https://rasika0102.me' },
]

export default function Contact() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.inner}>
        <div className={`${styles.left} fade-in`}>
          <div className={styles.secLabel}>Contact</div>
          <h2 className={styles.heading}>
            Let's build<br />
            <em className={styles.headingItalic}>together.</em>
          </h2>
          <p className={styles.sub}>
            Open to SWE internship for Summer/Fall 2026 and new grad roles.
            Always happy to connect, chat, or collaborate.
          </p>
          <a
            href="mailto:yeolekar.r@northeastern.edu"
            className={styles.emailBtn}
          >
            Say hello ↗
          </a>
        </div>

        <div className={`${styles.right} fade-in`}>
          {links.map(l => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('mailto') ? '_self' : '_blank'}
              rel="noreferrer"
              className={styles.contactLink}
            >
              <span className={styles.contactLinkLabel}>{l.label}</span>
              <span className={styles.contactLinkVal}>{l.value}</span>
              <span className={styles.contactArrow}>↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
