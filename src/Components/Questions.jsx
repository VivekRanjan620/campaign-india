import { useState } from "react";

const FAQS = [
  {
    q: "What services does Campaign India offer?",
    a: "Campaign India offers end-to-end election management services including voter outreach strategy, social media campaigns, ground-level booth management, candidate branding & positioning, digital PR, opposition research, speech writing, rally management, and real-time campaign analytics. We handle everything from constituency surveys to election day coordination.",
  },
  {
    q: "How early should we engage Campaign India for an election campaign?",
    a: "Ideally, 6–12 months before the election date. This gives us enough time to conduct constituency analysis, build a strong ground team, run voter awareness drives, and establish the candidate's brand. However, we also offer rapid-deployment services for campaigns starting 2–3 months out.",
  },
  {
    q: "What makes Campaign India different from other political consultancies?",
    a: "We combine deep political ground experience with modern data-driven strategy. Unlike agencies that only handle digital, we provide complete on-ground management across Bihar, UP, Jharkhand, Delhi, and 12+ states. Our team has worked across parties and understands hyperlocal voter psychology — something no algorithm can replace.",
  },
  {
    q: "Do you work with candidates from all political parties?",
    a: "Yes. Campaign India is a neutral consultancy. We work with individual candidates across BJP, Congress, AAP, RJD, JDU, SP, BSP, and independents. Our loyalty is to the candidate we're working with, and we maintain strict confidentiality for every client.",
  },
  {
    q: "What is the typical cost of your campaign management services?",
    a: "Our packages are customized based on constituency size, election type (MLA, MP, Panchayat, Municipal), and campaign duration. We offer flexible models from basic digital-only packages to full ground + digital campaign management. Contact us directly for a tailored quote.",
  },
  {
    q: "How do you measure campaign success?",
    a: "We track multiple KPIs — voter reach, booth-level penetration, social media engagement, sentiment analysis, press coverage, and ultimately vote share vs. target. We provide weekly reports and real-time dashboards so candidates always know where their campaign stands.",
  },
  {
    q: "Do you provide services for local body elections and Panchayat elections?",
    a: "Absolutely. Local body, Nagar Panchayat, Gram Panchayat, and Municipal Corporation elections are our strong suit. Hyperlocal campaigns require deep community knowledge, and that's exactly where Campaign India excels. We have experience managing Ward-level to Zila Parishad campaigns.",
  },
  {
    q: "What kind of digital campaign services do you offer?",
    a: "Our digital wing covers: Facebook & Instagram political ad campaigns, WhatsApp broadcast strategy, YouTube content production, Google search & display ads, influencer tie-ups, viral content creation, website development, online reputation management, and 24/7 social media monitoring.",
  },
  {
    q: "Can you handle last-minute campaign crises or reputation management?",
    a: "Yes. We have a dedicated rapid-response team for crisis communication, counter-narrative building, and reputation management. Whether it's a viral controversy, opposition attack, or last-minute defection — we respond fast and strategically.",
  },
  {
    q: "Do you provide post-election services?",
    a: "Yes. We help elected representatives with constituency communication, development project PR, social media presence maintenance, voter grievance outreach programs, and preparation for the next election cycle from Day 1 of the current term.",
  },
];

function FAQItem({ item, index, isOpen, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        borderBottom: "1px solid rgba(255,255,255,0.07)",
        cursor: "pointer",
        transition: "background 0.2s",
        background: isOpen ? "rgba(242,101,34,0.06)" : "transparent",
        borderRadius: isOpen ? 8 : 0,
        marginBottom: isOpen ? 2 : 0,
      }}
    >
      {/* Question Row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 24px",
          gap: 16,
        }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: 14, flex: 1 }}
        >
          {/* Index number */}
          <span
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 13,
              color: "#f26522",
              letterSpacing: 1,
              opacity: 0.7,
              minWidth: 22,
            }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: 15.5,
              fontWeight: 600,
              color: isOpen ? "#fff" : "rgba(255,255,255,0.82)",
              lineHeight: 1.45,
              transition: "color 0.2s",
            }}
          >
            {item.q}
          </span>
        </div>

        {/* Arrow */}
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            flexShrink: 0,
            background: isOpen ? "#f26522" : "rgba(255,255,255,0.06)",
            border: isOpen ? "none" : "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.25s",
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            style={{
              transition: "transform 0.25s",
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            <path
              d="M2 4L6 8L10 4"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Answer */}
      <div
        style={{
          maxHeight: isOpen ? 400 : 0,
          overflow: "hidden",
          transition: "max-height 0.35s cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        <p
          style={{
            padding: "0 24px 22px 60px",
            fontFamily: "'Rajdhani', sans-serif",
            fontSize: 14.5,
            fontWeight: 500,
            color: "rgba(255,255,255,0.6)",
            lineHeight: 1.75,
            margin: 0,
          }}
        >
          {item.a}
        </p>
      </div>
    </div>
  );
}

export default function Questions() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@500;600;700&display=swap');
        // * { box-sizing: border-box; margin: 0; padding: 0; }
        .faq-root { background: #020618; }
        .faq-item:hover { background: rgba(255,255,255,0.02) !important; }
        .contact-btn { transition: transform 0.2s, box-shadow 0.2s; }
        .contact-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(242,101,34,0.6) !important; }
      `}</style>

      <section className="faq-root" style={{ padding: "72px 20px 80px" }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 52 }}>
            <div
              style={{
                display: "inline-block",
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#f26522",
                marginBottom: 14,
              }}
            >
              Common Questions
            </div>

            <h2
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "clamp(36px, 6vw, 58px)",
                letterSpacing: 2,
                lineHeight: 1.1,
                color: "#fff",
                marginBottom: 16,
              }}
            >
              Frequently Asked{" "}
              <span style={{ color: "#f26522" }}>Questions</span>
            </h2>

            <p
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: 15,
                fontWeight: 500,
                color: "rgba(255,255,255,0.45)",
                maxWidth: 520,
                margin: "0 auto",
                lineHeight: 1.6,
              }}
            >
              Find answers to common questions about our political consultancy
              services
            </p>

            {/* Decorative line */}
            <div
              style={{
                width: 48,
                height: 3,
                background: "#f26522",
                borderRadius: 2,
                margin: "24px auto 0",
              }}
            />
          </div>

          {/* FAQ List */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16,
              overflow: "hidden",
              backdropFilter: "blur(8px)",
            }}
          >
            {FAQS.map((item, i) => (
              <FAQItem
                key={i}
                item={item}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>

          {/* Bottom CTA */}
          <div style={{ textAlign: "center", marginTop: 48 }}>
            <p
              style={{
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: 15,
                fontWeight: 600,
                color: "rgba(255,255,255,0.45)",
                marginBottom: 20,
              }}
            >
              Still have questions? We're here to help!
            </p>
            <a
              href="tel:+916201319554"
              className="contact-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "#f26522",
                color: "#fff",
                fontFamily: "'Rajdhani', sans-serif",
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.06em",
                textDecoration: "none",
                padding: "14px 36px",
                borderRadius: 999,
                boxShadow: "0 4px 20px rgba(242,101,34,0.45)",
              }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              Contact our team
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
