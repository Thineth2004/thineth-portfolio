
import { Code2, BrainCircuit, Workflow, Database } from "lucide-react";
import { skillGroups } from "../data/skills";

const icons = [Code2, BrainCircuit, Workflow, Database];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">MY TECH STACK</span>
          <h2>Skills & Technical Expertise</h2>
          <p>
            Technologies and tools I use to build software
            and explore intelligent systems.
          </p>
        </div>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[index];

          return (
            <article className="skill-card" key={group.id}>
              <div className="skill-card-heading">
                <div className="skill-icon">
                  <Icon size={21} />
                </div>

                <span className="skill-number">
                  0{group.id}
                </span>
              </div>

              <h3>{group.title}</h3>
              <p className="skill-description">
                {group.description}
              </p>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span
                    className={`skill-tag ${
                      skill.status === "Currently developing"
                        ? "learning"
                        : ""
                    }`}
                    key={skill.name}
                    title={skill.status}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <div className="skills-legend">
        <span>
          <i className="legend-dot project" />
          Project experience
        </span>

        <span>
          <i className="legend-dot learning" />
          Currently developing
        </span>
      </div>
    </section>
  );
}

export default Skills;
