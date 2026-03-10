import { useState } from "react";

const segments = [
  { id: 0, label: "DIGITAL MEDIA\nOFFICIAL",   angle: -90,  desc: "Official digital channels, social media pages & verified accounts management." },
  { id: 1, label: "SURVEY &\nFEEDBACK",        angle: -30,  desc: "Ground-level surveys, voter feedback collection & sentiment analysis." },
  { id: 2, label: "MEDIA",                      angle: 30,   desc: "Print, TV & radio media planning, buying and campaign execution." },
  { id: 3, label: "ATL & BTL",                  angle: 90,   desc: "Above & below the line marketing — hoardings, pamphlets, events." },
  { id: 4, label: "CADRE ICEA",                 angle: 150,  desc: "Cadre training, ideology communication & election agent management." },
  { id: 5, label: "DATA ANALYTICS",             angle: 210,  desc: "Voter data analysis, booth-level intelligence & predictive modelling." },
  { id: 6, label: "WHATSAPP\nNETWORK",          angle: 270,  desc: "Grassroots WhatsApp network for rapid message dissemination." },
  { id: 7, label: "DIGITAL MEDIA\nUNOFFICIAL",  angle: 330,  desc: "Organic community pages, influencer outreach & viral content strategy." },
];

const toRad = (deg) => (deg * Math.PI) / 180;

// SVG donut segment path
function segmentPath(cx, cy, innerR, outerR, startDeg, endDeg) {
  const s = toRad(startDeg), e = toRad(endDeg);
  const x1 = cx + outerR * Math.cos(s), y1 = cy + outerR * Math.sin(s);
  const x2 = cx + outerR * Math.cos(e), y2 = cy + outerR * Math.sin(e);
  const x3 = cx + innerR * Math.cos(e), y3 = cy + innerR * Math.sin(e);
  const x4 = cx + innerR * Math.cos(s), y4 = cy + innerR * Math.sin(s);
  return `M ${x1} ${y1} A ${outerR} ${outerR} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${innerR} ${innerR} 0 0 0 ${x4} ${y4} Z`;
}

// Label position midpoint
function labelPos(cx, cy, r, angleDeg) {
  const a = toRad(angleDeg);
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

const CX = 250, CY = 250;
const OUTER = 220, INNER = 130, GAP = 2;
const LABEL_R = 175;
const SEGMENT_SPAN = 360 / segments.length;

export default function CampaignCycle() {
  const [hovered, setHovered] = useState(null);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Barlow:wght@400;500;600;700&display=swap');

        .cycle-section {
          background: #f5f0e8;
          padding: 72px 24px 80px;
          font-family: 'Barlow', sans-serif;
        }

        .cycle-eyebrow {
          text-align: center;
          color: #f26522;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: 10px;
          font-style: italic;
        }

        .cycle-title {
          text-align: center;
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2rem, 5vw, 3.2rem);
          font-weight: 900;
          color: #1a2e4a;
          margin-bottom: 14px;
          line-height: 1.1;
        }

        .cycle-title span { color: #f26522; }

        .cycle-subtitle {
          text-align: center;
          color: #64748b;
          font-size: 15px;
          max-width: 560px;
          margin: 0 auto 48px;
          line-height: 1.6;
        }

        .cycle-card {
          background: #1a2e4a;
          border-radius: 20px;
          padding: 40px 24px 40px;
          max-width: 700px;
          margin: 0 auto;
          position: relative;
          box-shadow: 0 24px 64px rgba(26,46,74,0.25);
        }

        .wheel-wrap {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        .segment-path {
          cursor: pointer;
          transition: filter 0.2s, opacity 0.2s;
        }

        .segment-path:hover {
          filter: brightness(1.35);
          opacity: 1 !important;
        }

        .tooltip-box {
          position: absolute;
          bottom: -70px;
          left: 50%;
          transform: translateX(-50%);
          background: #f26522;
          color: white;
          border-radius: 12px;
          padding: 12px 20px;
          font-size: 13px;
          font-weight: 500;
          line-height: 1.5;
          max-width: 340px;
          width: max-content;
          text-align: center;
          box-shadow: 0 8px 24px rgba(242,101,34,0.45);
          transition: opacity 0.2s;
          pointer-events: none;
          z-index: 10;
        }

        .tooltip-box::before {
          content: '';
          position: absolute;
          top: -8px; left: 50%;
          transform: translateX(-50%);
          border: 8px solid transparent;
          border-bottom-color: #f26522;
          border-top: none;
        }

        .tooltip-title {
          font-weight: 800;
          font-size: 12px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          margin-bottom: 4px;
          color: #fff3e8;
        }

        .legend {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin-top: 90px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(255,255,255,0.07);
          border-radius: 999px;
          padding: 5px 14px 5px 10px;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .legend-item:hover, .legend-item.active {
          background: #f26522;
          transform: translateY(-2px);
        }

        .legend-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .legend-label {
          font-size: 11px;
          font-weight: 700;
          color: rgba(255,255,255,0.8);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          white-space: nowrap;
        }

        .legend-item:hover .legend-label,
        .legend-item.active .legend-label { color: #fff; }

        /* Pulse ring on center */
        @keyframes pulse-ring {
          0%   { transform: translate(-50%,-50%) scale(0.95); opacity: 0.6; }
          100% { transform: translate(-50%,-50%) scale(1.08); opacity: 0; }
        }
        .pulse-ring {
          position: absolute;
          top: 50%; left: 50%;
          width: 104px; height: 104px;
          border-radius: 50%;
          border: 2px solid rgba(242,101,34,0.5);
          animation: pulse-ring 2s ease-out infinite;
          pointer-events: none;
        }

        /* Rotate animation on the outer ring */
        @keyframes slow-spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .spin-ring {
          animation: slow-spin 40s linear infinite;
          transform-origin: 250px 250px;
        }
      `}</style>

      <div className="cycle-section">
        <p className="cycle-eyebrow">Our Approach</p>
        <h2 className="cycle-title">360<sup style={{ fontSize: "0.5em", verticalAlign: "super" }}>°</sup> <span>Campaign Cycle</span></h2>
        <p className="cycle-subtitle">
          A comprehensive approach covering every aspect of political campaign management
        </p>

        <div className="cycle-card">
          <div className="wheel-wrap">
            <svg width="500" height="500" viewBox="0 0 500 500"
              style={{ maxWidth: "100%", overflow: "visible" }}>

              {/* Outer decorative dashed ring */}
              <circle
                className="spin-ring"
                cx={CX} cy={CY} r={236}
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
                strokeDasharray="4 8"
              />

              {/* Segments */}
              {segments.map((seg, i) => {
                const startAngle = -90 + i * SEGMENT_SPAN + GAP / 2;
                const endAngle   = -90 + (i + 1) * SEGMENT_SPAN - GAP / 2;
                const isHovered  = hovered === i;

                // Alternating shades for visual depth
                const baseColor = i % 2 === 0 ? "#1e3a5f" : "#243d65";
                const hoverColor = "#2d5280";

                return (
                  <path
                    key={seg.id}
                    className="segment-path"
                    d={segmentPath(CX, CY, INNER, OUTER, startAngle, endAngle)}
                    fill={isHovered ? hoverColor : baseColor}
                    stroke="#132238"
                    strokeWidth="2"
                    opacity={hovered !== null && !isHovered ? 0.6 : 1}
                    onMouseEnter={() => setHovered(i)}
                    onMouseLeave={() => setHovered(null)}
                  />
                );
              })}

              {/* Inner ring (darker) */}
              <circle cx={CX} cy={CY} r={INNER - 2} fill="#162d4f" />
              <circle cx={CX} cy={CY} r={INNER - 14} fill="#1a3356" />

              {/* Center white circle */}
              <circle cx={CX} cy={CY} r={80} fill="white" />

              {/* Center text */}
              <text x={CX} y={CY - 10} textAnchor="middle"
                fill="#f26522" fontSize="15" fontWeight="800"
                fontFamily="Barlow, sans-serif" letterSpacing="2">
                RESEARCH
              </text>
              <text x={CX} y={CY + 10} textAnchor="middle"
                fill="#1a2e4a" fontSize="11" fontWeight="600"
                fontFamily="Barlow, sans-serif" letterSpacing="1.5">
                CORE
              </text>
              <text x={CX} y={CY + 26} textAnchor="middle"
                fill="#1a2e4a" fontSize="11" fontWeight="600"
                fontFamily="Barlow, sans-serif" letterSpacing="1.5">
                STRATEGY
              </text>

              {/* Segment labels */}
              {segments.map((seg, i) => {
                const midAngle = -90 + i * SEGMENT_SPAN + SEGMENT_SPAN / 2;
                const pos = labelPos(CX, CY, LABEL_R, midAngle);
                const isHovered = hovered === i;
                const lines = seg.label.split("\n");

                return (
                  <g key={`label-${i}`}
                    style={{ cursor: "pointer", pointerEvents: "none" }}>
                    {lines.map((line, li) => (
                      <text
                        key={li}
                        x={pos.x}
                        y={pos.y + (li - (lines.length - 1) / 2) * 13}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={isHovered ? "#f26522" : "rgba(255,255,255,0.85)"}
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="Barlow, sans-serif"
                        letterSpacing="0.8"
                        style={{ transition: "fill 0.2s", pointerEvents: "none" }}
                      >
                        {line}
                      </text>
                    ))}
                    {/* Arrow indicator on hover */}
                    {isHovered && (() => {
                      const arrowAngle = toRad(midAngle);
                      const ax = CX + (OUTER + 16) * Math.cos(arrowAngle);
                      const ay = CY + (OUTER + 16) * Math.sin(arrowAngle);
                      const bx = CX + (OUTER + 26) * Math.cos(arrowAngle);
                      const by = CY + (OUTER + 26) * Math.sin(arrowAngle);
                      return (
                        <g>
                          <circle cx={ax} cy={ay} r={10} fill="#f26522" opacity="0.9"/>
                          <line x1={ax} y1={ay} x2={bx} y2={by}
                            stroke="#f26522" strokeWidth="2" strokeLinecap="round"/>
                          <text x={ax} y={ay} textAnchor="middle" dominantBaseline="middle"
                            fill="white" fontSize="10" fontWeight="900"
                            fontFamily="Barlow, sans-serif">→</text>
                        </g>
                      );
                    })()}
                  </g>
                );
              })}
            </svg>

            {/* Pulse ring around center */}
            <div className="pulse-ring" />

            {/* Tooltip */}
            {hovered !== null && (
              <div className="tooltip-box">
                <div className="tooltip-title">{segments[hovered].label.replace("\n", " ")}</div>
                {segments[hovered].desc}
              </div>
            )}
          </div>

          {/* Legend pills */}
          <div className="legend">
            {segments.map((seg, i) => (
              <div
                key={i}
                className={`legend-item ${hovered === i ? "active" : ""}`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="legend-dot"
                  style={{ background: i % 2 === 0 ? "#f26522" : "#5a8fc4" }} />
                <span className="legend-label">{seg.label.replace("\n", " ")}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}