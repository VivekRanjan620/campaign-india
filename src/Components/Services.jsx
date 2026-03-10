import { useEffect, useRef, useState } from "react";
import { FaChartBar, FaBullhorn, FaUsers, FaGlobe, FaVoteYea, FaBroadcastTower, FaCode, FaBolt } from "react-icons/fa";

const SERVICES = [
  {
    icon: <FaUsers size={26} />,
    number: "01",
    title: "End-to-End Campaign Management",
    desc: "From constituency analysis to election day — full planning, ground team deployment, voter outreach and real-time coordination handled by us.",
    tag: "Core Service",
    highlight: true,
  },
  {
    icon: <FaBolt size={26} />,
    number: "02",
    title: "Rapid Response Team",
    desc: "24/7 crisis management for viral controversies, opposition attacks and last-minute developments. We respond in hours — not days.",
    tag: "Always On",
    highlight: true,
  },
  {
    icon: <FaCode size={26} />,
    number: "03",
    title: "Software Development & IT Services",
    desc: "Custom political tech — campaign dashboards, voter management portals, CRM systems, websites and mobile apps built for election needs.",
    tag: "Tech Edge",
    highlight: true,
  },
  {
    icon: <FaUsers size={26} />,
    number: "04",
    title: "War Room & Real-Time Reporting",
    desc: "Command center setup for voting day with hierarchical access, booth-level monitoring and live reporting dashboards.",
    tag: "Election Day",
  },
  {
    icon: <FaBroadcastTower size={26} />,
    number: "05",
    title: "On-Ground Media Management",
    desc: "Live coverage, booth-level coordination and hyper-local branding solutions that reach voters where they are.",
    tag: "Ground Force",
  },
  {
    icon: <FaChartBar size={26} />,
    number: "06",
    title: "Political Data & Sentiment Analytics",
    desc: "Real-time voter sentiment tracking, booth-level data analysis and opposition research for smarter decisions.",
    tag: "Data Driven",
  },
  {
    icon: <FaGlobe size={26} />,
    number: "07",
    title: "Digital & Social Media Campaigns",
    desc: "WhatsApp broadcast strategy, Facebook/Instagram ads, YouTube content, online reputation management and 24/7 monitoring.",
    tag: "Digital",
  },
  {
    icon: <FaBullhorn size={26} />,
    number: "08",
    title: "Traditional & Outdoor Advertising",
    desc: "ATL & BTL campaigns — banners, hoardings, print media, rally branding and creative design that dominates the constituency.",
    tag: "ATL / BTL",
  },
  {
    icon: <FaVoteYea size={26} />,
    number: "09",
    title: "Media Platform Management",
    desc: "Content scheduling, influencer collaborations, press relations and engagement optimization across all media platforms.",
    tag: "Media",
  },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');

.svc-section {
  background: #020618;
  padding: 90px 20px;
  font-family: 'Rajdhani', sans-serif;
  position: relative;
  overflow: hidden;
}

/* Moving grid */
.svc-grid-bg {
  position: absolute; inset: 0; pointer-events: none;
  background-image:
    linear-gradient(rgba(242,101,34,0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(242,101,34,0.035) 1px, transparent 1px);
  background-size: 60px 60px;
  animation: svc-grid 25s linear infinite;
}
@keyframes svc-grid {
  0%   { transform: translateY(0); }
  100% { transform: translateY(60px); }
}

/* Orbs */
.svc-orb {
  position: absolute; border-radius: 50%;
  filter: blur(130px); pointer-events: none;
}

/* Card base */
.svc-card {
  position: relative; overflow: hidden;
  border-radius: 20px; padding: 28px 24px;
  border: 1px solid rgba(255,255,255,0.07);
  background: rgba(255,255,255,0.03);
  transition: transform 0.32s cubic-bezier(0.22,1,0.36,1),
              border-color 0.3s, background 0.3s,
              box-shadow 0.3s;
  cursor: default;
}
.svc-card:hover {
  transform: translateY(-8px);
  border-color: rgba(242,101,34,0.4);
  background: rgba(242,101,34,0.04);
  box-shadow: 0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(242,101,34,0.15);
}

/* Highlighted cards */
.svc-card-highlight {
  border-color: rgba(242,101,34,0.22) !important;
  background: linear-gradient(135deg, rgba(242,101,34,0.08), rgba(242,101,34,0.02)) !important;
}
.svc-card-highlight:hover {
  border-color: rgba(242,101,34,0.55) !important;
  box-shadow: 0 20px 60px rgba(242,101,34,0.15), 0 0 0 1px rgba(242,101,34,0.25) !important;
}

/* Shine */
.svc-shine {
  position: absolute; top: 0; left: -100%;
  width: 60%; height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent);
  pointer-events: none;
}
@keyframes svc-shine { 0%{left:-100%} 100%{left:220%} }
.svc-card:hover .svc-shine { animation: svc-shine 0.65s ease forwards; }

/* Ghost number */
.svc-ghost-num {
  position: absolute; top: 8px; right: 14px;
  font-family: 'Bebas Neue', sans-serif;
  font-size: 80px; line-height: 1;
  color: rgba(255,255,255,0.035);
  letter-spacing: 2px; user-select: none;
  transition: color 0.3s;
}
.svc-card:hover .svc-ghost-num { color: rgba(242,101,34,0.07); }

/* Fade-up animation */
@keyframes svc-up {
  from { opacity:0; transform:translateY(36px); }
  to   { opacity:1; transform:translateY(0); }
}
.svc-card-show { animation: svc-up 0.55s cubic-bezier(0.22,1,0.36,1) forwards; }
.svc-card-hide { opacity:0; transform:translateY(36px); }

/* Tag */
.svc-tag {
  display: inline-block;
  background: rgba(242,101,34,0.12);
  border: 1px solid rgba(242,101,34,0.22);
  color: #f26522; font-size: 10px; font-weight: 700;
  letter-spacing: 0.14em; text-transform: uppercase;
  padding: 3px 10px; border-radius: 999px; margin-bottom: 14px;
}
.svc-tag-highlight {
  background: rgba(242,101,34,0.2) !important;
  border-color: rgba(242,101,34,0.4) !important;
}

/* Icon box */
.svc-icon-box {
  width: 54px; height: 54px; border-radius: 14px;
  display: flex; align-items: center; justify-content: center;
  background: rgba(242,101,34,0.1);
  border: 1px solid rgba(242,101,34,0.18);
  margin-bottom: 18px; color: #f26522;
  transition: background 0.3s, transform 0.3s;
}
.svc-card:hover .svc-icon-box {
  background: rgba(242,101,34,0.18);
  transform: scale(1.08);
}

/* Underline grow */
@keyframes svc-line { from{width:0} to{width:64px} }
.svc-line-grow { animation: svc-line 0.7s cubic-bezier(0.22,1,0.36,1) 0.3s both; }

/* Bottom CTA */
.svc-cta-btn {
  display: inline-flex; align-items: center; gap: 10px;
  background: #f26522; color: #fff;
  font-family: 'Rajdhani', sans-serif;
  font-size: 15px; font-weight: 700; letter-spacing: 0.07em;
  text-decoration: none; border: none; cursor: pointer;
  padding: 14px 36px; border-radius: 999px;
  box-shadow: 0 4px 20px rgba(242,101,34,0.4);
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
}
.svc-cta-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 36px rgba(242,101,34,0.6);
  background: #e05518;
}

@media(max-width:900px){ .svc-grid{ grid-template-columns:repeat(2,1fr) !important; } }
@media(max-width:560px){ .svc-grid{ grid-template-columns:1fr !important; } }
`;

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, vis];
}

function ServiceCard({ svc, index, parentVisible }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (parentVisible) {
      const t = setTimeout(() => setShown(true), index * 90);
      return () => clearTimeout(t);
    }
  }, [parentVisible, index]);

  return (
    <div
      className={`svc-card ${svc.highlight ? "svc-card-highlight" : ""} ${shown ? "svc-card-show" : "svc-card-hide"}`}
    >
      <div className="svc-shine" />
      <div className="svc-ghost-num">{svc.number}</div>

      <div className="svc-icon-box">{svc.icon}</div>

      <div className={`svc-tag ${svc.highlight ? "svc-tag-highlight" : ""}`}>
        {svc.highlight && <span style={{ marginRight: 5 }}>★</span>}
        {svc.tag}
      </div>

      <h3 style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 21, letterSpacing: 1, color: "#fff",
        marginBottom: 10, lineHeight: 1.2,
      }}>{svc.title}</h3>

      <p style={{
        fontSize: 13.5, fontWeight: 500,
        color: "rgba(255,255,255,0.45)",
        lineHeight: 1.75, margin: 0,
      }}>{svc.desc}</p>

      {/* Bottom accent line */}
      <div style={{
        position: "absolute", bottom: 0, left: 0,
        height: 2, width: "100%",
        background: `linear-gradient(90deg, #f26522, transparent)`,
        opacity: 0, transition: "opacity 0.3s",
      }} className="svc-bottom-line" />
    </div>
  );
}

export default function Services() {
  const [sectionRef, sectionVisible] = useInView(0.06);

  // Split: top 3 highlighted, rest 6 in grid
  const highlighted = SERVICES.filter(s => s.highlight);
  const regular     = SERVICES.filter(s => !s.highlight);

  return (
    <>
      <style>{CSS}</style>
      <section className="svc-section" ref={sectionRef}>

        {/* Background */}
        <div className="svc-grid-bg" />
        <div className="svc-orb" style={{ width:500, height:500, background:"rgba(242,101,34,0.06)", top:-120, right:-100 }} />
        <div className="svc-orb" style={{ width:400, height:400, background:"rgba(242,101,34,0.04)", bottom:-80, left:-80 }} />

        <div style={{ maxWidth:1160, margin:"0 auto", position:"relative", zIndex:1 }}>

          {/* Header */}
          <div style={{ textAlign:"center", marginBottom:60 }}>
            <span style={{
              fontFamily:"'Rajdhani',sans-serif", fontSize:12, fontWeight:700,
              letterSpacing:"0.22em", textTransform:"uppercase",
              color:"#f26522", display:"block", marginBottom:14,
            }}>What We Do</span>

            <h2 style={{
              fontFamily:"'Bebas Neue',sans-serif",
              fontSize:"clamp(38px,6vw,64px)",
              letterSpacing:2, color:"#fff", lineHeight:1.05, marginBottom:18,
            }}>
              Our{" "}
              <span style={{ color:"#f26522", textShadow:"0 0 40px rgba(242,101,34,0.35)" }}>
                Services
              </span>
            </h2>

            <p style={{
              color:"rgba(255,255,255,0.42)", fontSize:15, fontWeight:500,
              lineHeight:1.75, maxWidth:520, margin:"0 auto",
            }}>
              Comprehensive political consultancy &amp; technology services — designed to give candidates a decisive edge from day one to election day.
            </p>

            <div className="svc-line-grow" style={{
              height:3, background:"#f26522",
              borderRadius:2, margin:"22px auto 0",
            }} />
          </div>

          {/* ── TOP ROW — 3 Highlighted Cards ── */}
          <div style={{ marginBottom:12 }}>
            <div style={{
              display:"flex", alignItems:"center", gap:12, marginBottom:20,
            }}>
              <div style={{ flex:1, height:1, background:"rgba(255,255,255,0.06)" }}/>
              <span style={{
                fontSize:11, fontWeight:700, letterSpacing:"0.16em",
                textTransform:"uppercase", color:"rgba(242,101,34,0.7)",
              }}>★ Signature Services</span>
              <div style={{ flex:1, height:1, background:"rgba(255,255,255,0.06)" }}/>
            </div>

            <div className="svc-grid" style={{
              display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20,
            }}>
              {highlighted.map((svc, i) => (
                <ServiceCard key={i} svc={svc} index={i} parentVisible={sectionVisible} />
              ))}
            </div>
          </div>

          {/* ── BOTTOM GRID — 6 Regular Cards ── */}
          <div style={{ marginTop:28 }}>
            <div style={{
              display:"flex", alignItems:"center", gap:12, marginBottom:20,
            }}>
              <div style={{ flex:1, height:1, background:"rgba(255,255,255,0.06)" }}/>
              <span style={{
                fontSize:11, fontWeight:700, letterSpacing:"0.16em",
                textTransform:"uppercase", color:"rgba(255,255,255,0.25)",
              }}>Full Service Suite</span>
              <div style={{ flex:1, height:1, background:"rgba(255,255,255,0.06)" }}/>
            </div>

            <div className="svc-grid" style={{
              display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20,
            }}>
              {regular.map((svc, i) => (
                <ServiceCard key={i} svc={svc} index={i + 3} parentVisible={sectionVisible} />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div style={{ textAlign:"center", marginTop:60 }}>
            <p style={{
              color:"rgba(255,255,255,0.35)", fontSize:14, fontWeight:500, marginBottom:20,
            }}>
              Not sure which service fits your needs? Talk to our team — free consultation.
            </p>
            <a href="tel:+916201319554" className="svc-cta-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
              </svg>
              Get Free Consultation
            </a>
          </div>

        </div>
      </section>
    </>
  );
}