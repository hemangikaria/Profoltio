
import { useState } from "react";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import "./App.css";
import SelectedWork from "./sections/SelectedWork";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <a href="#home" className="brand" onClick={closeMenu}>
          HEMANGI KARIA<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`navigation ${menuOpen ? "navigation-open" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        <a href="#contact" className="header-contact">
          LET'S CONNECT <ArrowUpRight size={15} />
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-main">
          <div className="hero-content">
            <p className="hero-eyebrow">
              <span className="eyebrow-line"></span>
              GRAPHIC DESIGNER & VISUAL CREATIVE
            </p>

            <h1>
              Ideas into
              <br />
              <span>visual</span> stories.
            </h1>

            <p className="hero-description">
              I'm Hemangi Karia. I enjoy transforming simple ideas
              into thoughtful designs that communicate, connect
              and leave an impression.
            </p>

            <div className="hero-actions">
              <a href="#work" className="hero-button">
                EXPLORE MY WORK <ArrowUpRight size={17} />
              </a>

              <a href="#about" className="hero-text-link">
                MORE ABOUT ME
              </a>
            </div>
          </div>

        
<div className="hero-visual">
  <div className="visual-frame">
    <span className="visual-index">THE DESIGNER — 001</span>

    <img
      src="/images/hemangi-portrait.png"
      alt="Hemangi Karia — Graphic Designer"
      className="hero-portrait"
    />

    <span className="visual-caption">
      A CREATIVE POINT OF VIEW
    </span>

    <span className="visual-side-text">
      DESIGN / DETAIL / IDEAS
    </span>
  </div>

  <div className="visual-orbit"></div>
</div>

        </div>

        <div className="hero-bottom">
          <span>BASED IN INDIA</span>
          <a href="#work">
            SCROLL TO DISCOVER <ArrowDown size={14} />
          </a>
          <span>PORTFOLIO — 2026</span>
        </div>
      </section>

      <SelectedWork />
        <About />
<Skills />
<Contact />
<Footer />

    </main>

    
  );
}

export default App;
