
import {
  Mail,
  ArrowUpRight,
  Code2,
  UserRound,
  MessageCircle,
} from "lucide-react";

const contactMethods = [
  {
    title: "Email",
    description: "For opportunities and professional inquiries.",
    value: "MAHNDSE261F-005@student.nibm.lk",
    href: "mailto:MAHNDSE261F-005@student.nibm.lk",
    icon: Mail,
  },
  {
    title: "GitHub",
    description: "Explore my projects and development work.",
    value: "github.com/Thineth2004",
    href: "https://github.com/Thineth2004",
    icon: Code2,
  },
  {
    title: "LinkedIn",
    description: "Connect with me and follow my learning journey.",
    value: "My LinkedIn Profile",
    href: "https://www.linkedin.com/in/thineth-geevinda-2012b3354/",
    icon: UserRound,
  },
];

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-heading">
        <div>
          <span className="section-eyebrow">GET IN TOUCH</span>
          <h2>Let's Connect.</h2>
          <p>
            Have an opportunity, a project idea, or simply want
            to talk about software and AI? I'd be happy to connect.
          </p>
        </div>
      </div>

      <div className="contact-main">
        <div className="contact-message">
          <div className="contact-message-icon">
            <MessageCircle size={25} />
          </div>

          <span>OPEN TO OPPORTUNITIES</span>

          <h3>
            Let's build something
            <span> meaningful together.</span>
          </h3>

          <p>
            I'm interested in software development opportunities,
            internships, collaborations and projects involving
            AI-powered applications and automation.
          </p>

          <a
            href="mailto:YOUR_EMAIL@example.com"
            className="contact-primary-button"
          >
            Get in touch
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="contact-methods">
          {contactMethods.map((method) => {
            const Icon = method.icon;

            return (
              <a
                href={method.href}
                target={method.title === "Email" ? undefined : "_blank"}
                rel={method.title === "Email" ? undefined : "noreferrer"}
                className="contact-method"
                key={method.title}
              >
                <div className="contact-method-icon">
                  <Icon size={20} />
                </div>

                <div className="contact-method-info">
                  <h4>{method.title}</h4>
                  <p>{method.description}</p>
                  <span>{method.value}</span>
                </div>

                <ArrowUpRight
                  size={17}
                  className="contact-method-arrow"
                />
              </a>
            );
          })}
        </div>
      </div>

      <footer className="portfolio-footer">
        <span>THINETH.DEV</span>
        <p>Designed and built with curiosity and code.</p>
        <span>© {new Date().getFullYear()} Thineth</span>
      </footer>
    </section>
  );
}

export default Contact;
