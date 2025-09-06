import Navbar from './components/Navbar.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'

export default function App() {
  return (
    <div>
      <Navbar />
      <main className="container-px max-w-6xl mx-auto">
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="container-px max-w-6xl mx-auto py-10 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Youssef Ehab . All rights reserved.
      </footer>
    </div>
  )
}
