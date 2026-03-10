import { useState } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Rajdhani:wght@400;500;600;700&display=swap');

.ci-contact-section {
  background: #020618;
  padding: 80px 20px;
  font-family: 'Rajdhani', sans-serif;
}

.ci-contact-input {
  width: 100%;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  padding: 13px 16px;
  color: #fff;
  font-family: 'Rajdhani', sans-serif;
  font-size: 14px;
  font-weight: 500;
  outline: none;
  transition: border-color 0.2s, background 0.2s;
}
.ci-contact-input::placeholder { color: rgba(255,255,255,0.28); }
.ci-contact-input:focus {
  border-color: #f26522;
  background: rgba(242,101,34,0.05);
}

.ci-info-card {
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px;
  padding: 18px 20px;
  transition: border-color 0.25s, background 0.25s;
  text-decoration: none;
}
.ci-info-card:hover {
  border-color: rgba(242,101,34,0.4);
  background: rgba(242,101,34,0.05);
}

.ci-send-btn {
  width: 100%;
  background: #f26522;
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 15px;
  font-family: 'Rajdhani', sans-serif;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.08em;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
  box-shadow: 0 4px 20px rgba(242,101,34,0.35);
}
.ci-send-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(242,101,34,0.55);
  background: #e05518;
}
.ci-send-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

@media (max-width: 768px) {
  .ci-contact-grid { flex-direction: column !important; }
  .ci-contact-form-row { flex-direction: column !important; }
}
`;

const INFO = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f26522" strokeWidth="2" strokeLinecap="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    label: "Phone",
    value: "+91 62013-19554",
    sub: "+91 95076-23272",
    href: "tel:+916201319554",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f26522" strokeWidth="2" strokeLinecap="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    label: "Email",
    value: "ranjanv746@gmail.com",
    href: "mailto:ranjanv746@gmail.com",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f26522" strokeWidth="2" strokeLinecap="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Location",
    value: "New Delhi, India",
    sub: "Operating across 12+ States",
    href: "https://maps.google.com",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm({ name: "", email: "", phone: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    }, 1200);
  };

  return (
    <>
      <style>{CSS}</style>

      <section className="ci-contact-section">
        <div style={{ maxWidth: 1160, margin: "0 auto" }}>

          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <span style={{
              fontFamily: "'Rajdhani', sans-serif",
              fontSize: 12, fontWeight: 700,
              letterSpacing: "0.22em", textTransform: "uppercase",
              color: "#f26522", display: "block", marginBottom: 14,
            }}>Get In Touch</span>

            <h2 style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(40px, 6vw, 64px)",
              letterSpacing: 2, color: "#fff", lineHeight: 1,
              marginBottom: 18,
            }}>
              Contact{" "}
              <span style={{ color: "#f26522" }}>Us</span>
            </h2>

            <p style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: 15, fontWeight: 500, lineHeight: 1.7,
              maxWidth: 500, margin: "0 auto",
            }}>
              Ready to transform your political journey? Reach out to us for a consultation.
            </p>

            <div style={{ width: 48, height: 3, background: "#f26522", borderRadius: 2, margin: "22px auto 0" }}/>
          </div>

          {/* Main Grid */}
          <div className="ci-contact-grid" style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>

            {/* LEFT — Info */}
            <div style={{ flex: "0 0 380px" }}>
              <h3 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 28, letterSpacing: 1.5,
                color: "#fff", marginBottom: 12,
              }}>
                Let's Discuss Your Vision
              </h3>
              <p style={{
                color: "rgba(255,255,255,0.42)", fontSize: 14,
                fontWeight: 500, lineHeight: 1.75, marginBottom: 32,
              }}>
                Whether you're planning a campaign, need strategic advice, or want to explore partnership opportunities — we're here to help.
              </p>

              {/* Info Cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {INFO.map((item, i) => (
                  <a key={i} href={item.href} className="ci-info-card" target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    {/* Icon box */}
                    <div style={{
                      width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                      background: "rgba(242,101,34,0.12)",
                      border: "1px solid rgba(242,101,34,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "#f26522", marginBottom: 4 }}>
                        {item.label}
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>{item.value}</div>
                      {item.sub && <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginTop: 2 }}>{item.sub}</div>}
                    </div>
                  </a>
                ))}
              </div>

              {/* WhatsApp quick link */}
              <a
                href="https://wa.me/916201319554"
                target="_blank" rel="noreferrer"
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  marginTop: 24, padding: "13px 20px",
                  background: "rgba(37,211,102,0.1)",
                  border: "1px solid rgba(37,211,102,0.25)",
                  borderRadius: 12, textDecoration: "none",
                  color: "#25D366", fontWeight: 700, fontSize: 14,
                  transition: "background 0.2s",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.554 4.112 1.523 5.836L.057 24l6.305-1.654A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.372l-.36-.214-3.733.979 1.001-3.642-.235-.374A9.818 9.818 0 0112 2.182c5.424 0 9.818 4.394 9.818 9.818 0 5.425-4.394 9.818-9.818 9.818z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>

            {/* RIGHT — Form */}
            <div style={{ flex: 1 }}>
              <div style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 20,
                padding: "36px 32px",
                backdropFilter: "blur(10px)",
              }}>

                {sent ? (
                  <div style={{ textAlign: "center", padding: "40px 20px" }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                    <h3 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: "#fff", letterSpacing: 1.5, marginBottom: 8 }}>Message Sent!</h3>
                    <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>Our team will get back to you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>

                    {/* Row 1 */}
                    <div className="ci-contact-form-row" style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                      <div style={{ flex: 1 }}>
                        <label style={{ display: "block", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginBottom: 8 }}>
                          Your Name <span style={{ color: "#f26522" }}>*</span>
                        </label>
                        <input
                          className="ci-contact-input"
                          type="text" name="name"
                          placeholder="Your Name"
                          value={form.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div style={{ flex: 1 }}>
                        <label style={{ display: "block", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginBottom: 8 }}>
                          Email Address <span style={{ color: "#f26522" }}>*</span>
                        </label>
                        <input
                          className="ci-contact-input"
                          type="email" name="email"
                          placeholder="abc@email.com"
                          value={form.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    {/* Row 2 */}
                    <div style={{ marginBottom: 16 }}>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginBottom: 8 }}>
                        Phone Number <span style={{ color: "#f26522" }}>*</span>
                      </label>
                      <input
                        className="ci-contact-input"
                        type="tel" name="phone"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    {/* Row 3 */}
                    <div style={{ marginBottom: 24 }}>
                      <label style={{ display: "block", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)", marginBottom: 8 }}>
                        Your Message <span style={{ color: "#f26522" }}>*</span>
                      </label>
                      <textarea
                        className="ci-contact-input"
                        name="message"
                        placeholder="Tell us about your requirements — election type, constituency, timeline..."
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        style={{ resize: "vertical" }}
                      />
                    </div>

                    <button type="submit" className="ci-send-btn" disabled={loading}>
                      {loading ? (
                        <>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" style={{ animation: "ci-spin 1s linear infinite" }}>
                            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                          </svg>
                          Send Message
                        </>
                      )}
                    </button>

                    <p style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.25)", marginTop: 14, fontWeight: 500 }}>
                      🔒 Your information is 100% confidential
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}