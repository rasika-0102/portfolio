import styles from './Skills.module.css'

const skillGroups = [
  {
    label: 'Languages',
    skills: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML/CSS'],
  },
  {
    label: 'Frameworks & Libraries',
    skills: ['Spring Boot', 'React', 'Node.js', 'Flask', 'Vite', 'REST APIs'],
  },
  {
    label: 'Cloud & Infrastructure',
    skills: ['AWS (EC2, S3, RDS, Lambda, ALB, Route 53)', 'Terraform', 'Docker', 'GitHub Actions', 'CI/CD'],
  },
  {
    label: 'Platforms & Tools',
    skills: ['ServiceNow', 'PostgreSQL', 'MySQL', 'Redis', 'Git', 'Postman', 'Packer'],
  },
]

export default function Skills() {
  return (
    <section className={styles.section} id="skills">
      <div className={styles.inner}>
        <div className={styles.secLabel}>Skills</div>

        <div className={styles.grid}>
          {skillGroups.map((group, i) => (
            <div className={`${styles.group} fade-in`} key={i}>
              <div className={styles.groupTitle}>{group.label}</div>
              <div className={styles.pills}>
                {group.skills.map(s => (
                  <span className={styles.pill} key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
