import SceneBackground from './components/three/SceneBackground'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Experience from './components/sections/Experience'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import Education from './components/sections/Education'
import Testimonial from './components/sections/Testimonial'
import Contact from './components/sections/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <SceneBackground />
      <Navbar />
      <main className="relative">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
