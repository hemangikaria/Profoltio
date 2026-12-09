
import { ArrowUpRight } from "lucide-react";
import "../styles/About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-heading">
        <p className="section-label">02 / THE PERSON BEHIND THE WORK</p>
        <h2 className="section-title">
          A little about <em>me.</em>
        </h2>
      </div>

      <div className="about-content">
        <div className="about-left">
          <p className="about-highlight">
            I believe every simple idea has the potential
            to become something visually meaningful.
          </p>

          <div className="about-divider"></div>

          <p className="about-description">
            I'm Hemangi Karia, an emerging graphic designer
            with an interest in visual communication and
            thoughtful design.

            <br /><br />

            I enjoy exploring typography, colours, layouts
            and creative concepts to turn ideas into designs
            that make an impression.

            <br /><br />

            I'm continuously learning, experimenting and
            developing my creative perspective through
            personal and course-based projects.
          </p>

          <a
            href="https://www.linkedin.com/in/hemangi-karia-645630406/"
            target="_blank"
            rel="noreferrer"
            className="about-link"
          >
            CONNECT ON LINKEDIN <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="about-right">
          <div className="about-detail">
            <span>01</span>
            <div>
              <h3>Education</h3>
              <p>Class 11 — Commerce</p>
              <p>K.G. Dholakiya School</p>
            </div>
          </div>

          <div className="about-detail">
            <span>02</span>
            <div>
              <h3>Creative Training</h3>
              <p>Graphic Design & UI/UX</p>
              <p>Red & White Multimedia Education</p>
              <p className="detail-status">Currently pursuing</p>
            </div>
          </div>

          <div className="about-detail">
            <span>03</span>
            <div>
              <h3>Creative Interests</h3>
              <p>Graphic Design</p>
              <p>Visual Communication</p>
              <p>UI Design</p>
              <p>Typography & Layout</p>
            </div>
          </div>

          <div className="about-note">
            <span>MY CREATIVE PHILOSOPHY</span>
            <p>Think creatively. Design thoughtfully.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
