import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Tools from '@/components/Tools'
import Work from '@/components/Work'
import Experience from '@/components/Experience'
import Research from '@/components/Research'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <About />
        <Tools />
        <Work />
        <Experience />
        <Research />
        <Contact />
      </main>
    </>
  )
}
