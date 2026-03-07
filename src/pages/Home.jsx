import About from '../components/About'
import Contact from '../components/Contact'
import Experience from '../components/Experience'
import Footer from '../components/Footer'
import Hero from '../components/Hero'
import Navbar from '../components/Navbar'
import ProjectHighlights from '../components/ProjectHighlights'
import Projects from '../components/Projects'
import ResearchAdministrator from '../components/ResearchAdministrator'
import Skills from '../components/Skills'

export default function Home() {
  return (
    <div className="min-h-screen text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <ProjectHighlights />
        <Experience />
        <ResearchAdministrator />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
