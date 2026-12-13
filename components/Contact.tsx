import { contact, linkIcons, profile } from '@/lib/portfolio'
import Icon from './Icon'
import ContactForm from './ContactForm'
import Footer from './Footer'

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div className="contact-copy">
          <h2 id="contact-title">{contact.title}</h2>
          <p>{contact.description}</p>
          <a className="contact-email with-icon" href={`mailto:${profile.email}`}><Icon src={linkIcons.email} />{profile.email}</a>
          <div className="contact-links">
            <a className="with-icon" href={profile.github} target="_blank" rel="noopener noreferrer"><Icon src={linkIcons.github} />GitHub</a>
            <a className="with-icon" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon src={linkIcons.linkedin} />LinkedIn</a>
            <a className="with-icon" href={profile.resume} target="_blank" rel="noopener noreferrer"><Icon src={linkIcons.resume} />Resume (PDF)</a>
          </div>
        </div>
        <ContactForm />
      </div>
      <div className="container"><Footer /></div>
    </section>
  )
}
