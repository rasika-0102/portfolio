import styles from './Projects.module.css'

const projects = [
  {
    num: '01',
    name: 'AuditIQ',
    desc: 'AI-powered audit quality assistant. Combines Spring Boot backend, React frontend, and a Python Flask ML service with Claude API integration and AWS S3 for document storage.',
    stack: ['Spring Boot', 'React', 'Python', 'Flask', 'AWS S3', 'Claude API', 'MySQL', 'Redis'],
    github: 'https://github.com/rasika-0102/audit-iq',
    live: null,
  },
  {
    num: '02',
    name: 'FinPay Cloud Infra',
    desc: 'Full AWS infrastructure for a fintech REST API — VPC, EC2, RDS (PostgreSQL), ALB weighted routing, Lambda, Route 53, and S3 lifecycle. Provisioned entirely with Terraform and deployed via GitHub Actions.',
    stack: ['AWS', 'Terraform', 'GitHub Actions', 'Python', 'PostgreSQL', 'Route 53'],
    github: 'https://github.com/rasikasarang/finpay-infra',
    live: 'https://rasika0102.me',
  },
  {
    num: '03',
    name: 'Recipe Haven',
    desc: 'React SPA with 10 features including carousel, modal, deep linking, hamburger menu, and dark/light theme toggle. Built under strict course constraints using only class-taught techniques and no external CSS libraries.',
    stack: ['React', 'Vite', 'CSS Modules', 'JavaScript'],
    github: 'https://github.com/rasika-0102/recipe-haven',
    live: null,
  },
  {
    num: '04',
    name: 'CityPulse Connect',
    desc: 'AI-powered customer service assistant for Seattle city services, built at a hackathon. Combines semantic search with real-time city data to answer resident queries accurately and fast.',
    stack: ['Python', 'React', 'NLP', 'Semantic Search', 'REST APIs'],
    github: 'https://github.com/rasika-0102/citypulse-connect',
    live: null,
  },
]

export default function Projects() {
  return (
    <section className={styles.section} id="projects">
      <div className={styles.inner}>
        <div className={styles.secLabel}>Projects</div>

        <div className={styles.grid}>
          {projects.map((p, i) => (
            <div className={`${styles.card} proj-card fade-in`} key={i}>
              <div className={styles.accentLine} />
              <div className={styles.num}>{p.num}</div>
              <div className={styles.name}>{p.name}</div>
              <p className={styles.desc}>{p.desc}</p>
              <div className={styles.stack}>
                {p.stack.map(t => (
                  <span className={styles.stackTag} key={t}>{t}</span>
                ))}
              </div>
              <div className={styles.links}>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer" className={styles.link}>
                    GitHub ↗
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className={styles.link}>
                    Live ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
