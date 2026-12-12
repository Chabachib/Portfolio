import { experience, profile } from '@/lib/portfolio'

export default function Experience() {
  return (
    <section className="section experience" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title">Experience</h2>
        <ol className="timeline">
          {experience.map((role, index) => (
            <li key={`${role.title}-${role.date}`} className={`timeline-item${index % 2 === 0 ? ' is-left' : ''}`}>
              <div className="timeline-role">
                <h3>{role.title}<span>{role.company}, {role.place}</span></h3>
                <p>{role.summary}</p>
              </div>
              <span className={`timeline-node${index === 0 ? ' is-current' : ''}`} aria-hidden="true" />
              <p className="timeline-date">{role.date}</p>
            </li>
          ))}
        </ol>
        <p className="timeline-resume"><a href={profile.resume} target="_blank" rel="noopener noreferrer">Download my resume (PDF)</a></p>
      </div>
    </section>
  )
}
