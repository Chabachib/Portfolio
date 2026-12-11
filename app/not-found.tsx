import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

export default function NotFound() {
  return (
    <>
      <Nav home={false} />
      <main id="main-content" className="not-found container">
        <h1>This page does not exist.</h1>
        <p>The link may be old, or the address may have a typo. Everything I have built is on the home page.</p>
        <Link className="button" href="/">Back to the home page</Link>
      </main>
      <div className="footer-band"><div className="container"><Footer /></div></div>
    </>
  )
}
