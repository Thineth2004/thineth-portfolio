
import {
  House,
  UserRound,
  FolderGit2,
  BrainCircuit,
  Code2,
  Mail,
  ArrowUpRight,
} from "lucide-react";


const navigation = [
  { label: "Overview", href: "#home", icon: House },
  { label: "Projects", href: "#projects", icon: FolderGit2 },
  { label: "Skills", href: "#skills", icon: Code2 },
  { label: "AI Journey", href: "#journey", icon: BrainCircuit },
  { label: "About Me", href: "#about", icon: UserRound },
  { label: "Contact", href: "#contact", icon: Mail },
];


export default function Sidebar() {
  return (
    <aside className="sidebar">
      <a href="#home" className="brand">
        <div className="brand-icon">T</div>
        <div>
          <h2>THINETH.DEV</h2>
          <span>ENGINEERING PORTFOLIO</span>
        </div>
      </a>

      <div className="sidebar-divider" />

      <p className="sidebar-label">WORKSPACE</p>

      <nav className="sidebar-nav">
        {navigation.map((item, index) => {
          const Icon = item.icon;

          return (
            <a
              key={item.label}
              href={item.href}
              className={`nav-link ${index === 0 ? "active" : ""}`}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <p className="sidebar-label">CONNECT</p>

        <a
          href="https://github.com/Thineth2004"
          target="_blank"
          rel="noreferrer"
          className="social-link"
        >
          <Code2 size={17} />
          GitHub
          <ArrowUpRight size={14} />
        </a>

        <a
          href="https://www.linkedin.com/in/thineth-geevinda-2012b3354/"
          target="_blank"
          rel="noreferrer"
          className="social-link"
        >
          <UserRound size={17} />
          LinkedIn
          <ArrowUpRight size={14} />
        </a>

        <div className="sidebar-profile">
          <div className="profile-avatar">T</div>
          <div>
            <strong>Thineth</strong>
            <span>Software Engineer</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
