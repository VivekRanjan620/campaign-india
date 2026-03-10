import { useState } from "react";

function CILogoFooter() {
  return (
    <svg width="48" height="48" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M50,8 L58,10 L65,8 L72,12 L76,18 L74,24 L80,28 L82,35 L78,40 L82,45 L80,52 L74,56 L76,62 L72,68 L66,72 L60,78 L55,85 L50,92 L45,85 L40,78 L34,72 L28,68 L24,62 L26,56 L20,52 L18,45 L22,40 L18,35 L20,28 L26,24 L24,18 L28,12 L35,8 L42,10 Z"
        fill="rgba(242,101,34,0.15)"
        stroke="#f26522"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <text x="50" y="56" textAnchor="middle" fontFamily="'Bebas Neue', sans-serif" fontSize="22" fontWeight="bold" fill="#f26522" letterSpacing="3">CI</text>
      <circle cx="50" cy="36" r="3" fill="#f26522" opacity="0.9"/>
      <circle cx="50" cy="36" r="5" fill="rgba(242,101,34,0.3)"/>
    </svg>
  );
}

const LINKS = {
  "Services": [
    "Campaign Management",
    "Digital Strategy",
    "War Room Setup",
    "Political PR",
    "Rapid Response",
    "IT & Software",
  ],
  "Company": [
    "About Us",
    "Our Team",
    "Past Campaigns",
    "Why Choose Us",
    "Careers",
    "Contact",
  ],
  "States We Cover": [
    "Bihar", "Uttar Pradesh", "Delhi",
    "Jharkhand", "Punjab", "Haryana",
    "Rajasthan", "Maharashtra", "MP",
    "Chhattisgarh", "Tamil Nadu", "Goa",
  ],
};

const SOCIALS = [
  {
    label: "WhatsApp",
    href: "https://wa.me/916201319554",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.554 4.112 1.523 5.836L.057 24l6.305-1.654A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.372l-.36-.214-3.733.979 1.001-3.642-.235-.374A9.818 9.818 0 0112 2.182c5.424 0 9.818 4.394 9.818 9.818 0 5.425-4.394 9.818-9.818 9.818z"/>
      </svg>
    ),
  },
  {
    label: "Twitter/X",
    href: "https://x.com",
    icon: (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.766l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
      </svg>
    ),
  },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');

.ci-footer {
  background: #010410;
  font-family: 'Rajdhani', sans-serif;
  position: relative;
  overflow: hidden;
  border-top: 1px solid rgba(242,101,34,0.15);
}

/* Top orange glow line */
.ci-footer::before {
  content: '';
  position: absolute; top: 0; left: 10%; right: 10%;
  height: 1px;
  background: linear-gradient(90deg, transparent, #f26522, transparent);
}

.ci-footer-grid-bg {
  position: absolute; inset: 0; pointer-events: none;
  background-image:
    linear-gradient(rgba(242,101,34,0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(242,101,34,0.02) 1px, transparent 1px);
  background-size: 60px 60px;
}

.ci-footer-orb {
  position: absolute; border-radius: 50%;
  filter: blur(140px); pointer-events: none;
}

/* Newsletter input */
.ci-footer-input {
  flex: 1; background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px 0 0 10px;
  padding: 12px 16px; color: #fff;
  font-family: 'Rajdhani', sans-serif;
  font-size: 14px; font-weight: 500;
  outline: none;
  transition: border-color 0.2s;
}
.ci-footer-input::placeholder { color: rgba(255,255,255,0.25); }
.ci-footer-input:focus { border-color: #f26522; }

.ci-footer-sub-btn {
  background: #f26522; color: #fff;
  border: none; cursor: pointer;
  padding: 12px 20px;
  border-radius: 0 10px 10px 0;
  font-family: 'Rajdhani', sans-serif;
  font-size: 13px; font-weight: 700;
  letter-spacing: 0.06em;
  transition: background 0.2s;
}
.ci-footer-sub-btn:hover { background: #e05518; }

/* Footer links */
.ci-footer-link {
  display: flex; align-items: center; gap: 6px;
  color: rgba(255,255,255,0.4);
  font-size: 13.5px; font-weight: 500;
  text-decoration: none; line-height: 1;
  padding: 5px 0;
  transition: color 0.2s, padding-left 0.2s;
}
.ci-footer-link::before {
  content: '';
  width: 4px; height: 4px; border-radius: 50%;
  background: #f26522; flex-shrink: 0;
  opacity: 0; transition: opacity 0.2s;
}
.ci-footer-link:hover {
  color: #f26522;
  padding-left: 6px;
}
.ci-footer-link:hover::before { opacity: 1; }

/* Social buttons */
.ci-social-btn {
  width: 40px; height: 40px; border-radius: 10px;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  color: rgba(255,255,255,0.5);
  text-decoration: none;
  transition: background 0.2s, border-color 0.2s, color 0.2s, transform 0.2s;
}
.ci-social-btn:hover {
  background: rgba(242,101,34,0.15);
  border-color: rgba(242,101,34,0.4);
  color: #f26522;
  transform: translateY(-3px);
}

/* Bottom bar */
.ci-footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.06);
  padding: 20px 0;
  display: flex; align-items: center;
  justify-content: space-between;
  flex-wrap: wrap; gap: 12px;
}

/* Contact chips */
.ci-contact-chip {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 999px; padding: 8px 16px;
  color: rgba(255,255,255,0.55);
  font-size: 13px; font-weight: 600;
  text-decoration: none;
  transition: border-color 0.2s, color 0.2s, background 0.2s;
}
.ci-contact-chip:hover {
  border-color: rgba(242,101,34,0.4);
  color: #f26522;
  background: rgba(242,101,34,0.05);
}

@media(max-width: 900px) {
  .ci-footer-main { flex-direction: column !important; }
  .ci-footer-links-grid { grid-template-columns: repeat(2,1fr) !important; }
}
@media(max-width: 500px) {
  .ci-footer-links-grid { grid-template-columns: 1fr !important; }
  .ci-footer-bottom { flex-direction: column; text-align: center; }
}
`;

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subDone, setSubDone] = useState(false);

  const handleSub = () => {
    if (!email) return;
    setSubDone(true);
    setEmail("");
    setTimeout(() => setSubDone(false), 4000);
  };

  return (
    <>
      <style>{CSS}</style>
      <footer className="ci-footer">
        <div className="ci-footer-grid-bg" />
        <div className="ci-footer-orb" style={{ width:500, height:400, background:"rgba(242,101,34,0.05)", top:-100, left:-100 }}/>
        <div className="ci-footer-orb" style={{ width:350, height:350, background:"rgba(242,101,34,0.04)", bottom:-80, right:-60 }}/>

        <div style={{ maxWidth:1160, margin:"0 auto", padding:"64px 20px 0", position:"relative", zIndex:1 }}>

          {/* ── TOP STRIP — Newsletter ── */}
          <div style={{
            display:"flex", alignItems:"center", justifyContent:"space-between",
            flexWrap:"wrap", gap:24,
            background:"linear-gradient(135deg,rgba(242,101,34,0.1),rgba(242,101,34,0.03))",
            border:"1px solid rgba(242,101,34,0.18)",
            borderRadius:18, padding:"28px 32px",
            marginBottom:56,
          }}>
            <div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:1.5, color:"#fff", marginBottom:4 }}>
                Stay Ahead of the Game
              </div>
              <p style={{ color:"rgba(255,255,255,0.38)", fontSize:13, fontWeight:500, margin:0 }}>
                Get political strategy insights & campaign updates directly in your inbox.
              </p>
            </div>
            <div style={{ display:"flex", minWidth:300, flex:"0 0 auto" }}>
              {subDone ? (
                <div style={{
                  display:"flex", alignItems:"center", gap:8,
                  color:"#4ade80", fontSize:14, fontWeight:700,
                }}>
                  ✅ Subscribed! Stay tuned.
                </div>
              ) : (
                <>
                  <input
                    className="ci-footer-input"
                    type="email" placeholder="your@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && handleSub()}
                  />
                  <button className="ci-footer-sub-btn" onClick={handleSub}>
                    Subscribe
                  </button>
                </>
              )}
            </div>
          </div>

          {/* ── MAIN GRID ── */}
          <div className="ci-footer-main" style={{ display:"flex", gap:48, marginBottom:52 }}>

            {/* Brand column */}
            <div style={{ flex:"0 0 280px" }}>
              {/* Logo */}
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:18 }}>
                <CILogoFooter />
                <div>
                  <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:3, color:"#fff", lineHeight:1 }}>
                    Campaign <span style={{ color:"#f26522" }}>India</span>
                  </div>
                  <div style={{ fontSize:9, fontWeight:700, letterSpacing:"0.2em", textTransform:"uppercase", color:"rgba(255,255,255,0.3)", marginTop:2 }}>
                    Political Consultancy
                  </div>
                </div>
              </div>

              <p style={{
                fontSize:13.5, fontWeight:500,
                color:"rgba(255,255,255,0.38)",
                lineHeight:1.8, marginBottom:24,
              }}>
                India's trusted political consultancy — combining data-driven strategy with strong ground execution across 12+ states.
              </p>

              {/* Contact chips */}
              <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:28 }}>
                <a href="tel:+916201319554" className="ci-contact-chip">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                  +91 62013-19554
                </a>
                <a href="tel:+919507623272" className="ci-contact-chip">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                  +91 95076-23272
                </a>
                <a href="mailto:info@campaignindia.in" className="ci-contact-chip">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  info@campaignindia.in
                </a>
              </div>

              {/* Socials */}
              <div style={{ display:"flex", gap:8 }}>
                {SOCIALS.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noreferrer" className="ci-social-btn" title={s.label}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Links columns */}
            <div className="ci-footer-links-grid" style={{ flex:1, display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:32 }}>
              {Object.entries(LINKS).map(([heading, items]) => (
                <div key={heading}>
                  <div style={{
                    fontFamily:"'Bebas Neue',sans-serif",
                    fontSize:16, letterSpacing:2,
                    color:"#fff", marginBottom:18,
                    paddingBottom:10,
                    borderBottom:"1px solid rgba(242,101,34,0.2)",
                  }}>
                    {heading}
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
                    {items.map((item, i) => (
                      <a key={i} href="#" className="ci-footer-link"
                        onClick={e => e.preventDefault()}>
                        {item}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── BOTTOM BAR ── */}
          <div className="ci-footer-bottom">
            <div style={{ fontSize:12, fontWeight:600, color:"rgba(255,255,255,0.22)", letterSpacing:"0.06em" }}>
              © {new Date().getFullYear()} Campaign India. All rights reserved.
            </div>

            <div style={{ display:"flex", gap:6, alignItems:"center" }}>
              {["Privacy Policy","Terms of Service","Confidentiality"].map((t,i,a) => (
                <span key={i} style={{ display:"flex", alignItems:"center", gap:6 }}>
                  <a href="#" style={{ fontSize:11, fontWeight:600, color:"rgba(255,255,255,0.22)", textDecoration:"none", letterSpacing:"0.06em", transition:"color 0.2s" }}
                    onMouseEnter={e=>e.target.style.color="#f26522"}
                    onMouseLeave={e=>e.target.style.color="rgba(255,255,255,0.22)"}
                    onClick={e=>e.preventDefault()}
                  >{t}</a>
                  {i < a.length-1 && <span style={{ color:"rgba(255,255,255,0.12)", fontSize:10 }}>·</span>}
                </span>
              ))}
            </div>

            <div style={{
              display:"flex", alignItems:"center", gap:6,
              fontSize:11, fontWeight:600,
              color:"rgba(255,255,255,0.18)", letterSpacing:"0.06em",
            }}>
              <span>Made with</span>
              <span style={{ color:"#f26522", fontSize:13 }}>♥</span>
              <span>for Indian Democracy</span>
            </div>
          </div>

        </div>
      </footer>
    </>
  );
}