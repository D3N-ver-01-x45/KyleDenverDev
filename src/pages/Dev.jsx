import Nav from '../components/Nav.jsx'
import Hero from '../components/Hero.jsx'
import Projects from '../components/Projects.jsx'
import { Stack, Tools } from '../components/Skills.jsx'
import TerminalSection from '../components/Terminal.jsx'
import Certificates from '../components/Certificates.jsx'
import Education from '../components/Education.jsx'
import GitHubActivity from '../components/GitHubActivity.jsx'
import Contact, { Footer } from '../components/Contact.jsx'

const LINKS = [
  { id: 'projects', label: 'projects' },
  { id: 'stack', label: 'stack' },
  { id: 'certificates', label: 'certificates' },
  { id: 'contact', label: 'contact' },
]

export default function Dev() {
  return (
    <>
      <Nav side="dev" links={LINKS} />
      <main className="mx-auto w-full max-w-[1024px] px-5 sm:px-8">
        <Hero />
        <div className="space-y-24 pb-12 sm:space-y-28">
          <Projects />
          <Stack />
          <Tools />
          <TerminalSection />
          <Certificates />
          <Education />
          <GitHubActivity />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  )
}
