import { useState, useEffect } from "react";

const LINKS = [
  { label: "Home",           href: "#home" },
  { label: "About",          href: "#about" },
  { label: "Services",       href: "#services" },
  { label: "Past Campaigns", href: "#campaigns" },
  { label: "Team",           href: "#team" },
  { label: "Contact",        href: "#contact" },
];

// India Map SVG Logo Component
function CILogo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* India map simplified outline path */}
      <path
        d="M50,8 
           L58,10 L65,8 L72,12 L76,18 L74,24 
           L80,28 L82,35 L78,40 L82,45 
           L80,52 L74,56 L76,62 L72,68 
           L66,72 L60,78 L55,85 L50,92
           L45,85 L40,78 L34,72 
           L28,68 L24,62 L26,56 
           L20,52 L18,45 L22,40 
           L18,35 L20,28 L26,24 
           L24,18 L28,12 L35,8 L42,10 Z"
        fill="rgba(242,101,34,0.15)"
        stroke="#f26522"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* CI text inside map */}
      <text
        x="50" y="56"
        textAnchor="middle"
        fontFamily="'Bebas Neue', sans-serif"
        fontSize="22"
        fontWeight="bold"
        fill="#f26522"
        letterSpacing="3"
      >CI</text>
      {/* Capital dot - Delhi position */}
      <circle cx="50" cy="36" r="3" fill="#f26522" opacity="0.9"/>
      <circle cx="50" cy="36" r="5" fill="rgba(242,101,34,0.3)"/>
    </svg>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');

.ci-nav {
  position: fixed; top: 0; left: 0; right: 0;
  z-index: 1000;
  font-family: 'Rajdhani', sans-serif;
  transition: background 0.35s, backdrop-filter 0.35s, box-shadow 0.35s;
  padding: 0 32px;
}
.ci-nav.scrolled {
  background: rgba(2,6,24,0.94);
  backdrop-filter: blur(16px);
  box-shadow: 0 2px 24px rgba(0,0,0,0.5), 0 1px 0 rgba(255,255,255,0.05);
}
.ci-nav-inner {
  max-width: 1160px; margin: 0 auto;
  display: flex; align-items: center; justify-content: space-between;
  height: 68px;
}

/* Logo */
.ci-logo {
  display: flex; align-items: center; gap: 10px;
  text-decoration: none; flex-shrink: 0;
}
.ci-logo-text {
  display: flex; flex-direction: column; line-height: 1;
}
.ci-logo-main {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 22px; letter-spacing: 3px;
  color: #fff;
}
.ci-logo-main span { color: #f26522; }
.ci-logo-sub {
  font-family: 'Rajdhani', sans-serif;
  font-size: 9px; font-weight: 700;
  letter-spacing: 0.22em; text-transform: uppercase;
  color: rgba(255,255,255,0.35);
  margin-top: 1px;
}
.ci-logo svg {
  filter: drop-shadow(0 0 8px rgba(242,101,34,0.5));
  transition: filter 0.3s, transform 0.3s;
}
.ci-logo:hover svg {
  filter: drop-shadow(0 0 14px rgba(242,101,34,0.8));
  transform: scale(1.07);
}

/* Desktop links */
.ci-nav-links {
  display: flex; align-items: center; gap: 4px;
  list-style: none; margin: 0; padding: 0;
}
.ci-nav-link {
  position: relative;
  font-size: 13px; font-weight: 700;
  letter-spacing: 0.1em; text-transform: uppercase;
  color: rgba(255,255,255,0.55);
  text-decoration: none; padding: 6px 12px;
  border-radius: 8px;
  transition: color 0.2s, background 0.2s;
}
.ci-nav-link::after {
  content: '';
  position: absolute; bottom: 2px; left: 12px; right: 12px;
  height: 2px; background: #f26522; border-radius: 2px;
  transform: scaleX(0); transform-origin: left;
  transition: transform 0.25s cubic-bezier(0.22,1,0.36,1);
}
.ci-nav-link:hover { color: #fff; background: rgba(255,255,255,0.05); }
.ci-nav-link:hover::after { transform: scaleX(1); }
.ci-nav-link.active { color: #f26522; }
.ci-nav-link.active::after { transform: scaleX(1); }

/* CTA */
.ci-nav-cta {
  display: flex; align-items: center; gap: 8px;
  background: #f26522; color: #fff;
  font-family: 'Rajdhani', sans-serif;
  font-size: 13px; font-weight: 700; letter-spacing: 0.08em;
  text-decoration: none; border: none; cursor: pointer;
  padding: 9px 20px; border-radius: 999px;
  box-shadow: 0 4px 16px rgba(242,101,34,0.4);
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
  white-space: nowrap; flex-shrink: 0;
}
.ci-nav-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(242,101,34,0.6);
  background: #e05518;
}

/* Hamburger */
.ci-hamburger {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer;
  padding: 6px; z-index: 10;
}
.ci-hamburger span {
  display: block; width: 24px; height: 2px;
  background: #fff; border-radius: 2px;
  transition: transform 0.3s, opacity 0.3s;
  transform-origin: center;
}
.ci-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.ci-hamburger.open span:nth-child(2) { opacity:0; transform: scaleX(0); }
.ci-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* Mobile drawer */
.ci-mobile-menu {
  position: fixed; top: 68px; left: 0; right: 0; bottom: 0;
  background: rgba(2,6,24,0.98);
  backdrop-filter: blur(20px);
  z-index: 999;
  display: flex; flex-direction: column;
  padding: 28px 28px 36px;
  transform: translateX(100%);
  transition: transform 0.38s cubic-bezier(0.22,1,0.36,1);
}
.ci-mobile-menu.open { transform: translateX(0); }

.ci-mobile-link {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 34px; letter-spacing: 2px;
  color: rgba(255,255,255,0.65);
  text-decoration: none;
  padding: 13px 0;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  display: flex; align-items: center; gap: 14px;
  transition: color 0.2s, padding-left 0.25s;
}
.ci-mobile-link:hover { color: #f26522; padding-left: 8px; }
.ci-mobile-num {
  font-family: 'Rajdhani', sans-serif;
  font-size: 12px; font-weight: 700;
  color: rgba(242,101,34,0.5);
  letter-spacing: 1px; margin-top: 5px;
}

@media(max-width: 960px) {
  .ci-nav-links { display: none !important; }
  .ci-nav-cta-desktop { display: none !important; }
  .ci-hamburger { display: flex !important; }
}
`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState("#home");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = () => { if (window.innerWidth > 960) setOpen(false); };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const go = (href) => {
    setActive(href); setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <style>{CSS}</style>

      <nav className={`ci-nav${scrolled ? " scrolled" : ""}`}>
        <div className="ci-nav-inner">

          {/* ── LOGO ── */}
          <a href="#home" className="ci-logo" onClick={e => { e.preventDefault(); go("#home"); }}>
            <CILogo size={42} />
            <div className="ci-logo-text">
              <div className="ci-logo-main">
                Campaign <span>India</span>
              </div>
              <div className="ci-logo-sub">Political Consultancy</div>
            </div>
          </a>

          {/* ── DESKTOP LINKS ── */}
          <ul className="ci-nav-links">
            {LINKS.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`ci-nav-link${active === l.href ? " active" : ""}`}
                  onClick={e => { e.preventDefault(); go(l.href); }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          {/* ── DESKTOP CTA ── */}
          <a href="tel:+916201319554" className="ci-nav-cta ci-nav-cta-desktop">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            Book Strategy Call
          </a>

          {/* ── HAMBURGER ── */}
          <button
            className={`ci-hamburger${open ? " open" : ""}`}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* ── MOBILE DRAWER ── */}
      <div className={`ci-mobile-menu${open ? " open" : ""}`}>

        {/* Mini logo in drawer */}
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:28, paddingBottom:20, borderBottom:"1px solid rgba(255,255,255,0.07)" }}>
          <CILogo size={34} />
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:18, letterSpacing:2, color:"#fff" }}>
            Campaign <span style={{ color:"#f26522" }}>India</span>
          </div>
        </div>

        <div style={{ flex:1 }}>
          {LINKS.map((l, i) => (
            <a
              key={l.href} href={l.href}
              className="ci-mobile-link"
              onClick={e => { e.preventDefault(); go(l.href); }}
            >
              <span className="ci-mobile-num">{String(i+1).padStart(2,"0")}</span>
              {l.label}
            </a>
          ))}
        </div>

        {/* Mobile CTA */}
        <div style={{ marginTop:28 }}>
          <a
            href="tel:+916201319554"
            style={{
              display:"flex", alignItems:"center", justifyContent:"center", gap:10,
              background:"#f26522", color:"#fff",
              fontFamily:"'Rajdhani',sans-serif",
              fontSize:16, fontWeight:700, letterSpacing:"0.08em",
              textDecoration:"none", padding:"15px", borderRadius:14,
              boxShadow:"0 4px 24px rgba(242,101,34,0.45)",
            }}
            onClick={() => setOpen(false)}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
            </svg>
            Book Strategy Call
          </a>
          <div style={{ textAlign:"center", marginTop:16, color:"rgba(255,255,255,0.18)", fontSize:11, letterSpacing:"0.1em" }}>
            Campaign India © {new Date().getFullYear()}
          </div>
        </div>
      </div>
    </>
  );
}