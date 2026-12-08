import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import LiveRoutine from "./components/LiveRoutine";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <LiveRoutine />
      </main>
      <Contact />
    </>
  );
}

export default App;
