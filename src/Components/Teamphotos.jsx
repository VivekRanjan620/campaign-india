import { useEffect, useRef, useState } from "react";
import Azka from "../assets/Azka.jpeg";
import Akash from "../assets/Akash.jpeg";
import Desktop from "../assets/Desktop.jpeg";
import Har1 from "../assets/Har1.jpeg";
import Img1 from "../assets/Img1.jpeg";
// import Kartik from "../assets/Kartik.jpeg";
import Ranjit from "../assets/Ranjit.jpeg";
import Shubham from "../assets/Shubham.jpeg";
import Zohaib from "../assets/Zohaib.jpeg";
import Vishesh from "../assets/Vishesh.jpeg";
import Mayank from "../assets/Mayank.jpeg";
import Haroffice1 from "../assets/Har-office1.jpeg";
import Har2 from "../assets/Har2.jpeg";
import Kartik2 from "../assets/Kartik2.jpeg";

const images = [
  Azka,
  Akash,
  Desktop,
  Har1,
  Img1,
  // Kartik,
  Ranjit,
  Shubham,
  Zohaib,
  Vishesh,
  Mayank,
  Haroffice1,
  Har2,
  Kartik2,
];

// Infinite loop — duplicate 2x, animation scrolls first half (-50%)
const LOOP = [...images, ...images];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');

.team-section {
  background: #020618;
  padding: 90px 20px;
  font-family: 'Rajdhani', sans-serif;
  position: relative;
  overflow: hidden;
}

.team-grid-bg {
  position: absolute; inset: 0; pointer-events: none;
  background-image:
    linear-gradient(rgba(242,101,34,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(242,101,34,0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  animation: team-grid 25s linear infinite;
}
@keyframes team-grid {
  0%   { transform: translateY(0); }
  100% { transform: translateY(60px); }
}

.team-orb {
  position: absolute; border-radius: 50%;
  filter: blur(130px); pointer-events: none;
}

/* Track */
.team-track {
  display: flex;
  will-change: transform;
}

/* Card */
.team-card {
  flex-shrink: 0;
  width: 280px;
  margin: 0 10px;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.07);
  background: rgba(255,255,255,0.03);
  position: relative;
  transition: transform 0.35s cubic-bezier(0.22,1,0.36,1),
              border-color 0.3s, box-shadow 0.3s;
}
.team-card:hover {
  transform: translateY(-10px) scale(1.02);
  border-color: rgba(242,101,34,0.45);
  box-shadow: 0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(242,101,34,0.2);
}

/* Image overlay on hover */
.team-card::after {
  content: '';
  position: absolute; inset: 0;
  background: linear-gradient(to top, rgba(242,101,34,0.35) 0%, transparent 55%);
  opacity: 0;
  transition: opacity 0.3s;
}
.team-card:hover::after { opacity: 1; }

/* Dot indicators */
.team-dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: rgba(255,255,255,0.18);
  transition: background 0.3s, transform 0.3s;
  cursor: pointer;
}
.team-dot.active {
  background: #f26522;
  transform: scale(1.4);
}

/* Nav buttons */
.team-nav-btn {
  width: 44px; height: 44px; border-radius: 50%;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.12);
  color: #fff; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background 0.2s, border-color 0.2s, transform 0.2s;
  flex-shrink: 0;
}
.team-nav-btn:hover {
  background: #f26522;
  border-color: #f26522;
  transform: scale(1.1);
}

/* Fade edges */
.team-fade-left {
  position: absolute; left: 0; top: 0; bottom: 0;
  width: 120px; pointer-events: none; z-index: 2;
  background: linear-gradient(to right, #020618 0%, transparent 100%);
}
.team-fade-right {
  position: absolute; right: 0; top: 0; bottom: 0;
  width: 120px; pointer-events: none; z-index: 2;
  background: linear-gradient(to left, #020618 0%, transparent 100%);
}

/* Underline grow */
@keyframes team-line { from{width:0} to{width:64px} }
.team-line { animation: team-line 0.7s cubic-bezier(0.22,1,0.36,1) 0.2s both; }

/* Stat chips */
.team-chip {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(242,101,34,0.08);
  border: 1px solid rgba(242,101,34,0.2);
  border-radius: 999px; padding: 8px 20px;
  font-size: 13px; font-weight: 700;
  color: rgba(255,255,255,0.7);
  letter-spacing: 0.05em;
}
.team-chip span { color: #f26522; font-family: 'Bebas Neue', sans-serif; font-size: 18px; }

@media(max-width:640px) {
  .team-card { width: 220px; }
  .team-chips { flex-direction: column !important; align-items: center !important; }
}
`;

export default function TeamSlider() {
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const rafRef = useRef(null);
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Wait for render, then get half width (original 14 images width)
    const animate = () => {
      if (!track) return;
      const halfW = track.scrollWidth / 2;

      const step = () => {
        if (!pausedRef.current) {
          posRef.current += 4.4; // ← SPEED: badha = fast, kam = slow
          if (posRef.current >= halfW) posRef.current = 0;
          track.style.transform = `translateX(-${posRef.current}px)`;
        }
        rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    };

    // Small delay to let images load
    const t = setTimeout(animate, 100);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const togglePause = () => {
    pausedRef.current = !pausedRef.current;
    setPaused((p) => !p);
  };

  return (
    <>
      <style>{CSS}</style>
      <section className="team-section">
        {/* BG */}
        <div className="team-grid-bg" />
        <div
          className="team-orb"
          style={{
            width: 500,
            height: 500,
            background: "rgba(242,101,34,0.06)",
            top: -100,
            left: -150,
          }}
        />
        <div
          className="team-orb"
          style={{
            width: 350,
            height: 350,
            background: "rgba(242,101,34,0.04)",
            bottom: -60,
            right: -80,
          }}
        />

        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            position: "relative",
            zIndex: 1,
          }}
        >
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <span
              style={{
                fontFamily: "'Rajdhani',sans-serif",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#f26522",
                display: "block",
                marginBottom: 14,
              }}
            >
              The People Behind the Wins
            </span>

            <h2
              style={{
                fontFamily: "'Bebas Neue',sans-serif",
                fontSize: "clamp(38px,6vw,64px)",
                letterSpacing: 2,
                color: "#fff",
                lineHeight: 1.05,
                marginBottom: 16,
              }}
            >
              Meet Our{" "}
              <span
                style={{
                  color: "#f26522",
                  textShadow: "0 0 40px rgba(242,101,34,0.35)",
                }}
              >
                Team
              </span>
            </h2>

            <p
              style={{
                color: "rgba(255,255,255,0.4)",
                fontSize: 15,
                fontWeight: 500,
                lineHeight: 1.75,
                maxWidth: 480,
                margin: "0 auto",
              }}
            >
              Strategists, data analysts, ground leaders and digital experts —
              united by one goal: your victory.
            </p>

            <div
              className="team-line"
              style={{
                height: 3,
                background: "#f26522",
                borderRadius: 2,
                margin: "20px auto 0",
              }}
            />
          </div>

          {/* Stat chips */}
          <div
            className="team-chips"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 12,
              marginBottom: 48,
              flexWrap: "wrap",
            }}
          >
            {[
              { label: "Team Members", val: "25+" },
              { label: "States Active", val: "12+" },
              { label: "Elections Managed", val: "200+" },
            ].map((c, i) => (
              <div key={i} className="team-chip">
                <span>{c.val}</span> {c.label}
              </div>
            ))}
          </div>

          {/* Slider */}
          <div style={{ position: "relative" }}>
            {/* Fade edges */}
            <div className="team-fade-left" />
            <div className="team-fade-right" />

            {/* Overflow container */}
            <div style={{ overflow: "hidden", borderRadius: 12 }}>
              <div
                ref={trackRef}
                className="team-track"
                onMouseEnter={() => {
                  pausedRef.current = true;
                  setPaused(true);
                }}
                onMouseLeave={() => {
                  pausedRef.current = false;
                  setPaused(false);
                }}
              >
                {LOOP.map((img, i) => (
                  <div key={i} className="team-card">
                    <img
                      src={img}
                      alt="team"
                      style={{
                        width: "100%",
                        height: 240,
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                    {/* Bottom orange bar */}
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 3,
                        background:
                          "linear-gradient(90deg,#f26522,transparent)",
                        opacity: 0.6,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Nav buttons */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 16,
                marginTop: 32,
              }}
            >
              <button
                className="team-nav-btn"
                onClick={() => {
                  pausedRef.current = true;
                  setPaused(true);
                  setTimeout(() => {
                    pausedRef.current = false;
                    setPaused(false);
                  }, 2000);
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                className="team-nav-btn"
                onClick={togglePause}
                style={{ width: 52, height: 52 }}
              >
                {paused ? (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                ) : (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                  </svg>
                )}
              </button>
              <button
                className="team-nav-btn"
                onClick={() => {
                  pausedRef.current = true;
                  setPaused(true);
                  setTimeout(() => {
                    pausedRef.current = false;
                    setPaused(false);
                  }, 2000);
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>

            {/* Hint text */}
            <p
              style={{
                textAlign: "center",
                marginTop: 16,
                fontSize: 12,
                fontWeight: 500,
                color: "rgba(255,255,255,0.2)",
                letterSpacing: "0.08em",
              }}
            >
              Hover to pause · Click ⏸ to pause/play
            </p>
          </div>

          {/* Bottom strip */}
          <div
            style={{
              marginTop: 56,
              background:
                "linear-gradient(135deg,rgba(242,101,34,0.1),rgba(242,101,34,0.03))",
              border: "1px solid rgba(242,101,34,0.18)",
              borderRadius: 18,
              padding: "28px 36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "'Bebas Neue',sans-serif",
                  fontSize: 24,
                  letterSpacing: 1.5,
                  color: "#fff",
                  marginBottom: 5,
                }}
              >
                Want to Join Campaign India?
              </div>
              <p
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontSize: 13,
                  fontWeight: 500,
                  margin: 0,
                }}
              >
                We're always looking for passionate political strategists and
                tech talent.
              </p>
            </div>
            <a
              href="mailto:info@campaignindia.in"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#f26522",
                color: "#fff",
                fontFamily: "'Rajdhani',sans-serif",
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.06em",
                textDecoration: "none",
                padding: "12px 28px",
                borderRadius: 999,
                flexShrink: 0,
                boxShadow: "0 4px 20px rgba(242,101,34,0.4)",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 28px rgba(242,101,34,0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "";
                e.currentTarget.style.boxShadow =
                  "0 4px 20px rgba(242,101,34,0.4)";
              }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Join Our Team
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
