import { about } from '@/lib/portfolio'

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container split">
        <h2 id="about-title">About</h2>
        <div className="about-text">{about.map((paragraph) => <p key={paragraph.slice(0, 24)}>{paragraph}</p>)}</div>
      </div>
    </section>
  )
}
