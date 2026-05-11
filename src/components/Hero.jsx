import { useEffect, useRef, useState } from 'react'
import styles from './Hero.module.css'

const roles = [
  'Software Developer',
  'Full Stack Engineer',
  'Cloud Computing & Applied AI Enthusiast',
  'Product & Project Innovation',
  'ServiceNow Developer',
]

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [phase, setPhase] = useState('typing') // 'typing' | 'waiting' | 'deleting'

  useEffect(() => {
    const word = roles[roleIdx]

    if (phase === 'typing') {
      if (displayed.length < word.length) {
        const t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 95)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('waiting'), 1800)
        return () => clearTimeout(t)
      }
    }

    if (phase === 'waiting') {
      const t = setTimeout(() => setPhase('deleting'), 200)
      return () => clearTimeout(t)
    }

    if (phase === 'deleting') {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45)
        return () => clearTimeout(t)
      } else {
        setRoleIdx(i => (i + 1) % roles.length)
        setPhase('typing')
      }
    }
  }, [displayed, phase, roleIdx])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.dotGrid} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.content}>

          <div className={styles.namePhotoRow}>
            <div className={styles.nameBlock}>
              <h1 className={styles.name}>
                Hi, I'm<br />
                <em className={styles.nameItalic}>Rasika Yeolekar</em>
              </h1>
            </div>
            <div className={styles.photoWrap}>
              <img src="/rasika.jpg" alt="Rasika Yeolekar" />
            </div>
          </div>

          <div className={styles.typewriterRow}>
            <span className={styles.typeText}>{displayed}</span>
            <span className={styles.cursor} aria-hidden="true" />
          </div>

          <p className={styles.desc}>
            MS Information Systems @ Northeastern University.
            Experienced software engineer building scalable applications and platforms that automated critical workflows.
          </p>

          <div className={styles.availBadge}>
            <span className={styles.pulseDot} />
            Open to SDE Internships and New Grad opportunities
          </div>

          <div className={styles.actions}>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" className={styles.btnPrimary}>
              View Resume ↗
            </a>
            <a href="https://github.com/rasika-0102" target="_blank" rel="noreferrer" className={styles.btnOutline}>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/rasika-yeolekar/" target="_blank" rel="noreferrer" className={styles.btnOutline}>
              LinkedIn
            </a>
          </div>
        </div>

        <div className={styles.statsCol}>
          <div className={styles.statGrid}>
            {[
              { num: '3+',   lbl: 'Years of Experience' },
              { num: '25K+', lbl: 'Users Impacted' },
              { num: '8',    lbl: 'Vendor Integrations' },
              { num: '5K+',  lbl: 'Daily Requests Handled' },
            ].map(s => (
              <div className={styles.statCell} key={s.lbl}>
                <div className={styles.statNum}>{s.num}</div>
                <div className={styles.statLbl}>{s.lbl}</div>
              </div>
            ))}
          </div>
          <button className={styles.scrollHint} onClick={() => scrollTo('about')}>
            scroll to explore <span className={styles.scrollArrow}>↓</span>
          </button>
        </div>
      </div>
    </section>
  )
}