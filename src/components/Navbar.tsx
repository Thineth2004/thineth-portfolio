
import { ArrowUpRight, Code2 } from "lucide-react";

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Portfolio</span>
        <span className="breadcrumb-separator">/</span>
        <strong>Overview</strong>
      </div>

      <div className="topbar-actions">
        <span className="availability">
          <span className="availability-dot" />
          Open to opportunities
        </span>

        <a
          href="https://github.com/Thineth2004"
          target="_blank"
          rel="noreferrer"
          className="github-button"
        >
          <Code2 size={16} />
          GitHub
          <ArrowUpRight size={14} />
        </a>
      </div>
    </header>
  );
}
