import { education, publications } from '@/lib/portfolio'

export default function Research() {
  return (
    <section className="section research" id="research" aria-labelledby="research-title">
      <div className="container split">
        <h2 id="research-title">Research and education</h2>
        <div>
          <ul className="publications">
            {publications.map((publication) => (
              <li key={publication.url}>
                <a href={publication.url} target="_blank" rel="noopener noreferrer">{publication.title}</a>
                <span>{publication.venue}</span>
              </li>
            ))}
          </ul>
          <ul className="education">
            {education.map((item) => <li key={item.degree}>{item.degree}, {item.school}, {item.date}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
