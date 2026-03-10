import { useEffect, useRef, useState, useMemo } from "react";
import CrowdImg from '../assets/State/crowd.jpg';
import Indiamap from '../assets/Indiamap.png';
import Nitishkr from '../assets/leaders/Nitish-kr.jpg'
import Modi from '../assets/leaders/Modi.jpg'
import Rahul from '../assets/leaders/Rahul.jpg'
import Arvind from '../assets/leaders/Arvind.png'
import Lalu from '../assets/leaders/Lalu.jpg'
import Akhilesh from '../assets/leaders/Akhilesh.jpg'
import Mamta from '../assets/leaders/Mamta.jpg'
import Mayawati from '../assets/leaders/Mayawati.jpg'
import Yogi from '../assets/leaders/Yogi.jpg'
import Sharad from '../assets/leaders/Sharad.jpg'
import Bhagwant from '../assets/leaders/Bhagwant.png'
import Bjp from '../assets/Symbol/Bjp.jpg'
import Congress from '../assets/Symbol/Congress.jpg' 
import AAP from '../assets/Symbol/AAP.png'
import RJD from '../assets/Symbol/RJD.jpg'
// import JDU from '../assets/Symbol/jdu.jpg'
import SP from '../assets/Symbol/Sp.jpg'
import BSP from '../assets/Symbol/BSP.png'
import NCP from '../assets/Symbol/NCP.jpg'
import ShivSena from '../assets/Symbol/ShivSena.jpg'
import TMC from '../assets/Symbol/TMC.png'
import DMK from '../assets/Symbol/DMK.png'
import TDP from '../assets/Symbol/TDP.png'
import AIMIM from '../assets/Symbol/AIMIM.jpg'
import CPI from '../assets/Symbol/CPI.png'
// import Bihar from '../assets/State/Bihar.png'
// import UP from '../assets/State/UP.jpg'
// import Jharkhand from '../assets/State/Jharkhand.png'
// import Punjab from '../assets/State/Punjab.png'
// import Haryana from '../assets/State/Haryana.png'
// import Delhi from '../assets/State/Delhi.png'
// import Goa from '../assets/State/Goa.png'
// import Chhattisgarh from '../assets/State/Chhattisgarh.png'
// import Rajasthan from '../assets/State/Rajasthan.png'
// import MP from '../assets/State/MP.svg'
// import Maharashtra from '../assets/State/Maharashtra.jpg'
// import TamilNadu from '../assets/State/Tamil Nadu.jpg'

const leaderImgs = {
  "Narendra Modi":   Modi,   
  "Rahul Gandhi":    Rahul,
  "Arvind Kejriwal": Arvind,
  "Lalu Prasad":     Lalu,
  "Nitish Kumar":    Nitishkr,
  "Akhilesh Yadav":  Akhilesh,
  "Mamata Banerjee": Mamta,
  "Mayawati":        Mayawati,
  "Yogi Adityanath": Yogi,
  "Sharad Pawar":    Sharad,
  "Bhagwant Mann":   Bhagwant,
};

const partyImgs = {
  "BJP":       Bjp,
  "Congress":  Congress,
  "AAP":       AAP,
  "RJD":       RJD,
  // "JDU":       JDU,
  "SP":        SP,
  "BSP":       BSP,
  "NCP":       NCP,
  "Shiv Sena": ShivSena,
  "TMC":       TMC,
  "DMK":       DMK,
  "TDP":       TDP,
  "AIMIM":     AIMIM,
  "CPI(M)":    CPI,
};

// const stateImgs = {
//   "Bihar":         Bihar,
//   "Uttar Pradesh": UP,
//   "Jharkhand":     Jharkhand,
//   "Punjab":        Punjab,
//   "Haryana":       Haryana,
//   "Delhi":         Delhi,
//   "Goa":           Goa,
//   "Chhattisgarh":  Chhattisgarh,
//   "Rajasthan":     Rajasthan,
//   "MP":            MP,
//   "Maharashtra":   Maharashtra,
//   "Tamil Nadu":    TamilNadu,
// };

const PARTIES = [
  { name: "BJP",       emoji: "🪷", light: "#fff3e0" },
  { name: "Congress",  emoji: "✋", light: "#e0f2f1" },
  { name: "AAP",       emoji: "🧹", light: "#e1f5fe" },
  { name: "RJD",       emoji: "🔦", light: "#ffebee" },
  { name: "JDU",       emoji: "⚡", light: "#e3f2fd" },
  { name: "SP",        emoji: "🚲", light: "#fff8e1" },
  { name: "BSP",       emoji: "🐘", light: "#ede7f6" },
  { name: "NCP",       emoji: "🕐", light: "#e8f5e9" },
  { name: "Shiv Sena", emoji: "⚔️",  light: "#fffde7" },
  { name: "TMC",       emoji: "🌸", light: "#e0f7fa" },
  { name: "DMK",       emoji: "🌅", light: "#ffebee" },
  { name: "TDP",       emoji: "🌿", light: "#f1f8e9" },
  { name: "AIMIM",     emoji: "⭐", light: "#f3e5f5" },
  { name: "CPI(M)",    emoji: "⚒️",  light: "#ffebee" },
];

const LEADERS = [
  { name: "Narendra Modi",   role: "Prime Minister",  color: "#FF6B00" },
  { name: "Rahul Gandhi",    role: "Congress Leader", color: "#00897B" },
  { name: "Arvind Kejriwal", role: "AAP Chief",       color: "#0277BD" },
  { name: "Lalu Prasad",     role: "RJD Chief",       color: "#C62828" },
  { name: "Nitish Kumar",    role: "Bihar CM",        color: "#1565C0" },
  { name: "Akhilesh Yadav",  role: "SP Chief",        color: "#E53935" },
  { name: "Mayawati",        role: "BSP Chief",       color: "#1A237E" },
  { name: "Mamata Banerjee", role: "TMC Chief",       color: "#00838F" },
  { name: "Yogi Adityanath", role: "UP CM",           color: "#FF6B00" },
  { name: "Sharad Pawar",    role: "NCP Chief",       color: "#2E7D32" },
];

// const STATES = [
//   { name: "Bihar",         color: "#f26522", path: "M15,30 L52,18 L82,24 L90,46 L84,68 L58,76 L22,70 L8,50 Z" },
//   { name: "Uttar Pradesh", color: "#1565C0", path: "M8,22 L82,8 L108,22 L112,52 L100,72 L58,82 L14,76 L4,48 Z" },
//   { name: "Jharkhand",     color: "#2E7D32", path: "M18,16 L72,10 L90,36 L84,66 L56,80 L18,74 L6,46 Z" },
//   { name: "Punjab",        color: "#6A1B9A", path: "M10,14 L56,8 L76,20 L78,44 L64,60 L20,64 L4,42 Z" },
//   { name: "Haryana",       color: "#C62828", path: "M12,10 L60,6 L78,28 L74,54 L44,66 L14,62 L4,36 Z" },
//   { name: "Delhi",         color: "#00838F", path: "M26,16 L54,12 L68,34 L60,56 L34,62 L16,44 Z" },
//   { name: "Goa",           color: "#F57F17", path: "M22,18 L60,14 L70,38 L58,60 L26,62 L12,40 Z" },
//   { name: "Chhattisgarh",  color: "#37474F", path: "M10,14 L74,6 L92,36 L88,72 L50,84 L12,78 L4,46 Z" },
//   { name: "Rajasthan",     color: "#880E4F", path: "M6,8 L82,4 L102,30 L98,70 L54,82 L8,76 L2,40 Z" },
//   { name: "MP",            color: "#1B5E20", path: "M4,12 L84,6 L102,40 L94,74 L50,82 L6,76 L2,44 Z" },
//   { name: "Maharashtra",   color: "#0277BD", path: "M8,14 L76,8 L96,34 L88,68 L46,80 L10,72 L4,42 Z" },
//   { name: "Tamil Nadu",    color: "#880E4F", path: "M20,10 L62,8 L78,32 L72,66 L40,80 L14,68 L10,40 Z" },
// ];

const QUOTES = [
  { text: "जनता की आवाज़ सबसे बड़ी ताकत है",                  author: "Campaign India" },
  { text: "Every vote shapes the nation's future",            author: "Democracy First" },
  { text: "लोकतंत्र की जड़ें जनता में हैं",                   author: "राजनीतिक संपर्क" },
  { text: "Strategy wins elections, passion wins hearts",     author: "Campaign India" },
  { text: "विकास का रास्ता जनता की सोच से निकलता है",         author: "CI" },
  { text: "Strong campaigns build stronger democracies",      author: "Campaign India" },
  { text: "मतदान करना सबसे बड़ी देशभक्ति है",                 author: "Election Commission" },
  { text: "India's voice, India's power, India's future",    author: "Campaign India" },
  { text: "हर वोट एक नई उम्मीद की शुरुआत है",                 author: "राजनीतिक संपर्क" },
  { text: "Leadership is service, campaigns are commitment", author: "Campaign India" },
];

const CONTACTS = [
  { number: "916201319554", display: "+91 62013-19554" },
  { number: "919507623272", display: "+91 95076-23272" },
];



function IndiaMap({ scale, opacity }) {
  return (
    <div style={{
      position:"absolute", top:"50%", left:"50%",
      transform:`translate(-50%,-50%) scale(${scale})`,
      opacity, width:780, height:700,
      zIndex:2, pointerEvents:"none",
    }}>
      <img
        src={Indiamap}
        alt="India Map"
        style={{
          position:"absolute", inset:0,
          width:"100%", height:"100%",
          objectFit:"contain",
          filter:"sepia(1) saturate(4) hue-rotate(345deg) brightness(0.48) contrast(1.4)",
          zIndex:1,
          background:"transparent",
        }}
      />
      <div style={{ position:"absolute", top:"38%", left:"40%", transform:"translate(-50%,-50%)", zIndex:10, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ position:"absolute", width:160, height:160, borderRadius:"50%", border:"1.5px dashed rgba(242,101,34,0.55)", animation:"ci-spin 22s linear infinite" }}/>
        <div style={{ width:114, height:114, borderRadius:"50%", background:"#f26522", border:"4px solid rgba(6,14,28,0.92)", boxShadow:"0 0 0 7px rgba(6,14,28,0.88), 0 0 36px rgba(242,101,34,0.65)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
          <span style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:32, color:"#fff", letterSpacing:4, lineHeight:1 }}>CI</span>
          <span style={{ fontFamily:"'Rajdhani',sans-serif", fontSize:8.5, color:"rgba(255,255,255,0.95)", letterSpacing:2.5, fontWeight:700, lineHeight:1.5 }}>CAMPAIGN</span>
          <span style={{ fontFamily:"'Rajdhani',sans-serif", fontSize:8.5, color:"rgba(255,255,255,0.95)", letterSpacing:2.5, fontWeight:700, lineHeight:1.5 }}>INDIA</span>
        </div>
      </div>
    </div>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@500;600;700&display=swap');
.ci-root{font-family:'Rajdhani',sans-serif}
.ci-root *{box-sizing:border-box;margin:0;padding:0}
@keyframes ci-spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
.ci-spin-ring{animation:ci-spin 22s linear infinite}
@keyframes ci-popup-in{from{opacity:0;transform:scale(0.85)}to{opacity:1;transform:scale(1)}}
.ci-party-logo{width:100px;height:100px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:40px;border:2.5px solid rgba(255,255,255,0.15);box-shadow:0 4px 18px rgba(0,0,0,0.5);transition:transform .25s,box-shadow .25s,border-color .25s;cursor:default}
.ci-party-logo:hover{transform:scale(1.18);box-shadow:0 8px 28px rgba(242,101,34,0.55);border-color:#f26522}
.ci-quote-card{flex-shrink:0;min-width:260px;max-width:300px;background:rgba(255,255,255,0.05);border:1px solid rgba(242,101,34,0.25);border-radius:14px;padding:16px 20px;transition:all .3s;cursor:default}
.ci-quote-card:hover{background:rgba(242,101,34,0.12);border-color:rgba(242,101,34,0.7);transform:translateY(-2px)}
.ci-state-card:hover .ci-state-inner{background:rgba(255,255,255,0.09)!important}
.ci-cbtn{display:flex;align-items:center;justify-content:center;gap:8px;flex:1;padding:13px 0;border-radius:10px;font-family:'Rajdhani',sans-serif;font-size:14px;font-weight:700;letter-spacing:.05em;cursor:pointer;text-decoration:none;transition:transform .18s,box-shadow .18s;border:none;color:#fff}
.ci-cbtn:hover{transform:translateY(-2px)}
.ci-btn-p:hover{transform:scale(1.05)!important;box-shadow:0 8px 28px rgba(242,101,34,0.7)!important}
.ci-btn-g:hover{border-color:rgba(255,255,255,0.75)!important}
`;

function CrowdBg() {
  return (
    <img
      src={CrowdImg}
      alt=""
      style={{
        position:"absolute", inset:0,
        width:"100%", height:"100%",
        objectFit:"cover",
        opacity:0.20,
        zIndex:0,
        pointerEvents:"none",
      }}
    />
  );
}

function ContactPopup({ onClose }) {
  return (
    <div onClick={onClose} style={{ position:"fixed", inset:0, zIndex:1000, background:"rgba(0,0,0,0.78)", backdropFilter:"blur(5px)", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div onClick={e => e.stopPropagation()} style={{ position:"relative", background:"linear-gradient(135deg,#0f2340,#1a3a60)", border:"1.5px solid rgba(242,101,34,0.5)", borderRadius:22, padding:"36px 28px 28px", width:"min(92vw,400px)", boxShadow:"0 24px 60px rgba(0,0,0,0.75)", animation:"ci-popup-in 0.3s cubic-bezier(.34,1.56,.64,1) forwards" }}>
        <button onClick={onClose} style={{ position:"absolute", top:14, right:14, background:"rgba(255,255,255,0.08)", border:"none", color:"#fff", width:32, height:32, borderRadius:"50%", fontSize:15, cursor:"pointer" }}>✕</button>
        <div style={{ textAlign:"center", marginBottom:24 }}>
          <div style={{ width:62, height:62, borderRadius:"50%", background:"#f26522", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, margin:"0 auto 12px", boxShadow:"0 0 0 8px rgba(242,101,34,0.15)" }}>📞</div>
          <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:26, color:"#fff", letterSpacing:2, marginBottom:4 }}>CONTACT US</h2>
          <p style={{ color:"rgba(255,255,255,0.5)", fontSize:12, letterSpacing:".08em" }}>Campaign India — Reach us directly</p>
        </div>
        {CONTACTS.map((c, i) => (
          <div key={i} style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:14, padding:"16px 16px", marginBottom:14 }}>
            <div style={{ color:"#f26522", fontFamily:"'Bebas Neue',sans-serif", fontSize:24, letterSpacing:2, marginBottom:12, textAlign:"center" }}>{c.display}</div>
            <div style={{ display:"flex", gap:10 }}>
              <a href={`tel:+${c.number}`} className="ci-cbtn" style={{ background:"#22c55e", boxShadow:"0 4px 14px rgba(34,197,94,0.4)" }}>
                📞 Call
              </a>
              <a href={`https://wa.me/${c.number}`} target="_blank" rel="noreferrer" className="ci-cbtn" style={{ background:"#25D366", boxShadow:"0 4px 14px rgba(37,211,102,0.4)" }}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.554 4.112 1.523 5.836L.057 24l6.305-1.654A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.372l-.36-.214-3.733.979 1.001-3.642-.235-.374A9.818 9.818 0 0112 2.182c5.424 0 9.818 4.394 9.818 9.818 0 5.425-4.394 9.818-9.818 9.818z"/></svg>
                WhatsApp
              </a>
            </div>
          </div>
        ))}
        <p style={{ textAlign:"center", color:"rgba(255,255,255,0.3)", fontSize:11, marginTop:4, letterSpacing:".06em" }}>Tap to call or message on WhatsApp</p>
      </div>
    </div>
  );
}

function ScrollRow({ children, direction = "left", duration = 14 }) {
  const trackRef = useRef(null);
  const pos      = useRef(null);
  const last     = useRef(null);
  const raf      = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let running = true;
    const init = () => {
      const half = track.scrollWidth / 4;
      if (pos.current === null) pos.current = direction === "left" ? 0 : -half;
      const step = (ts) => {
        if (!running) return;
        if (!last.current) last.current = ts;
        const dt = Math.min((ts - last.current) / 1000, 0.05);
        last.current = ts;
        const speed = half / duration;
        if (direction === "left") {
          pos.current -= speed * dt;
          if (pos.current <= -half) pos.current += half;
        } else {
          pos.current += speed * dt;
          if (pos.current >= 0) pos.current -= half;
        }
        track.style.transform = `translateX(${pos.current}px)`;
        raf.current = requestAnimationFrame(step);
      };
      raf.current = requestAnimationFrame(step);
    };
    const f = requestAnimationFrame(init);
    return () => { running = false; cancelAnimationFrame(f); cancelAnimationFrame(raf.current); };
  }, [direction, duration]);

  const repeated = [...children,...children,...children,...children];
  return (
    <div style={{ overflow:"hidden", width:"100%", borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
      <div ref={trackRef} style={{ display:"flex", gap:16, alignItems:"center", padding:"10px 0", width:"max-content", willChange:"transform" }}>
        {repeated}
      </div>
    </div>
  );
}

function LeaderCard({ l }) {
  const ini = l.name.split(" ").map(w=>w[0]).join("").slice(0,2);
  const img = leaderImgs[l.name];
  return (
    <div style={{ flexShrink:0, display:"flex", flexDirection:"column", alignItems:"center", gap:5, width:100 }}>
      <div style={{ width:110, height:110, borderRadius:"50%", overflow:"hidden", border:`2.5px solid ${l.color}`, boxShadow:`0 6px 22px rgba(0,0,0,0.6), 0 0 0 3px ${l.color}30`, flexShrink:0 }}>
        {img
          ? <img src={img} alt={l.name} style={{ width:"100%", height:"100%", objectFit:"cover", opacity: 0.5 , display:"block" }}/>
          : <div style={{ width:"100%", height:"100%", background:`linear-gradient(135deg,${l.color},${l.color}88)`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Bebas Neue',sans-serif", fontSize:22, letterSpacing:2, color:"#fff" }}>{ini}</div>
        }
      </div>
      <div style={{ color:"rgba(255,255,255,0.88)", fontSize:12.5, fontWeight:700, textAlign:"center" }}>{l.name}</div>
      <div style={{ color:"rgba(255,255,255,0.44)", fontSize:12.5, fontWeight:600, textAlign:"center", lineHeight:1.4, maxWidth:120 }}>{l.role}</div>
    </div>
  );
}

function PartyCard({ p }) {
  const img = partyImgs[p.name];
  return (
    <div style={{ flexShrink:0, display:"flex", flexDirection:"column", alignItems:"center", gap:5, width:100 }}>
      <div className="ci-party-logo" style={{ background: img ? "#fff" : p.light, overflow:"hidden", padding: img ? 0 : undefined }}>
        {img
          ? <img src={img} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"contain", opacity: 0.7, borderRadius:"50%", padding:8 }}/>
          : p.emoji
        }
      </div>
      <div style={{ color:"rgba(255,255,255,0.78)", fontSize:13, fontWeight:700, letterSpacing:".07em", textAlign:"center" }}>{p.name}</div>
    </div>
  );
}

// function StateCard({ s }) {
//   const pid = `ci-s-${s.name.replace(/\s/g,"")}`;
//   const img = stateImgs[s.name];
//   return (
//     <div className="ci-state-card" style={{ flexShrink:0, display:"flex", flexDirection:"column", alignItems:"center", gap:6, width:110 }}>
//       <div className="ci-state-inner" style={{ width:130, height:84, background:"rgba(255,255,255,0.04)", borderRadius:10, border:`1.5px solid ${s.color}50`, display:"flex", alignItems:"center", justifyContent:"center", padding:6, transition:"background .25s", overflow:"hidden" }}>
//         {img
//           ? <img src={img} alt={s.name} style={{ width:"100%", height:"100%", objectFit:"contain", display:"block" }}/>
//           : <svg viewBox="0 0 114 92" width="100%" height="100%">
//               <defs>
//                 <pattern id={pid} x="0" y="0" width="7" height="9" patternUnits="userSpaceOnUse">
//                   <circle cx="1.8" cy="1.8" r="1.2" fill={s.color} opacity="0.65"/>
//                   <ellipse cx="1.8" cy="5.5" rx="1.3" ry="2.1" fill={s.color} opacity="0.42"/>
//                   <circle cx="5.2" cy="1.8" r="1.1" fill={s.color} opacity="0.55"/>
//                   <ellipse cx="5.2" cy="5.5" rx="1.2" ry="1.9" fill={s.color} opacity="0.38"/>
//                 </pattern>
//               </defs>
//               <path d={s.path} fill="rgba(0,0,0,0.55)" transform="translate(4,6)"/>
//               <path d={s.path} fill={`url(#${pid})`} stroke={s.color} strokeWidth="2.2"/>
//               <path d={s.path} fill={`${s.color}20`}/>
//             </svg>
//         }
//       </div>
//       <span style={{ color:"rgba(255,255,255,0.78)", fontSize:9.5, fontWeight:700, letterSpacing:".09em", textTransform:"uppercase" }}>{s.name}</span>
//     </div>
//   );
// }

function QuoteCard({ q }) {
  return (
    <div className="ci-quote-card">
      <div style={{ fontSize:14, color:"rgba(255,255,255,0.92)", lineHeight:1.6, marginBottom:8, fontWeight:600 }}>"{q.text}"</div>
      <div style={{ fontSize:11, color:"#f26522", fontWeight:700, letterSpacing:".1em", textTransform:"uppercase" }}>— {q.author}</div>
    </div>
  );
}

export default function CampaignIndia() {
  const sectionRef = useRef(null);
  const [mapScale,   setMapScale]   = useState(0.3);
  const [mapOpacity, setMapOpacity] = useState(0);
  const [visible,    setVisible]    = useState(false);
  const [popup,      setPopup]      = useState(false);
  const animDone = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !animDone.current) {
        animDone.current = true;

        // STEP 1 — Rows + content turant dikhao (0ms delay)
        setVisible(true);

        // STEP 2 — India map 900ms baad zoom shuru karo
        setTimeout(() => {
          let s = 0.3, op = 0;
          const iv = setInterval(() => {
            s  = Math.min(s + 0.07, 1);
            op = Math.min(op + 0.05, 0.3);
            setMapScale(s);
            setMapOpacity(op);
            if (s >= 1) clearInterval(iv);
          }, 16);
        }, 500);
      }
    }, { threshold: 0.08 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{CSS}</style>
      {popup && <ContactPopup onClose={() => setPopup(false)} />}
      <section className="ci-root" ref={sectionRef} style={{ position:"relative", background:"#08111f", overflow:"hidden", minHeight:"100vh" }}>
        <CrowdBg />
        <div style={{ position:"absolute", inset:0, zIndex:1, pointerEvents:"none", background:"linear-gradient(to bottom,rgba(8,17,31,0.9) 0%,rgba(8,17,31,0.45) 28%,rgba(8,17,31,0.45) 72%,rgba(8,17,31,0.92) 100%)" }}/>
        <div style={{ position:"absolute", inset:0, zIndex:1, pointerEvents:"none", background:"radial-gradient(ellipse at 50% 50%,rgba(242,101,34,0.14) 0%,transparent 65%)" }}/>

        {/* Map — starts invisible, zooms in after 900ms */}
        <IndiaMap scale={mapScale} opacity={mapOpacity} />

        {/* Content — visible immediately on scroll */}
        <div style={{ position:"relative", zIndex:3, opacity:visible?1:0, transition:"opacity 0.4s ease" }}>

          <ScrollRow direction="left" duration={6}>
            {LEADERS.map((l,i) => <LeaderCard key={i} l={l}/>)}
          </ScrollRow>

          <ScrollRow direction="right" duration={5}>
            {PARTIES.map((p,i) => <PartyCard key={i} p={p}/>)}
          </ScrollRow>

          <div style={{ textAlign:"center", padding:"22px 24px 16px", position:"relative", zIndex:4 }}>
            <div style={{ display:"inline-block", background:"#f26522", color:"#fff", 
              fontSize:11, fontWeight:700, letterSpacing:".15em", textTransform:"uppercase", padding:"6px 28px", borderRadius:999, marginBottom:16, boxShadow:"0 4px 22px rgba(242,101,34,0.55)" }}>
              India's Top Election Management Firm for Individual Candidates
            </div>
            <div style={{ display:"flex", justifyContent:"center", gap:14, flexWrap:"wrap" }}>
              <button className="ci-btn-p" onClick={() => setPopup(true)}
               style={{ background:"#f26522", color:"#fff", border:"none", borderRadius:999, padding:"11px 28px", fontSize:14, fontWeight:700, letterSpacing:".06em", cursor:"pointer", fontFamily:"'Rajdhani',sans-serif", boxShadow:"0 4px 18px rgba(242,101,34,0.5)", transition:"transform .2s,box-shadow .2s" }}>📞 Contact Us</button>
              <button className="ci-btn-g" style={{ background:"transparent", color:"#fff", border:"2px solid rgba(255,255,255,0.35)", borderRadius:999, padding:"11px 28px", fontSize:14, fontWeight:700, cursor:"pointer", fontFamily:"'Rajdhani',sans-serif", transition:"border-color .2s" }}>Learn More →</button>
            </div>
          </div>

          {/* <div style={{ display:"flex", justifyContent:"center", background:"#f26522", flexWrap:"wrap" }}>
            {[{num:"7+",label:"Years Experience"},{num:"12+",label:"States Covered"},{num:"200+",label:"Candidates Served"},{num:"300+",label:"Campaign Solutions"}].map((s,i,a) => (
              <div key={i} style={{ textAlign:"center", padding:"14px 34px", borderRight:i<a.length-1?"1px solid rgba(255,255,255,0.22)":"none" }}>
                <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:34, color:"#fff", letterSpacing:2, lineHeight:1 }}>{s.num}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.88)", letterSpacing:".13em", textTransform:"uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div> */}
{/* 
          <div style={{ background:"rgba(0,0,0,0.32)" }}>
            <ScrollRow direction="left" duration={8}>
              {STATES.map((s,i) => <StateCard key={i} s={s}/>)}
            </ScrollRow>
          </div> */}

          <ScrollRow direction="right" duration={60}>
            {QUOTES.map((q,i) => <QuoteCard key={i} q={q}/>)}
          </ScrollRow>

        </div>
      </section>
    </>
  );
}
