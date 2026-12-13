import { linkIcons, profile } from '@/lib/portfolio'
import Icon from './Icon'

// The year is set when the site is built, and every deploy rebuilds it.
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {year} {profile.name}</p>
      <ul className="footer-links">
        <li><a className="with-icon" href={profile.github} target="_blank" rel="noopener noreferrer"><Icon src={linkIcons.github} />GitHub</a></li>
        <li><a className="with-icon" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon src={linkIcons.linkedin} />LinkedIn</a></li>
        <li><a className="with-icon" href={`mailto:${profile.email}`}><Icon src={linkIcons.email} />Email</a></li>
        <li><a className="with-icon" href={profile.resume} target="_blank" rel="noopener noreferrer"><Icon src={linkIcons.resume} />Resume</a></li>
      </ul>
    </footer>
  )
}
