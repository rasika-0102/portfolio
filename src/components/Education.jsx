import styles from './Education.module.css'

const degrees = [
  {
    degree: 'Master of Science in Computer Engineering — Information Systems',
    school: 'Northeastern University',
    location: 'Seattle, WA',
    period: 'Sep 2025 — May 2027 (Expected)',
    tag: 'Current',
    gpa: '4.0/4.0',
    courses: [
      'Database Management Systems',
      'Application Development',
      'Web Development',
      'Cloud Computing',
    ],
  },
  {
    degree: 'Bachelor of Engineering in Computer Science',
    school: 'Pune University',
    location: 'India',
    period: 'Aug 2015 — May 2019',
    tag: null,
    courses: [
      'Data Structures',
      'Operating Systems',
      'Computer Networks',
      'Algorithm Design',
    ],
  },
]

export default function Education() {
  return (
    <section className={styles.section} id="education">
      <div className={styles.inner}>
        <div className={styles.secLabel}>Education</div>
        <div className={styles.grid}>
          {degrees.map((d, i) => (
            <div className={`${styles.card} fade-in`} key={i}>
              <div className={styles.cardTop}>
                <div className={styles.degree}>{d.degree}</div>
                <div className={styles.tags}>
                    {d.tag && <span className={styles.tag}>{d.tag}</span>}
                    {d.gpa && <span className={styles.tag}>GPA: {d.gpa}</span>}
                </div>
                </div>
              <div className={styles.school}>{d.school}</div>
              <div className={styles.meta}>
                <span>📍 {d.location}</span>
                <span>🗓 {d.period}</span>
              </div>
              <div className={styles.divider} />
              <div className={styles.coursesLabel}>Relevant Coursework</div>
              <ul className={styles.courses}>
                {d.courses.map(c => (
                  <li key={c} className={styles.course}>· {c}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}