import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ParticleBackground from './components/ParticleBackground'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import ExtraCurricular from './components/ExtraCurricular'
import Achievements from './components/Achievements'
import Certifications from './components/Certifications'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-[#0B0F17] min-h-screen">
      <ParticleBackground />
      <div className="content-layer">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <ExtraCurricular />
        <Achievements />
        <Certifications />
        <Education />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}
