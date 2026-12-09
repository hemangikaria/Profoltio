import { ArrowUp } from "lucide-react";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <a href="#home" className="footer-brand">
          HEMANGI KARIA<span>.</span>
        </a>

        <p className="footer-tagline">
          Turning simple ideas into attractive designs.
        </p>

        <a href="#home" className="back-to-top">
          BACK TO TOP <ArrowUp size={15} />
        </a>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} HEMANGI KARIA</span>

        <span>DESIGNED WITH INTENTION.</span>

        <a
          href="https://www.linkedin.com/in/hemangi-karia-645630406/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hemangi Karia on LinkedIn"
        >
         <i className="ri-linkedin-box-fill"></i>
        </a>
      </div>
    </footer>
  );
}

export default Footer;