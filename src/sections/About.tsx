
import {
  GraduationCap,
  Code2,
  BrainCircuit,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    description:
      "Building modern web applications, backend services and API-driven systems.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    description:
      "Exploring LLM integrations, AI-powered applications and intelligent workflows.",
  },
  {
    icon: Rocket,
    title: "Continuous Growth",
    description:
      "Learning through practical projects, experimentation and consistent development.",
  },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">GET TO KNOW ME</span>
          <h2>About Me</h2>
          <p>
            A little about my background, interests and
            engineering direction.
          </p>
        </div>
      </div>

      <div className="about-layout">
        <div className="about-main-card">
          <span className="about-greeting">HELLO, I'M THINETH</span>

          <h3>
            A software engineering student
            building towards <span>intelligent software.</span>
          </h3>

          <p>
            I'm a Software Engineering student passionate about
            developing modern software applications and exploring
            how artificial intelligence can make them smarter,
            more useful and more efficient.
          </p>

          <p>
            My interests include full-stack development, backend
            engineering, AI integrations and workflow automation.
            I enjoy learning by building practical projects and
            understanding how different technologies work together.
          </p>

          <p>
            My long-term goal is to become an engineer who can
            design and build intelligent systems that solve
            meaningful real-world problems.
          </p>

          <a
            href="https://github.com/Thineth2004"
            target="_blank"
            rel="noreferrer"
            className="about-github-link"
          >
            Explore my projects
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="about-side">
          <div className="about-education-card">
            <div className="about-card-icon">
              <GraduationCap size={22} />
            </div>

            <span className="about-card-label">EDUCATION</span>
            <h3>Software Engineering</h3>
            <p>Undergraduate Student</p>
          </div>

          <div className="about-highlight-list">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div className="about-highlight" key={item.title}>
                  <div className="about-highlight-icon">
                    <Icon size={19} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
