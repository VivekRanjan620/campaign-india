import { useEffect, useRef, useState } from "react";
import { FaUsers, FaBullseye, FaChartLine, FaHandshake } from "react-icons/fa";

const CARDS = [
  {
    icon: <FaUsers size={24} />,
    title: "Expert Team",
    desc: "Young, strategic professionals with strong political and field-level experience across India.",
  },
  {
    icon: <FaBullseye size={24} />,
    title: "Strategic Focus",
    desc: "Data-backed campaign strategies tailored to local political landscapes and voter psychology.",
  },
  {
    icon: <FaChartLine size={24} />,
    title: "Proven Results",
    desc: "Successful track record across Lok Sabha, Vidhan Sabha and local body elections.",
  },
  {
    icon: <FaHandshake size={24} />,
    title: "End-to-End Support",
    desc: "From survey research to final booth mobilization — we're with you every step.",
  },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');

.about-section {
  background: #020618;
  padding: 90px 20px;
  font-family: 'Rajdhani', sans-serif;
  position: relative;
  overflow: hidden;
}

.about-grid-bg {
  position: absolute; inset: 0; pointer-events: none;
  background-image:
    linear-gradient(rgba(242,101,34,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(242,101,34,0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  animation: about-grid 25s linear infinite;
}
@keyframes about-grid {
  0%   { transform: translateY(0); }
  100% { transform: translateY(60px); }
}

.about-orb {
  position: absolute; border-radius: 50%;
  filter: blur(130px); pointer-events: none;
}

/* Fade up animation */
@keyframes about-up {
  from { opacity:0; transform:translateY(32px); }
  to   { opacity:1; transform:translateY(0); }
}
.about-show { animation: about-up 0.6s cubic-bezier(0.22,1,0.36,1) forwards; }
.about-hide { opacity:0; transform:translateY(32px); }

/* Feature card */
.about-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 18px; padding: 24px 22px;
  position: relative; overflow: hidden;
  transition: transform 0.32s cubic-bezier(0.22,1,0.36,1),
              border-color 0.3s, background 0.3s, box-shadow 0.3s;
  cursor: default;
}
.about-card:hover {
  transform: translateY(-7px);
  border-color: rgba(242,101,34,0.4);
  background: rgba(242,101,34,0.04);
  box-shadow: 0 20px 50px rgba(0,0,0,0.4), 0 0 0 1px rgba(242,101,34,0.12);
}

/* Shine */
.about-shine {
  position: absolute; top:0; left:-100%;
  width:60%; height:100%;
  background: linear-gradient(90deg,transparent,rgba(255,255,255,0.05),transparent);
  pointer-events: none;
}
@keyframes about-shine { 0%{left:-100%} 100%{left:220%} }
.about-card:hover .about-shine { animation: about-shine 0.65s ease forwards; }

.about-icon-box {
  width: 50px; height: 50px; border-radius: 13px;
  background: rgba(242,101,34,0.1);
  border: 1px solid rgba(242,101,34,0.2);
  display: flex; align-items: center; justify-content: center;
  color: #f26522; margin-bottom: 16px;
  transition: background 0.3s, transform 0.3s;
}
.about-card:hover .about-icon-box {
  background: rgba(242,101,34,0.18);
  transform: scale(1.1);
}

/* CTA button */
.about-btn {
  display: inline-flex; align-items: center; gap: 8px;
  background: #f26522; color: #fff;
  font-family: 'Rajdhani', sans-serif;
  font-size: 14px; font-weight: 700; letter-spacing: 0.07em;
  text-decoration: none; border: none; cursor: pointer;
  padding: 13px 30px; border-radius: 999px;
  box-shadow: 0 4px 20px rgba(242,101,34,0.38);
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
}
.about-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 32px rgba(242,101,34,0.58);
  background: #e05518;
}

/* Animated counter */
@keyframes about-count {
  from { opacity:0; transform:scale(0.7); }
  to   { opacity:1; transform:scale(1); }
}
.about-stat-show { animation: about-count 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards; }
.about-stat-hide { opacity:0; }

/* Vertical divider */
.about-vdiv {
  width: 1px;
  background: linear-gradient(to bottom, transparent, rgba(242,101,34,0.4), transparent);
  align-self: stretch;
}

/* Underline */
@keyframes about-line { from{width:0} to{width:56px} }
.about-line { animation: about-line 0.7s cubic-bezier(0.22,1,0.36,1) 0.2s both; }

@media(max-width:900px){
  .about-main-grid { flex-direction:column !important; }
  .about-vdiv { display:none !important; }
  .about-cards-grid { grid-template-columns: repeat(2,1fr) !important; }
}
@media(max-width:500px){
  .about-cards-grid { grid-template-columns: 1fr !important; }
  .about-stats-row  { flex-wrap:wrap !important; }
}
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

function AboutCard({ card, index, visible }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (visible) {
      const t = setTimeout(() => setShown(true), index * 110);
      return () => clearTimeout(t);
    }
  }, [visible, index]);

  return (
    <div className={`about-card ${shown ? "about-show" : "about-hide"}`}>
      <div className="about-shine" />
      <div className="about-icon-box">{card.icon}</div>
      <h3 style={{
        fontFamily:"'Bebas Neue',sans-serif",
        fontSize:20, letterSpacing:1,
        color:"#fff", marginBottom:8,
      }}>{card.title}</h3>
      <p style={{
        fontSize:13.5, fontWeight:500,
        color:"rgba(255,255,255,0.45)",
        lineHeight:1.75, margin:0,
      }}>{card.desc}</p>
    </div>
  );
}

const STATS = [
  { num:"7+",   label:"Years" },
  { num:"200+", label:"Candidates" },
  { num:"12+",  label:"States" },
  { num:"95%",  label:"Retention" },
];

export default function About() {
  const [sectionRef, visible] = useInView(0.08);
  const [statsRef, statsVis]  = useInView(0.2);

  return (
    <>
      <style>{CSS}</style>
      <section className="about-section" ref={sectionRef}>

        <div className="about-grid-bg" />
        <div className="about-orb" style={{ width:500, height:500, background:"rgba(242,101,34,0.06)", top:-120, left:-150 }} />
        <div className="about-orb" style={{ width:350, height:350, background:"rgba(242,101,34,0.04)", bottom:-80, right:-60 }} />

        <div style={{ maxWidth:1160, margin:"0 auto", position:"relative", zIndex:1 }}>

          {/* Header */}
          <div style={{ textAlign:"center", marginBottom:64 }}>
            <span style={{
              fontFamily:"'Rajdhani',sans-serif", fontSize:12, fontWeight:700,
              letterSpacing:"0.22em", textTransform:"uppercase",
              color:"#f26522", display:"block", marginBottom:14,
            }}>Know More</span>

            <h2 style={{
              fontFamily:"'Bebas Neue',sans-serif",
              fontSize:"clamp(38px,6vw,64px)",
              letterSpacing:2, color:"#fff", lineHeight:1.05, marginBottom:18,
            }}>
              About{" "}
              <span style={{ color:"#f26522", textShadow:"0 0 40px rgba(242,101,34,0.35)" }}>
                Campaign India
              </span>
            </h2>

            <div className="about-line" style={{
              height:3, background:"#f26522",
              borderRadius:2, margin:"0 auto",
            }}/>
          </div>

          {/* Main Grid — Left text + Right cards */}
          <div className="about-main-grid" style={{ display:"flex", gap:60, alignItems:"flex-start" }}>

            {/* LEFT */}
            <div style={{ flex:"0 0 420px" }}>

              <p style={{
                fontSize:15.5, fontWeight:500,
                color:"rgba(255,255,255,0.55)",
                lineHeight:1.85, marginBottom:20,
              }}>
                Campaign India is a modern political consultancy firm specializing in
                election strategy, political PR, and booth-level campaign execution.
                We provide data-driven insights and strong ground support to political
                candidates and parties across India.
              </p>

              <p style={{
                fontSize:15.5, fontWeight:500,
                color:"rgba(255,255,255,0.55)",
                lineHeight:1.85, marginBottom:36,
              }}>
                Our expertise spans pre-election planning, voter outreach, war-room
                management, and digital campaign execution. We combine analytics,
                strategy, and grassroots understanding to build winning campaigns.
              </p>

              {/* Stats row */}
              <div ref={statsRef} className="about-stats-row" style={{
                display:"flex", gap:0,
                background:"rgba(255,255,255,0.03)",
                border:"1px solid rgba(255,255,255,0.07)",
                borderRadius:16, overflow:"hidden",
                marginBottom:36,
              }}>
                {STATS.map((s, i) => (
                  <div key={i} style={{
                    flex:1, textAlign:"center",
                    padding:"18px 8px",
                    borderRight: i < STATS.length-1 ? "1px solid rgba(255,255,255,0.07)" : "none",
                  }}>
                    <div
                      className={statsVis ? "about-stat-show" : "about-stat-hide"}
                      style={{
                        fontFamily:"'Bebas Neue',sans-serif",
                        fontSize:32, color:"#f26522",
                        letterSpacing:1, lineHeight:1,
                        animationDelay:`${i*120}ms`,
                      }}
                    >{s.num}</div>
                    <div style={{
                      fontSize:10, fontWeight:700,
                      letterSpacing:"0.12em", textTransform:"uppercase",
                      color:"rgba(255,255,255,0.35)", marginTop:4,
                    }}>{s.label}</div>
                  </div>
                ))}
              </div>

              <button className="about-btn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 8 16 12 12 16"/><line x1="8" y1="12" x2="16" y2="12"/>
                </svg>
                Learn More About Us
              </button>
            </div>

            {/* Vertical divider */}
            <div className="about-vdiv" />

            {/* RIGHT — Cards */}
            <div style={{ flex:1 }}>
              <div className="about-cards-grid" style={{
                display:"grid",
                gridTemplateColumns:"repeat(2,1fr)",
                gap:16,
              }}>
                {CARDS.map((card, i) => (
                  <AboutCard key={i} card={card} index={i} visible={visible} />
                ))}
              </div>

              {/* Extra highlight box */}
              <div style={{
                marginTop:16,
                background:"linear-gradient(135deg,rgba(242,101,34,0.1),rgba(242,101,34,0.03))",
                border:"1px solid rgba(242,101,34,0.2)",
                borderRadius:18, padding:"22px 24px",
                display:"flex", alignItems:"center", gap:16,
              }}>
                <div style={{
                  width:46, height:46, borderRadius:12, flexShrink:0,
                  background:"rgba(242,101,34,0.15)",
                  border:"1px solid rgba(242,101,34,0.3)",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:22,
                }}>🏆</div>
                <div>
                  <div style={{
                    fontFamily:"'Bebas Neue',sans-serif",
                    fontSize:18, letterSpacing:1, color:"#fff", marginBottom:3,
                  }}>India's Most Trusted Political Consultancy</div>
                  <div style={{
                    fontSize:13, fontWeight:500,
                    color:"rgba(255,255,255,0.4)", lineHeight:1.5,
                  }}>
                    Party-neutral · 100% Confidential · Active in 12+ States
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}