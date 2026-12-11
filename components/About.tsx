import { about, tools } from '@/lib/portfolio'

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container split">
        <h2 id="about-title">About</h2>
        <div>
          <div className="about-text">{about.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}</div>
          <dl className="tools">
            {tools.map((group) => <div key={group.label}><dt>{group.label}</dt><dd>{group.items}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  )
}
