
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

import "./styles/global.css";
import "./components/Navbar.css";
import "./components/Footer.css";

function App() {
  return (
    <>
      <Navbar />

      <Home />
      <About />
      <Services />
      <Projects />
      <Contact />

      <Footer />
    </>
  );
}

export default App;
