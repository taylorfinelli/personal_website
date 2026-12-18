import About from './components/About/About';
import Community from './components/Community/Community';
import Contact from './components/Contact/Contact';
import Education from './components/Education/Education';
import Experience from './components/Experience/Experience';
import Footer from './components/Footer/Footer';
import Hero from './components/Hero/Hero';
import Nav from './components/Nav/Nav';
import SelectedWork from './components/SelectedWork/SelectedWork';

export default function App() {
  return (
    <>
      <a href="#main" className="skipLink">
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <About />
        <Experience />
        <SelectedWork />
        <Education />
        <Community />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
