
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Journey from "./sections/Journey";
import About from "./sections/About";
import Contact from "./sections/Contact";

function App() {
  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <div className="content-container">
          <Navbar />
          <Hero />
          <Projects />
          <Skills />
          <Journey />
          <About />
          <Contact />
        </div>
      </main>
    </div>
  );
}

export default App;
