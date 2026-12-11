import { profile } from '@/lib/portfolio'

export default function Footer() {
  return (
    <footer className="footer">
      <p>Designed and built by {profile.firstName} in Marrakech.</p>
      <div className="footer-links">
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
      </div>
    </footer>
  )
}
