import { contact, profile } from '@/lib/portfolio'
import ContactForm from './ContactForm'
import Footer from './Footer'

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy">
          <h2 id="contact-title">{contact.title}</h2>
          <p>{contact.description}</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
          <div className="contact-links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
          </div>
        </div>
        <ContactForm />
      </div>
      <div className="container"><Footer /></div>
    </section>
  )
}
