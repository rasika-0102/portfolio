import styles from './Experience.module.css'

const experiences = [
  {
    period: 'May 2022 — Aug 2024',
    company: 'Accenture',
    role: 'Software Engineer',
    desc: 'Built and scaled an employee onboarding platform used by 25,000+ employees across BGC India. Led bidirectional REST integrations with 8 external vendors via OAuth 2.0. Delivered ServiceNow workflows that significantly reduced manual processing time.',
    tags: ['Java', 'JavaScript',' Spring Boot', 'React', 'REST APIs', 'ServiceNow', 'AWS'],
  },
  {
    period: 'Feb 2020 — May 2022',
    company: 'Atos',
    role: 'Associate Software Engineer',
    desc: 'Handled 5,000+ daily service requests on enterprise ITSM platform. Developed automation scripts and custom workflows, reducing ticket resolution time and improving SLA compliance across multiple client accounts.',
    tags: ['Java', 'Python', 'JavaScript',' Spring Boot', 'ServiceNow', 'Automation'],
  },
]

export default function Experience() {
  return (
    <section className={styles.section} id="experience">
      <div className={styles.inner}>
        <div className={styles.secLabel}>Experience</div>

        <div className={styles.timeline}>
          {experiences.map((exp, i) => (
            <div className={`${styles.item} exp-item fade-in`} key={i}>
              <div className={styles.itemLeft}>
                <div className={styles.period}>{exp.period}</div>
                <div className={styles.dot} />
              </div>
              <div className={styles.itemRight}>
                <div className={styles.company}>{exp.company}</div>
                <div className={styles.role}>{exp.role}</div>
                <p className={styles.desc}>{exp.desc}</p>
                <div className={styles.tags}>
                  {exp.tags.map(t => (
                    <span className={styles.tag} key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
