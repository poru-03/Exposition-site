import { useState } from "react";
import logoUrl from "../assets/expo-logo.png";

const links = [
  ["Home", "#top"],
  ["Event Structure", "#time-line"],
  ["Highlights", "#cylinder"],
  ["Community", "#community-voices"],
  ["Partnerships", "#partnerships"],
  ["Contact", "#contact"],
];

export default function ExpositionNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="expo-site-nav">
      <a className="expo-nav-brand" href="#top" aria-label="Exposition home">
        <img className="expo-nav-logo" src={logoUrl} alt="Exposition" />
      </a>

      <button
        className="expo-nav-toggle"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span />
        <span />
      </button>

      <nav
        className={open ? "expo-nav-links is-open" : "expo-nav-links"}
        aria-label="Primary navigation"
      >
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
