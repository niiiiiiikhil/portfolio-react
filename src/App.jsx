import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Divider from "./components/Divider";
import BackToTop from "./components/BackToTop";

export default function App() {
  return (
    <div className="bg-[#050508] min-h-screen text-white px-4 sm:px-6">
      <Navbar />

      {/* Add top padding so content isn't hidden behind navbar */}
      <main className="pt-24 space-y-16 sm:space-y-20">
        <Hero />
        <Divider />

        <About />
        <Divider />

        <Skills />
        <Divider />

        <Projects />
        <Divider />

        <Experience />
        <Divider />

        <Education />
        <Divider />

        <Contact />
      </main>

      <BackToTop />
    </div>
  );
}
