
import { ArrowUpRight } from "lucide-react";
import "../styles/Skills.css";

const skillGroups = [
  {
    number: "01",
    level: "CONFIDENT",
    title: "Design & Visual Creation",
    skills: ["Adobe Photoshop", "Adobe Illustrator", "Adobe After Effects"],
  },
  {
    number: "02",
    level: "INTERMEDIATE",
    title: "Layout & Graphics",
    skills: ["Adobe InDesign", "CorelDRAW"],
  },
  {
    number: "03",
    level: "BEGINNER",
    title: "Interface Design",
    skills: ["Figma"],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <p className="section-label">03 / TOOLS OF MY TRADE</p>

        <h2 className="section-title">
          Skills & <em>expertise.</em>
        </h2>

        <p className="skills-intro">
          The creative tools I use to explore ideas,
          develop concepts and bring visual compositions to life.
        </p>
      </div>

      <div className="skills-list">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.number}>
            <span className="skill-number">{group.number}</span>

            <div className="skill-group-content">
              <p className="skill-level">{group.level}</p>
              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <ArrowUpRight className="skill-arrow" size={21} />
          </div>
        ))}
      </div>

      <div className="skills-footer">
        <span>ALWAYS LEARNING</span>
        <p>
          Good design grows through curiosity,
          practice and experimentation.
        </p>
      </div>
    </section>
  );
}

export default Skills;
