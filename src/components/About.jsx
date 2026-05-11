import styles from './About.module.css'

const currently = [
  { label: 'studying', value: 'Distributed Systems & Cloud Architecture' },
  { label: 'building', value: 'DocuChat (RAG app)' },
  { label: 'reading', value: 'Designing Data-Intensive Applications' },
  { label: 'outside work', value: 'Painting' },
]

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.inner}>
        <div className={`${styles.left} fade-in`}>
          <div className={styles.secLabel}>About</div>

          <p className={styles.bio}>
            I'm a software engineer with 3+ years of production experience,
            currently pursuing my MS in Information Systems at Northeastern
            University in Seattle. I've built and shipped real world systems,
            onboarding platform serving 25K+ employees, enterprise ITSM
            workflows, and cloud infrastructure on AWS and I'm now deepening
            my foundations in distributed systems and cloud architecture.
          </p>

          <p className={styles.bio}>
            When I'm not coding, I paint. There's something about the patience
            it takes layering, iterating, stepping back that I think makes
            me a better engineer too.
          </p>

          <p className={styles.bio}>
            Currently open to SWE internship for Summer/Fall 2026 and new grad roles.
          </p>
        </div>

        <div className={`${styles.right} fade-in`}>
          <div className={styles.currentlyCard}>
            <div className={styles.currentlyLabel}>Currently</div>
            {currently.map(item => (
              <div className={styles.currentlyRow} key={item.label}>
                <span className={styles.currentlyKey}>{item.label}</span>
                <span className={styles.currentlyVal}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}