
import { ArrowDown, ArrowUpRight, Code2, UserRound } from "lucide-react";
import { motion } from "framer-motion";

const technologies = [
  "React",
  "TypeScript",
  "Node.js",
  "LLMs",
  "AI Agents",
  "MCP",
  "Workflow Automation",
];

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="hero-eyebrow">
          <span className="eyebrow-line" />
          SOFTWARE ENGINEERING & AI
        </div>

        <h1>
          Building the Future
          <br />
          with <span>AI & Software.</span>
        </h1>

        <p className="hero-description">
          I'm Thineth, a Software Engineering student passionate about
          building modern full-stack applications and intelligent systems
          powered by AI, automation and emerging technologies.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            Explore My Projects
            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://github.com/Thineth2004"
            target="_blank"
            rel="noreferrer"
            className="secondary-button"
          >
            <Code2 size={17} />
            GitHub Profile
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://www.linkedin.com/in/thineth-geevinda-2012b3354/"
            target="_blank"
            rel="noreferrer"
          >
            <UserRound size={16} />
            LinkedIn
          </a>

          <span>•</span>

          <a href="#journey">
            My AI Learning Journey
            <ArrowDown size={14} />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="visual-glow" />

        <div className="code-card">
          <div className="code-card-header">
            <div className="window-dots">
              <i />
              <i />
              <i />
            </div>
            <span>engineer.ts</span>
          </div>

          <div className="code-content">
            <p><span className="code-purple">const</span> engineer = {"{"}</p>
            <p className="code-indent">
              name: <span className="code-green">"Thineth"</span>,
            </p>
            <p className="code-indent">
              focus: <span className="code-green">"AI Engineering"</span>,
            </p>
            <p className="code-indent">
              building: [
            </p>
            <p className="code-indent code-green">
              "Full-Stack Applications",
            </p>
            <p className="code-indent code-green">
              "AI-Powered Systems",
            </p>
            <p className="code-indent code-green">
              "Intelligent Automation"
            </p>
            <p className="code-indent">],</p>
            <p className="code-indent">
              mindset: <span className="code-green">"Always Learning"</span>
            </p>
            <p>{"}"}</p>
          </div>

          <div className="code-card-footer">
            <span className="terminal-dot" />
            Building something meaningful...
          </div>
        </div>

        <div className="floating-tag tag-top">
          <span>✦</span> AI Integration
        </div>

        <div className="floating-tag tag-bottom">
          <span>⌘</span> Full-Stack Development
        </div>
      </motion.div>

      <div className="hero-tech">
        <span>TECHNOLOGIES & FOCUS</span>
        <div className="tech-list">
          {technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
