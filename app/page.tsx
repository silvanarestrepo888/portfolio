import Navigation from '../components/Navigation'
import Hero from '../components/Hero'
import About from '../components/About'
import Projects from '../components/Projects'
import Experience from '../components/Experience'
import Services from '../components/Services'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="relative text-foreground">
      <Navigation />
      <main id="main-content" className="relative">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Services />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}