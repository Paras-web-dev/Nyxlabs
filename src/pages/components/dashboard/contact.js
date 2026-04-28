import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ═══════════════════════════════════════════════════════════════════
//  GMAIL INTEGRATION — SETUP IN 60 SECONDS (Web3Forms — FREE)
// ═══════════════════════════════════════════════════════════════════
//  1. Open https://web3forms.com in your browser
//  2. Enter your email:  Parasnov3@gmail.com  → Click "Create Access Key"
//  3. Check your Gmail inbox → copy the Access Key they send you
//  4. Paste it below replacing  YOUR_ACCESS_KEY_HERE
//  5. Save the file → npm start → form submissions go straight to Gmail ✓
// ═══════════════════════════════════════════════════════════════════
const WEB3FORMS_KEY = "e564efe0-42ef-47ea-9888-f63bc4336301";
// ═══════════════════════════════════════════════════════════════════

const infoCards = [
  { icon: "✉", title: "Email",         value: "Parasnov3@gmail.com",  sub: "We reply within 24 hours",  color: "#7c3aed" },
  { icon: "◎", title: "Location",      value: "Remote • Global",       sub: "Available worldwide",       color: "#a855f7" },
  { icon: "⬡", title: "Collaboration", value: "Open to Work",          sub: "Partnerships • Projects",   color: "#e879f9" },
];

/* ── Toast notification ── */
function Toast({ message, type, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 60, scale: 0.9 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: "fixed", bottom: 32, right: 32, zIndex: 9999,
        padding: "16px 24px", borderRadius: 14, backdropFilter: "blur(20px)",
        background: type === "success"
          ? "linear-gradient(135deg,rgba(34,197,94,.18),rgba(16,185,129,.12))"
          : "linear-gradient(135deg,rgba(244,63,94,.18),rgba(239,68,68,.12))",
        border: type === "success"
          ? "1px solid rgba(34,197,94,.35)" : "1px solid rgba(244,63,94,.35)",
        display: "flex", alignItems: "center", gap: 12,
        maxWidth: 400, boxShadow: "0 16px 48px rgba(0,0,0,.5)",
      }}>
      <span style={{ fontSize: 22, color: type === "success" ? "#86efac" : "#fca5a5" }}>
        {type === "success" ? "✓" : "✕"}
      </span>
      <p style={{
        fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 500,
        color: type === "success" ? "#86efac" : "#fca5a5", lineHeight: 1.5, margin: 0,
      }}>{message}</p>
      <button onClick={onClose} style={{
        marginLeft: "auto", background: "none", border: "none",
        cursor: "pointer", color: "rgba(241,240,245,.5)", fontSize: 20, padding: "0 0 0 8px",
      }}>×</button>
    </motion.div>
  );
}

/* ── Single field component ── */
function Field({ label, type = "text", name, value, onChange, error, placeholder, multiline, rows = 5 }) {
  const [focused, setFocused] = useState(false);
  const style = {
    width: "100%", padding: "14px 18px", borderRadius: 12, outline: "none",
    fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#f1f0f5",
    transition: "all .25s ease", resize: multiline ? "vertical" : "none",
    minHeight: multiline ? `${rows * 24 + 28}px` : "auto",
    background: focused ? "rgba(124,58,237,.07)" : "rgba(255,255,255,.025)",
    border: error
      ? "1px solid rgba(244,63,94,.55)"
      : focused ? "1px solid rgba(124,58,237,.55)" : "1px solid rgba(124,58,237,.18)",
    boxShadow: focused ? "0 0 0 3px rgba(124,58,237,.12)" : "none",
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <label style={{
        fontFamily: "'DM Sans',sans-serif", fontSize: 12, fontWeight: 600,
        letterSpacing: "0.08em", textTransform: "uppercase", transition: "color .2s ease",
        color: error ? "#f87171" : focused ? "#c084fc" : "rgba(241,240,245,.5)",
      }}>{label}</label>
      {multiline
        ? <textarea name={name} value={value} onChange={onChange} placeholder={placeholder}
            rows={rows} style={style} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />
        : <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder}
            style={style} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} />}
      <AnimatePresence>
        {error && (
          <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#f87171" }}>
            ⚠ {error}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ══════════════════ MAIN COMPONENT ══════════════════ */
export default function Contact() {
  const empty = { name: "", email: "", phone: "", subject: "", message: "" };
  const [form, setForm]     = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [toast, setToast]   = useState(null);

  /* Validation */
  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!form.email.trim())   e.email   = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email address";
    if (!form.phone.trim())   e.phone   = "Phone number is required";
    else if (!/^[\d\s+\-().]{7,15}$/.test(form.phone))
      e.phone = "Enter a valid phone number";
    if (!form.message.trim()) e.message = "Message is required";
    else if (form.message.trim().length < 20)
      e.message = "Please write at least 20 characters";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: "" }));
  };

  const pop = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 6000);
  };

  /* Submit — sends directly to Parasnov3@gmail.com via Web3Forms API */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const v = validate();
    if (Object.keys(v).length) { setErrors(v); return; }

    if (WEB3FORMS_KEY === "YOUR_ACCESS_KEY_HERE") {
      pop("error",
        "Add your Web3Forms key to contact.js. Visit web3forms.com → enter Parasnov3@gmail.com → copy the key."
      );
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: form.subject
            ? `[NyxLabs] ${form.subject}`
            : `[NyxLabs] New message from ${form.name}`,
          from_name:  "NyxLabs Contact Form",
          name:       form.name,
          email:      form.email,
          phone:      form.phone,
          message:    form.message,
          // Formats the email body nicely
          botcheck:   "",
        }),
      });

      const data = await res.json();

      if (data.success) {
        setForm(empty);
        setStatus("success");
        pop("success", "Message sent! We'll get back to you within 24 hours. 🚀");
      } else {
        throw new Error(data.message || "Submission failed");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      pop("error", "Something went wrong. Please email us at Parasnov3@gmail.com directly.");
    } finally {
      setStatus("idle");
    }
  };

  /* ── Render ── */
  return (
    <>
      <div style={{ minHeight: "100vh", padding: "120px 60px 80px", maxWidth: 1200, margin: "0 auto" }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: 72 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "6px 16px", borderRadius: 100,
            background: "rgba(124,58,237,.1)", border: "1px solid rgba(124,58,237,.25)", marginBottom: 20,
          }}>
            <span style={{ fontSize: 11, fontFamily: "'DM Sans',sans-serif", fontWeight: 500, color: "#c084fc", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Get In Touch
            </span>
          </div>
          <h1 style={{
            fontFamily: "'Syne',sans-serif", fontWeight: 800,
            fontSize: "clamp(38px,6vw,62px)", lineHeight: 1.05, letterSpacing: "-0.02em",
            color: "#f1f0f5", marginBottom: 16,
          }}>
            Connect With{" "}
            <span style={{ background: "linear-gradient(135deg,#a855f7,#e879f9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              NyxLabs
            </span>
          </h1>
          <p style={{ fontFamily: "'DM Sans',sans-serif", fontWeight: 300, fontSize: 17, color: "rgba(241,240,245,.5)", maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
            Ready to build something dark and powerful? Let's talk.
          </p>
        </motion.div>

        {/* Info cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 56 }}>
          {infoCards.map((c, i) => (
            <motion.div key={i} whileHover={{ y: -4 }}
              style={{ padding: "28px 24px", borderRadius: 16,
                background: "rgba(255,255,255,.025)", border: "1px solid rgba(124,58,237,.12)",
                transition: "all .3s ease" }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, marginBottom: 16,
                background: `${c.color}18`, border: `1px solid ${c.color}30`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, color: c.color }}>{c.icon}</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 600, color: "rgba(241,240,245,.4)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>{c.title}</div>
              <div style={{ fontFamily: "'Syne',sans-serif", fontWeight: 600, fontSize: 15, color: "#f1f0f5", marginBottom: 4 }}>{c.value}</div>
              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(241,240,245,.4)" }}>{c.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Form card */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}
          style={{ padding: "52px 56px", borderRadius: 28,
            background: "rgba(255,255,255,.02)", border: "1px solid rgba(124,58,237,.15)",
            position: "relative", overflow: "hidden" }}>

          <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%",
            background: "radial-gradient(circle,rgba(124,58,237,.07) 0%,transparent 70%)", pointerEvents: "none" }} />

          <div className="contact-grid">
            {/* Left */}
            <div>
              <h2 style={{ fontFamily: "'Syne',sans-serif", fontWeight: 700, fontSize: 27, color: "#f1f0f5", marginBottom: 14, lineHeight: 1.25 }}>
                Send Us a Message
              </h2>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, lineHeight: 1.8, color: "rgba(241,240,245,.45)", marginBottom: 28 }}>
                Fill the form and we'll reply within 24 hours. Or reach us directly at{" "}
                <a href="mailto:Parasnov3@gmail.com" style={{ color: "#c084fc" }}>Parasnov3@gmail.com</a>
              </p>
              {["Fast Response Time", "No Spam. Ever.", "Professional & Discreet"].map((t, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 22, height: 22, borderRadius: 6, flexShrink: 0,
                    background: "rgba(124,58,237,.2)", border: "1px solid rgba(124,58,237,.3)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#a855f7" }}>✓</div>
                  <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "rgba(241,240,245,.6)" }}>{t}</span>
                </div>
              ))}
            </div>

            {/* Right — Form */}
            <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div className="two-col">
                <Field label="Full Name *"     name="name"    value={form.name}    onChange={handleChange} error={errors.name}    placeholder="John Doe" />
                <Field label="Email Address *" name="email"   value={form.email}   onChange={handleChange} error={errors.email}   placeholder="you@example.com" type="email" />
              </div>
              <div className="two-col">
                <Field label="Phone Number *"  name="phone"   value={form.phone}   onChange={handleChange} error={errors.phone}   placeholder="+91 98765 43210" type="tel" />
                <Field label="Subject"         name="subject" value={form.subject} onChange={handleChange} placeholder="Project / Collab / Other" />
              </div>
              <Field label="Message *" name="message" value={form.message} onChange={handleChange}
                error={errors.message} placeholder="Tell us about your project, timeline, and goals…"
                multiline rows={5} />

              {/* honeypot — stops spam bots */}
              <input type="checkbox" name="botcheck" style={{ display: "none" }} />

              <motion.button type="submit" disabled={status === "loading"}
                whileHover={status !== "loading" ? { scale: 1.02, boxShadow: "0 0 40px rgba(124,58,237,.5)" } : {}}
                whileTap={status !== "loading" ? { scale: 0.97 } : {}}
                style={{
                  padding: "15px 32px", borderRadius: 12,
                  cursor: status === "loading" ? "not-allowed" : "pointer",
                  background: status === "loading"
                    ? "rgba(124,58,237,.4)" : "linear-gradient(135deg,#7c3aed,#a855f7)",
                  border: "none", color: "#fff",
                  fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: 15,
                  letterSpacing: "0.02em",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                  boxShadow: "0 0 24px rgba(124,58,237,.3)", transition: "all .25s ease",
                }}>
                {status === "loading" ? (
                  <>
                    <motion.span animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      style={{ display: "block", width: 16, height: 16,
                        border: "2px solid rgba(255,255,255,.3)", borderTopColor: "#fff", borderRadius: "50%" }} />
                    Sending…
                  </>
                ) : "Send Message →"}
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Setup notice */}
        {WEB3FORMS_KEY === "YOUR_ACCESS_KEY_HERE" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ marginTop: 20, padding: "14px 20px", borderRadius: 12,
              background: "rgba(245,158,11,.07)", border: "1px solid rgba(245,158,11,.25)",
              display: "flex", gap: 12, alignItems: "flex-start" }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>⚡</span>
            <div>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 700, color: "rgba(251,191,36,.95)", marginBottom: 4 }}>
                One step to activate Gmail delivery
              </p>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "rgba(251,191,36,.65)", lineHeight: 1.6, margin: 0 }}>
                Go to <strong>web3forms.com</strong> → enter <strong>Parasnov3@gmail.com</strong> → click "Create Access Key" → check your inbox → copy the key → paste it into{" "}
                <code style={{ background: "rgba(245,158,11,.12)", padding: "1px 6px", borderRadius: 4 }}>
                  contact.js
                </code>{" "}at the top of the file as <strong>WEB3FORMS_KEY</strong>.
              </p>
            </div>
          </motion.div>
        )}

      </div>

      <AnimatePresence>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>

      <style>{`
        .contact-grid { display: grid; grid-template-columns: 1fr 1.5fr; gap: 56px; align-items: start; }
        .two-col      { display: grid; grid-template-columns: 1fr 1fr;   gap: 16px; }
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          div[style*="repeat(3,1fr)"] { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .two-col { grid-template-columns: 1fr !important; }
          div[style*="padding: 52px 56px"] { padding: 28px 20px !important; }
        }
        textarea, input[type=text], input[type=email], input[type=tel] {
          color: #f1f0f5 !important;
        }
        textarea::placeholder, input::placeholder { color: rgba(168,165,184,.4) !important; }
      `}</style>
    </>
  );
}
