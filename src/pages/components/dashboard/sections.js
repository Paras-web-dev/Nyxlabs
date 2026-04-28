import React, { useState, useRef, useEffect, memo } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useNavigate } from "react-router-dom";

/* ════════════════════ GLOBAL STYLES ════════════════════ */
const GLOBAL_STYLES = `
  @keyframes marquee      { from{transform:translateX(0)} to{transform:translateX(-50%)} }
  @keyframes avatarPulse  { 0%,100%{box-shadow:0 0 0 0 rgba(168,85,247,.5)} 70%{box-shadow:0 0 0 10px rgba(168,85,247,0)} }
  @keyframes ctaOrb1      { 0%,100%{transform:scale(1);opacity:.4} 50%{transform:scale(1.3);opacity:.7} }
  @keyframes ctaOrb2      { 0%,100%{transform:scale(1);opacity:.3} 50%{transform:scale(1.4);opacity:.6} }
  @keyframes ctaSpin      { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes ctaDotPulse  { 0%,100%{transform:scale(1)} 50%{transform:scale(1.2)} }
  @keyframes numberCount  { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
`;

/* ════════════════════════════════════════
   TECH STACK MARQUEE
════════════════════════════════════════ */
const TECHS_BASE = [
  "React","Framer Motion","Node.js","MongoDB","Next.js",
  "Tailwind","TypeScript","Figma","Redux","Express",
];
const TECHS = [...TECHS_BASE, ...TECHS_BASE];

export const TechMarquee = memo(function TechMarquee() {
  return (
    <div style={{ padding:"80px 0", overflow:"hidden", position:"relative" }}>
      <style>{GLOBAL_STYLES}</style>
      <div style={{ position:"absolute",left:0,top:0,bottom:0,width:140,
        background:"linear-gradient(to right,#050508,transparent)",zIndex:2,pointerEvents:"none" }}/>
      <div style={{ position:"absolute",right:0,top:0,bottom:0,width:140,
        background:"linear-gradient(to left,#050508,transparent)",zIndex:2,pointerEvents:"none" }}/>
      <div style={{ display:"flex",gap:20,width:"max-content",
        animation:"marquee 30s linear infinite", willChange:"transform" }}>
        {TECHS.map((t,i) => (
          <div key={i}
            onMouseEnter={e=>{e.currentTarget.style.color="#c084fc";e.currentTarget.style.boxShadow="0 0 20px rgba(124,58,237,0.35)";e.currentTarget.style.borderColor="rgba(124,58,237,0.4)";}}
            onMouseLeave={e=>{e.currentTarget.style.color="rgba(241,240,245,0.5)";e.currentTarget.style.boxShadow="none";e.currentTarget.style.borderColor="rgba(124,58,237,0.15)";}}
            style={{ padding:"10px 24px",borderRadius:100,whiteSpace:"nowrap",cursor:"default",
              background:"rgba(255,255,255,0.03)",border:"1px solid rgba(124,58,237,0.15)",
              fontFamily:"'DM Sans',sans-serif",fontSize:14,fontWeight:500,
              color:"rgba(241,240,245,0.5)",transition:"all 0.25s ease" }}>{t}</div>
        ))}
      </div>
    </div>
  );
});

/* ════════════════════════════════════════
   TESTIMONIALS — SHAKE-FREE
   Fix: pre-render all cards stacked, show/hide with opacity only.
   No position:absolute on varying-height content.
   No AnimatePresence exit/enter height change.
════════════════════════════════════════ */
const TESTIMONIALS = [
  { name:"Arjun Mehta",  role:"Founder, DarkStack",     avatar:"A", color:"#7c3aed",
    quote:"NyxLabs delivered something beyond a website — they handed us a digital experience. The animations feel alive and our conversion rate jumped 40%." },
  { name:"Priya Sharma", role:"CEO, VoidTech",           avatar:"P", color:"#a855f7",
    quote:"Worked with many dev studios. None come close. The attention to dark aesthetics, the animations, the performance — it's another level entirely." },
  { name:"Raza Khan",    role:"Product Lead, Neon Works", avatar:"R", color:"#e879f9",
    quote:"Our landing page went from boring to breathtaking. The NyxLabs team understood exactly what we needed before we even explained it." },
];

/* Single card — fully static, no animation inside */
const TCard = memo(function TCard({ t, active }) {
  return (
    <div style={{
      /* Opacity-only switch — NO transform, NO position change, NO height change */
      opacity: active ? 1 : 0,
      pointerEvents: active ? "auto" : "none",
      transition: "opacity 0.45s ease",
      /* Stack all cards in the same grid cell */
      gridArea: "1 / 1",
      padding:"48px 52px", borderRadius:24,
      background:"rgba(255,255,255,0.025)",
      border:`1px solid ${t.color}30`,
      boxShadow: active ? `0 0 60px ${t.color}12` : "none",
      position:"relative", overflow:"hidden",
    }}>
      {/* Decorative quote mark */}
      <div style={{ position:"absolute",top:-8,left:24,fontSize:140,lineHeight:1,
        color:`${t.color}09`, fontFamily:"'Syne',sans-serif", fontWeight:800,
        userSelect:"none", pointerEvents:"none", zIndex:0 }}>"</div>

      {/* Glow top strip */}
      <div style={{ position:"absolute",top:0,left:0,right:0,height:2,
        background:`linear-gradient(90deg,transparent,${t.color}80,transparent)`,
        opacity: active ? 1 : 0, transition:"opacity 0.45s ease" }}/>

      <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:19, fontWeight:300,
        color:"rgba(241,240,245,0.82)", lineHeight:1.85, fontStyle:"italic",
        marginBottom:36, position:"relative", zIndex:1 }}>
        "{t.quote}"
      </p>

      <div style={{ display:"flex", alignItems:"center", gap:16, position:"relative", zIndex:1 }}>
        <div style={{ width:52, height:52, borderRadius:"50%", flexShrink:0,
          background:`linear-gradient(135deg,${t.color},#e879f9)`,
          display:"flex", alignItems:"center", justifyContent:"center",
          fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:20, color:"#fff",
          animation: active ? "avatarPulse 2.2s ease-out infinite" : "none",
          willChange:"box-shadow" }}>{t.avatar}</div>
        <div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:16,
            color:"#f1f0f5", marginBottom:3 }}>{t.name}</div>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontSize:13,
            color:"rgba(241,240,245,0.45)" }}>{t.role}</div>
        </div>
        {/* Stars */}
        <div style={{ marginLeft:"auto", display:"flex", gap:3 }}>
          {[...Array(5)].map((_,i)=>(
            <span key={i} style={{ fontSize:14, color:"#a855f7",
              textShadow:"0 0 8px rgba(168,85,247,0.8)" }}>★</span>
          ))}
        </div>
      </div>
    </div>
  );
});

export function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <div style={{ padding:"80px 60px", maxWidth:1200, margin:"0 auto" }}>

      <motion.div initial={{ opacity:0,y:24 }} whileInView={{ opacity:1,y:0 }}
        viewport={{ once:true }} transition={{ duration:0.7 }}
        style={{ textAlign:"center", marginBottom:56 }}>
        <div style={{ display:"inline-flex",alignItems:"center",gap:8,padding:"6px 16px",
          borderRadius:100,background:"rgba(124,58,237,0.1)",border:"1px solid rgba(124,58,237,0.25)",
          marginBottom:20 }}>
          <span style={{ fontSize:11,fontFamily:"'DM Sans',sans-serif",fontWeight:500,
            color:"#c084fc",letterSpacing:"0.1em",textTransform:"uppercase" }}>Testimonials</span>
        </div>
        <h2 style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,
          fontSize:"clamp(32px,5vw,52px)",lineHeight:1.1,color:"#f1f0f5" }}>
          Voices from the{" "}
          <span style={{ background:"linear-gradient(135deg,#a855f7,#e879f9)",
            WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>
            Void
          </span>
        </h2>
      </motion.div>

      {/*
        KEY FIX: CSS Grid with gridArea="1/1" stacks all cards in the same cell.
        No height changes. No layout shifts. Pure opacity crossfade.
      */}
      <div style={{ display:"grid", marginBottom:32 }}>
        {TESTIMONIALS.map((t,i) => (
          <TCard key={t.name} t={t} active={i===active} />
        ))}
      </div>

      {/* Nav dots */}
      <div style={{ display:"flex", justifyContent:"center", gap:10 }}>
        {TESTIMONIALS.map((_,i) => (
          <button key={i} onClick={() => setActive(i)} style={{
            width: active===i ? 28 : 8, height:8, borderRadius:100,
            border:"none", cursor:"pointer",
            background: active===i ? "#a855f7" : "rgba(255,255,255,0.15)",
            boxShadow: active===i ? "0 0 14px rgba(168,85,247,0.7)" : "none",
            transition:"width 0.3s ease,background 0.3s ease,box-shadow 0.3s ease",
          }}/>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   GLOW CTA
════════════════════════════════════════ */
export function GlowCTA() {
  const navigate = useNavigate();
  return (
    <div style={{ padding:"80px 60px", maxWidth:1200, margin:"0 auto" }}>
      <motion.div initial={{ opacity:0,y:30 }} whileInView={{ opacity:1,y:0 }}
        viewport={{ once:true }} transition={{ duration:0.8 }}
        whileHover={{ boxShadow:"0 0 100px rgba(124,58,237,0.28)" }}
        style={{ padding:"80px 60px",borderRadius:32,textAlign:"center",
          background:"linear-gradient(135deg,rgba(124,58,237,0.12),rgba(232,121,249,0.06),rgba(244,63,94,0.06))",
          border:"1px solid rgba(124,58,237,0.22)",position:"relative",overflow:"hidden",
          transition:"box-shadow 0.4s ease" }}>
        <div style={{ position:"absolute",top:"20%",left:"10%",width:200,height:200,borderRadius:"50%",
          background:"radial-gradient(circle,rgba(124,58,237,0.2),transparent)",filter:"blur(40px)",
          pointerEvents:"none",animation:"ctaOrb1 6s ease-in-out infinite",willChange:"transform,opacity" }}/>
        <div style={{ position:"absolute",bottom:"10%",right:"10%",width:200,height:200,borderRadius:"50%",
          background:"radial-gradient(circle,rgba(232,121,249,0.2),transparent)",filter:"blur(40px)",
          pointerEvents:"none",animation:"ctaOrb2 8s 2s ease-in-out infinite",willChange:"transform,opacity" }}/>
        <div style={{ position:"relative",zIndex:1 }}>
          <div style={{ width:60,height:60,borderRadius:"50%",border:"1px solid rgba(124,58,237,0.4)",
            margin:"0 auto 32px",display:"flex",alignItems:"center",justifyContent:"center",
            animation:"ctaSpin 20s linear infinite",willChange:"transform" }}>
            <div style={{ width:8,height:8,borderRadius:"50%",background:"#a855f7",
              boxShadow:"0 0 16px #a855f7",animation:"ctaDotPulse 2s ease-in-out infinite",willChange:"transform" }}/>
          </div>
          <h2 style={{ fontFamily:"'Syne',sans-serif",fontWeight:800,
            fontSize:"clamp(32px,5vw,60px)",lineHeight:1.1,color:"#f1f0f5",marginBottom:20 }}>
            Let's Build Something<br/>
            <span style={{ background:"linear-gradient(135deg,#a855f7,#e879f9,#f43f5e)",
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>
              Unforgettable
            </span>
          </h2>
          <p style={{ fontFamily:"'DM Sans',sans-serif",fontSize:18,fontWeight:300,
            color:"rgba(241,240,245,0.5)",maxWidth:480,margin:"0 auto 40px",lineHeight:1.75 }}>
            Your next project deserves more than a template.
            Let's engineer something that lives in the dark and shines.
          </p>
          <div style={{ display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap" }}>
            <motion.button whileHover={{ scale:1.05,boxShadow:"0 0 60px rgba(124,58,237,0.7)" }}
              whileTap={{ scale:0.97 }} onClick={() => navigate("/home/contact")}
              style={{ padding:"16px 44px",borderRadius:14,cursor:"pointer",
                background:"linear-gradient(135deg,#7c3aed,#a855f7)",border:"none",color:"#fff",
                fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:16,
                boxShadow:"0 0 40px rgba(124,58,237,0.5)" }}>
              Start a Project →
            </motion.button>
            <motion.button
              whileHover={{ scale:1.05,borderColor:"rgba(168,85,247,0.6)",color:"#c084fc",
                boxShadow:"0 0 30px rgba(124,58,237,0.2)" }}
              whileTap={{ scale:0.97 }} onClick={() => navigate("/home/service")}
              style={{ padding:"16px 44px",borderRadius:14,cursor:"pointer",background:"transparent",
                border:"1px solid rgba(124,58,237,0.35)",color:"rgba(241,240,245,0.7)",
                fontFamily:"'DM Sans',sans-serif",fontWeight:500,fontSize:16,transition:"all 0.3s ease" }}>
              View Services
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
