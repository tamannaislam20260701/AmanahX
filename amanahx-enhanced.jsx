import { useState, useRef, useEffect } from "react";

const S = {
  bg: "#ffffff",
  fg: "#030213",
  primary: "#030213",
  primaryFg: "#ffffff",
  muted: "#ececf0",
  mutedFg: "#717182",
  border: "rgba(0,0,0,0.1)",
  card: "#ffffff",
  accent: "#e9ebef",
  destructive: "#d4183d",
};

const Icon = ({ d, size = 16, stroke = "currentColor", fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{ display:"inline-block", verticalAlign:"middle", flexShrink:0 }}>
    {Array.isArray(d) ? d.map((p,i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);
const IconSparkles = ({size=16}) => <Icon size={size} d={["M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z","M20 3v4","M22 5h-4","M4 17v2","M5 18H3"]} />;
const IconChevronRight = ({size=16}) => <Icon size={size} d="m9 18 6-6-6-6" />;
const IconMenu = ({size=20}) => <Icon size={size} d={["M4 6h16","M4 12h16","M4 18h16"]} />;
const IconX = ({size=20}) => <Icon size={size} d={["M18 6 6 18","m6 6 12 12"]} />;
const IconAlertCircle = ({size=18}) => <Icon size={size} d={["M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z","M12 9v4","M12 17h.01"]} />;
const IconCheck = ({size=16}) => <Icon size={size} d="M20 6 9 17l-5-5" />;
const IconTrendingUp = ({size=16}) => <Icon size={size} d="M22 7 13.5 15.5 8.5 10.5 2 17M22 7h-5M22 7v5" />;
const IconBrain = ({size=18}) => <Icon size={size} d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />;
const IconTarget = ({size=18}) => <Icon size={size} d={["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z","M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12z","M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"]} />;
const IconShield = ({size=18}) => <Icon size={size} d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />;
const IconDollarSign = ({size=18}) => <Icon size={size} d={["M12 2v20","M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"]} />;
const IconPackage = ({size=18}) => <Icon size={size} d={["m7.5 4.27 9 5.15","M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z","M3.29 7 12 12l8.71-5","M12 22V12"]} />;
const IconMail = ({size=16}) => <Icon size={size} d={["M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z","M22 6l-10 7L2 6"]} />;
const IconCode = ({size=18}) => <Icon size={size} d={["M16 18 22 12 16 6","M8 6 2 12 8 18"]} />;
const IconUsers = ({size=18}) => <Icon size={size} d={["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2","M9 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0","M22 21v-2a4 4 0 0 0-3-3.87","M16 3.13a4 4 0 0 1 0 7.75"]} />;
const IconBuilding2 = ({size=22}) => <Icon size={size} d={["M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z","M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2","M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2","M10 6h4","M10 10h4","M10 14h4","M10 18h4"]} />;
const IconFish = ({size=22}) => <Icon size={size} d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6z M18 12v.5M16 17.93a9.77 9.77 0 0 1 0-11.86M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 3.3-.07 9.27 2.27 11 1.18.84 2.73.99 4 .67" />;
const IconZap = ({size=18}) => <Icon size={size} d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />;
const IconMic = ({size=22}) => <Icon size={size} d={["M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z","M19 10v2a7 7 0 0 1-14 0v-2","M12 19v3"]} />;
const IconNetwork = ({size=22}) => <Icon size={size} d={["M9 2H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 2v20M9 22H5a2 2 0 0 1-2-2v-4m6 6h10a2 2 0 0 0 2-2v-4M22 2v20"]} />;
const IconLock = ({size=22}) => <Icon size={size} d={["M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 3 3L22 7l-3-3m-3.5 3.5L19 4"]} />;
const IconLayers = ({size=22}) => <Icon size={size} d={["M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z","M2 12l8.58 3.91a2 2 0 0 0 1.66 0L20.8 12","M2 17l8.58 3.91a2 2 0 0 0 1.66 0L20.8 17"]} />;
const IconCircle = ({size=18}) => <Icon size={size} d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" />;
const IconGitMerge = ({size=18}) => <Icon size={size} d={["M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z","M6 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z","M6 9a9 9 0 0 0 9 9"]} />;
const IconFileText = ({size=18}) => <Icon size={size} d={["M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z","M14 2v4a2 2 0 0 0 2 2h4","M10 9H8","M16 13H8","M16 17H8"]} />;
const IconWallet = ({size=18}) => <Icon size={size} d={["M21 12V7H5a2 2 0 0 1 0-4h14v4","M3 5v14a2 2 0 0 0 2 2h16v-5","M18 12a2 2 0 1 0 4 0 2 2 0 0 0-4 0"]} />;
const IconMegaphone = ({size=18}) => <Icon size={size} d={["M3 11l19-9-9 19-2-8-8-2z"]} />;
const IconTruck = ({size=18}) => <Icon size={size} d={["M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2","M15 18H9","M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14","M17 18a2 2 0 1 0-4 0 2 2 0 0 0 4 0z","M5 18a2 2 0 1 0-4 0 2 2 0 0 0 4 0z"]} />;
const IconShoppingCart = ({size=18}) => <Icon size={size} d={["M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z","M3 6h18","M16 10a4 4 0 0 1-8 0"]} />;
const IconRadio = ({size=18}) => <Icon size={size} d={["M4.9 19.1C1 15.2 1 8.8 4.9 4.9","M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5","M13 12h.01","M15.7 9.3c2.3 2.3 2.3 6.1 0 8.5","M19.1 4.9C23 8.8 23 15.1 19.1 19"]} />;
const IconLandmark = ({size=18}) => <Icon size={size} d={["M3 22h18","M6 18V7","M10 18V7","M14 18V7","M18 18V7","M12 2 3 7h18z"]} />;
const IconWrench = ({size=22}) => <Icon size={size} d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />;
const IconFactory = ({size=22}) => <Icon size={size} d={["M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z","M17 18h1","M12 18h1","M7 18h1"]} />;
const IconArrowLeft = ({size=18}) => <Icon size={size} d={["M19 12H5","M12 5l-7 7 7 7"]} />;
const IconCheckCircle2 = ({size=18}) => <Icon size={size} d={["M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z","M9 12l2 2 4-4"]} />;
const IconMicOff = ({size=22}) => <Icon size={size} d={["M2 2l20 20","M18.89 13.23A7.12 7.12 0 0 0 19 12v-2","M5 10v2a7 7 0 0 0 12 5","M15 9.34V5a3 3 0 0 0-5.68-1.33","M9 9v3a3 3 0 0 0 5.12 2.12","M12 19v3"]} />;
const IconSend = ({size=16}) => <Icon size={size} d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />;
const IconVolume2 = ({size=16}) => <Icon size={size} d={["M11 5 6 9H2v6h4l5 4V5z","M19.07 4.93a10 10 0 0 1 0 14.14","M15.54 8.46a5 5 0 0 1 0 7.07"]} />;
const IconRefreshCw = ({size=16}) => <Icon size={size} d={["M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8","M21 3v5h-5","M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16","M8 16H3v5"]} />;
const IconArrowDown = ({size=14}) => <Icon size={size} d={["M12 5v14","M19 12l-7 7-7-7"]} />;

const Pill = ({ children, style }) => (
  <div style={{ display:"inline-flex", alignItems:"center", gap:6, padding:"4px 12px", borderRadius:999, background:"rgba(3,2,19,0.06)", color:S.fg, fontSize:13, border:`1px solid ${S.border}`, ...style }}>
    {children}
  </div>
);

const Card = ({ children, style, hover }) => {
  const [hov, setHov] = useState(false);
  return (
    <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background:S.card, border:`1px solid ${hov && hover ? "rgba(3,2,19,0.4)" : S.border}`, borderRadius:10, padding:24, transition:"border-color 0.15s, box-shadow 0.15s", boxShadow:hov && hover ? "0 4px 16px rgba(0,0,0,0.08)" : "none", ...style }}>
      {children}
    </div>
  );
};

const Btn = ({ children, primary, onClick, style, disabled }) => (
  <button onClick={onClick} disabled={disabled}
    style={{ display:"inline-flex", alignItems:"center", gap:6, padding:"11px 22px", background:primary ? S.primary : "transparent", color:primary ? S.primaryFg : S.fg, border:primary ? "none" : `1px solid ${S.border}`, borderRadius:8, cursor:disabled ? "not-allowed" : "pointer", fontSize:14, fontWeight:500, fontFamily:"inherit", transition:"opacity 0.15s", opacity:disabled ? 0.5 : 1, ...style }}
    onMouseOver={e => { if(!disabled) e.currentTarget.style.opacity="0.85"; }}
    onMouseOut={e => { e.currentTarget.style.opacity="1"; }}>
    {children}
  </button>
);

const Section = ({ id, children, bg = S.bg, style }) => (
  <section id={id} style={{ padding:"80px 24px", background:bg, ...style }}>
    <div style={{ maxWidth:1120, margin:"0 auto" }}>{children}</div>
  </section>
);

const SectionHead = ({ eyebrow, title, subtitle }) => (
  <div style={{ textAlign:"center", marginBottom:56 }}>
    {eyebrow && <div style={{ fontSize:13, color:S.mutedFg, marginBottom:8 }}>{eyebrow}</div>}
    <h2 style={{ fontSize:36, fontWeight:500, margin:"0 0 12px", color:S.fg }}>{title}</h2>
    {subtitle && <p style={{ fontSize:18, color:S.mutedFg, maxWidth:600, margin:"0 auto", lineHeight:1.6 }}>{subtitle}</p>}
  </div>
);

const Dot = ({ children, style }) => (
  <div style={{ display:"flex", alignItems:"flex-start", gap:8, fontSize:13, color:S.mutedFg, ...style }}>
    <div style={{ width:5, height:5, borderRadius:"50%", background:S.primary, flexShrink:0, marginTop:6 }} />
    <span>{children}</span>
  </div>
);

// ── NAV ────────────────────────────────────────────────────────────────────
function Navigation({ activePage, setActivePage }) {
  const [open, setOpen] = useState(false);
  const navItems = [
    { label:"Overview", id:"overview" }, { label:"Problem", id:"problem" },
    { label:"Solution", id:"solution" }, { label:"Features", id:"features" },
    { label:"Workflow", id:"workflow" }, { label:"Market", id:"market" }, { label:"Team", id:"team" },
  ];
  const scroll = (id) => {
    setActivePage("home"); setOpen(false);
    setTimeout(() => { const el = document.getElementById(id); if(el) el.scrollIntoView({behavior:"smooth"}); }, 50);
  };
  return (
    <nav style={{ position:"sticky", top:0, zIndex:100, background:"rgba(255,255,255,0.92)", backdropFilter:"blur(12px)", borderBottom:`1px solid ${S.border}` }}>
      <div style={{ maxWidth:1120, margin:"0 auto", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:64 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }} onClick={() => { setActivePage("home"); setOpen(false); }}>
          <div style={{ width:32, height:32, borderRadius:8, background:"linear-gradient(135deg,#030213,#444)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff" }}>
            <IconSparkles size={16} />
          </div>
          <span style={{ fontSize:18, fontWeight:600, color:S.fg }}>AmanahX</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:24 }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => scroll(item.id)}
              style={{ background:"none", border:"none", cursor:"pointer", fontSize:14, color:S.mutedFg, fontFamily:"inherit", fontWeight:400, padding:0 }}>
              {item.label}
            </button>
          ))}
          <button onClick={() => setActivePage("demo")} style={{ padding:"8px 16px", background:"transparent", color:S.fg, border:`1px solid ${S.border}`, borderRadius:8, cursor:"pointer", fontSize:13, fontWeight:500, fontFamily:"inherit" }}>
            Live Demo
          </button>
          <button onClick={() => setActivePage("waitlist")}
            style={{ padding:"8px 16px", background:S.primary, color:S.primaryFg, border:"none", borderRadius:8, cursor:"pointer", fontSize:14, fontWeight:500, fontFamily:"inherit" }}>
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}

// ── HERO ──────────────────────────────────────────────────────────────────
function Hero({ setActivePage }) {
  return (
    <Section style={{ paddingTop:100, paddingBottom:80 }}>
      <div style={{ textAlign:"center", maxWidth:840, margin:"0 auto" }}>
        <Pill style={{ marginBottom:24 }}><IconSparkles size={14} /> Voice-First AI Business Operating System</Pill>
        <h1 style={{ fontSize:"clamp(40px,6vw,68px)", fontWeight:500, lineHeight:1.1, margin:"0 0 20px", background:"linear-gradient(135deg,#030213 60%,rgba(3,2,19,0.55))", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", letterSpacing:-1 }}>
          Your AI Workforce<br />for Business Growth
        </h1>
        <p style={{ fontSize:18, color:S.mutedFg, lineHeight:1.7, maxWidth:680, margin:"0 auto 32px" }}>
          AmanahX replaces operational complexity with a unified AI-powered system. Business owners interact naturally through Bangla voice while specialized AI handles customer acquisition, operations, payments, and growth.
        </p>
        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
          <Btn primary onClick={() => setActivePage("waitlist")}>Join Waitlist <IconChevronRight size={14} /></Btn>
          <Btn onClick={() => setActivePage("demo")}>Watch Demo</Btn>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20, marginTop:64, maxWidth:720, margin:"64px auto 0" }}>
          {[{ val:"11.8M", label:"Total Addressable Market" }, { val:"8 Phases", label:"Core AI Features" }, { val:"38 Modules", label:"Specialized AI Systems" }].map(s => (
            <Card key={s.val} style={{ padding:"24px 16px", background:"rgba(255,255,255,0.6)", backdropFilter:"blur(8px)" }}>
              <div style={{ fontSize:30, fontWeight:600, color:S.fg, marginBottom:4 }}>{s.val}</div>
              <div style={{ fontSize:13, color:S.mutedFg }}>{s.label}</div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ── FOUNDER LETTER ─────────────────────────────────────────────────────────
function FounderLetter() {
  return (
    <Section bg="linear-gradient(to bottom,#e9ebef44,#fff)" id="overview">
      <div style={{ maxWidth:720, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <Pill style={{ marginBottom:16 }}><IconFileText size={14} /> Founder's Letter</Pill>
          <h2 style={{ fontSize:32, fontWeight:500, margin:0, color:S.fg }}>Why We Built AmanahX</h2>
        </div>
        <Card style={{ display:"flex", flexDirection:"column", gap:20, fontSize:15, color:S.mutedFg, lineHeight:1.8 }}>
          <p style={{ margin:0 }}>Bangladesh has over 7.8 million small and medium businesses. They generate the majority of employment and contribute significantly to economic output. Yet most of these businesses operate without any digital tools.</p>
          <p style={{ margin:0 }}>As a result, they spend their time managing operations instead of building businesses.</p>
          <p style={{ margin:0, color:S.fg, fontWeight:500 }}>We believe software should adapt to entrepreneurs rather than forcing entrepreneurs to adapt to software.</p>
          <p style={{ margin:0 }}>AmanahX was created to remove operational complexity by allowing business owners to communicate naturally while AI handles repetitive administrative work, customer acquisition, transaction management, and growth support.</p>
          <div style={{ padding:24, borderRadius:10, border:`1px solid rgba(3,2,19,0.25)`, background:"rgba(3,2,19,0.03)", textAlign:"center" }}>
            <p style={{ margin:0, fontWeight:500, color:S.fg }}>Our mission is simple: Give every business owner access to an AI-powered workforce.</p>
          </div>
          <div style={{ paddingTop:24, borderTop:`1px solid ${S.border}`, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12 }}>
            <div>
              <div style={{ fontWeight:500, color:S.fg }}>Tamanna Islam</div>
              <div style={{ fontSize:13, color:S.mutedFg }}>Founder & CEO, AmanahX</div>
            </div>
            <a href="mailto:tamannaislam20260701@gmail.com" style={{ fontSize:13, color:S.fg }}>tamannaislam20260701@gmail.com</a>
          </div>
        </Card>
      </div>
    </Section>
  );
}

// ── PROBLEM ───────────────────────────────────────────────────────────────
function Problem() {
  const problems = [
    { title:"Customer Acquisition", desc:"Businesses depend on brokers, personal networks, or social media groups to find customers. This process is inconsistent, time-consuming, and difficult to scale." },
    { title:"Operational Complexity", desc:"Business management requires manual bookkeeping, phone-based coordination, physical documentation, and repetitive administrative work." },
    { title:"Payment Risk", desc:"Late payments, fraudulent buyers, lack of escrow protection, and limited transaction transparency create constant financial stress." },
    { title:"Information Asymmetry", desc:"Business owners rarely have access to real-time market pricing, competitor activity, demand forecasts, or industry insights." },
    { title:"Digital Adoption Barriers", desc:"Most software requires technical knowledge, English proficiency, training, and computer literacy that traditional businesses struggle with." },
  ];
  return (
    <Section id="problem">
      <SectionHead eyebrow="The Challenge" title="Five Major Challenges" subtitle="Business owners face enterprise-level challenges without enterprise-level tools" />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:20 }}>
        {problems.map((p,i) => (
          <Card key={i} hover>
            <div style={{ display:"flex", gap:16, alignItems:"flex-start" }}>
              <div style={{ padding:8, borderRadius:8, background:"rgba(212,24,61,0.08)", color:S.destructive, flexShrink:0 }}>
                <IconAlertCircle size={18} />
              </div>
              <div>
                <h3 style={{ fontSize:16, fontWeight:500, margin:"0 0 8px", color:S.fg }}>{p.title}</h3>
                <p style={{ fontSize:13, color:S.mutedFg, lineHeight:1.6, margin:0 }}>{p.desc}</p>
              </div>
            </div>
          </Card>
        ))}
        <div style={{ padding:24, borderRadius:10, border:`1px dashed ${S.border}`, background:S.accent, display:"flex", alignItems:"center", justifyContent:"center", textAlign:"center" }}>
          <div style={{ fontSize:13, color:S.mutedFg }}>These challenges compound,<br />limiting sustainable growth</div>
        </div>
      </div>
    </Section>
  );
}

// ── WHY NOW ───────────────────────────────────────────────────────────────
function WhyNow() {
  const reasons = [
    { title:"Artificial Intelligence", desc:"Recent advances in language models, speech recognition, and autonomous agents allow business processes to be automated at a level previously impossible." },
    { title:"Mobile Connectivity", desc:"Smartphone adoption has reached the point where even traditional businesses can access advanced digital services." },
    { title:"Digital Payments", desc:"Mobile financial services provide reliable digital transaction infrastructure with widespread adoption." },
    { title:"Data Availability", desc:"Government portals, business registries, procurement systems, and digital trade networks provide increasingly accessible market data." },
    { title:"Market Readiness", desc:"Post-pandemic digital adoption has created unprecedented openness to automated business tools and AI-powered systems." },
  ];
  return (
    <Section bg="linear-gradient(to bottom,#fff,#e9ebef44)">
      <div style={{ maxWidth:720, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <Pill style={{ marginBottom:16 }}><IconTrendingUp size={14} /> Perfect Timing</Pill>
          <h2 style={{ fontSize:34, fontWeight:500, margin:"0 0 12px", color:S.fg }}>Why Now</h2>
          <p style={{ fontSize:17, color:S.mutedFg }}>The convergence of technology, market conditions, and infrastructure</p>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {reasons.map((r,i) => (
            <Card key={i} hover style={{ padding:24 }}>
              <div style={{ display:"flex", gap:16 }}>
                <div style={{ width:36, height:36, borderRadius:"50%", background:"rgba(3,2,19,0.07)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:600, color:S.fg, flexShrink:0 }}>{i+1}</div>
                <div>
                  <h3 style={{ fontSize:16, fontWeight:500, margin:"0 0 6px", color:S.fg }}>{r.title}</h3>
                  <p style={{ fontSize:13, color:S.mutedFg, lineHeight:1.6, margin:0 }}>{r.desc}</p>
                </div>
                <div style={{ marginLeft:"auto", flexShrink:0 }}>
                  <div style={{ width:24, height:24, borderRadius:"50%", background:"rgba(3,2,19,0.07)", display:"flex", alignItems:"center", justifyContent:"center", color:S.fg }}><IconCheck size={14} /></div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ── SOLUTION ──────────────────────────────────────────────────────────────
function Solution() {
  const isNot = ["A Facebook trade group","A traditional marketplace","A CRM system","An ERP system","A logistics company","A payment processor"];
  const combines = ["Sales automation","Marketing intelligence","Verification systems","Payment coordination","Logistics management","Business analytics","Demand forecasting","Growth planning"];
  return (
    <Section id="solution">
      <SectionHead eyebrow="The Solution" title="AI Business Operating System" subtitle="An intelligent coordination layer connecting all business functions" />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24, marginBottom:24 }}>
        <div style={{ padding:32, borderRadius:10, border:`1px solid rgba(3,2,19,0.25)`, background:"linear-gradient(135deg,rgba(3,2,19,0.04),transparent)" }}>
          <Pill style={{ marginBottom:24 }}><IconSparkles size={14} /> What AmanahX Is</Pill>
          <h3 style={{ fontSize:22, fontWeight:500, margin:"0 0 12px", color:S.fg }}>Complete Business Automation</h3>
          <p style={{ fontSize:14, color:S.mutedFg, lineHeight:1.6, marginBottom:20 }}>AmanahX is an AI Business Operating System that combines every essential business function into a single integrated platform.</p>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {combines.map((c,i) => <Dot key={i}><span style={{ color:S.fg }}>{c}</span></Dot>)}
          </div>
        </div>
        <Card>
          <div style={{ display:"inline-flex", alignItems:"center", gap:6, padding:"4px 12px", borderRadius:999, background:S.muted, color:S.fg, fontSize:13, marginBottom:24 }}>
            <IconX size={14} /> What AmanahX Is NOT
          </div>
          <h3 style={{ fontSize:22, fontWeight:500, margin:"0 0 12px", color:S.fg }}>Not Another Tool</h3>
          <p style={{ fontSize:14, color:S.mutedFg, lineHeight:1.6, marginBottom:20 }}>AmanahX is not just another software application or service provider. It's the coordination layer that connects everything.</p>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {isNot.map((n,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:8, fontSize:13, color:S.mutedFg }}>
                <IconX size={14} /> {n}
              </div>
            ))}
          </div>
          <div style={{ marginTop:20, paddingTop:20, borderTop:`1px solid ${S.border}` }}>
            <p style={{ margin:0, fontWeight:500, color:S.fg, fontSize:14 }}>It's an AI Operating Layer that makes your business intelligent.</p>
          </div>
        </Card>
      </div>
      <div style={{ maxWidth:680, margin:"0 auto", padding:32, borderRadius:10, border:`1px solid ${S.border}`, background:S.accent, textAlign:"center" }}>
        <h3 style={{ fontSize:22, fontWeight:500, margin:"0 0 12px", color:S.fg }}>Core Philosophy</h3>
        <p style={{ fontSize:17, color:S.mutedFg, margin:"0 0 8px" }}>Most business software expects owners to learn software.</p>
        <p style={{ fontSize:19, fontWeight:500, color:S.fg, margin:"0 0 12px" }}>AmanahX believes software should learn the business owner.</p>
        <p style={{ fontSize:14, color:S.mutedFg, margin:0 }}>Business owners should be able to speak naturally while AI handles operational complexity in the background.</p>
      </div>
    </Section>
  );
}

// ── FEATURES ──────────────────────────────────────────────────────────────
function Features() {
  const [activeTab, setActiveTab] = useState("phase1");
  const phases = [
    { id:"phase1", n:"1", title:"Market Intelligence", desc:"Business memory and market analysis", Icon:IconBrain, modules:[{name:"Onboarding Friction Reducer",desc:"Simple, frictionless business setup"},{name:"Business Memory AI",desc:"Continuous learning of business patterns"},{name:"Market Analysis AI",desc:"Real-time market intelligence gathering"},{name:"Pricing Optimization AI",desc:"Dynamic pricing recommendations"}] },
    { id:"phase2", n:"2", title:"Marketing & Acquisition", desc:"Automated customer discovery", Icon:IconMegaphone, modules:[{name:"Social Media Content AI",desc:"Automated marketing content generation"},{name:"Organic Marketing AI",desc:"Distribution optimization and timing"},{name:"Lead Generation AI",desc:"Continuous buyer identification"},{name:"Outreach Automation AI",desc:"Personalized proposal generation"}] },
    { id:"phase3", n:"3", title:"Matching & Deals", desc:"Intelligent buyer-seller matching", Icon:IconGitMerge, modules:[{name:"Deal Matching AI",desc:"High-probability match identification"},{name:"Reputation & Trust AI",desc:"Transaction history evaluation"},{name:"Negotiation Support AI",desc:"Real-time deal guidance"}] },
    { id:"phase4", n:"4", title:"Verification & Fulfillment", desc:"Security and delivery management", Icon:IconLock, modules:[{name:"Verification Engine",desc:"Multi-source identity verification"},{name:"Security Risk Engine",desc:"Fraud detection and prevention"},{name:"Contract Drafting AI",desc:"Automated legal documentation"},{name:"Escrow & Payment Engine",desc:"Secure payment coordination"},{name:"Delivery Management",desc:"Logistics tracking and fulfillment"}] },
    { id:"phase5", n:"5", title:"Growth & Forecasting", desc:"Business expansion intelligence", Icon:IconTrendingUp, modules:[{name:"CRM AI",desc:"Automated relationship management"},{name:"Predictive Demand AI",desc:"Forecasting and planning"},{name:"Corporate Buyer AI",desc:"Enterprise opportunity identification"},{name:"International Expansion AI",desc:"Global market access"},{name:"Business Growth AI",desc:"Strategic growth recommendations"}] },
    { id:"phase6", n:"6", title:"Governance", desc:"Platform integrity and controls", Icon:IconFileText, modules:[{name:"IP Protection Layer",desc:"Technology security"},{name:"Performance Tracking",desc:"Contribution metrics"},{name:"Equity Automation",desc:"Vesting calculations"},{name:"Intelligence Sync",desc:"Real-time data consolidation"}] },
    { id:"phase7", n:"7", title:"Core Intelligence", desc:"Central coordination framework", Icon:IconSparkles, modules:[{name:"Business Management Intelligence",desc:"Workflow orchestration"},{name:"Financial Intelligence",desc:"Budget and revenue optimization"},{name:"Customer Experience Intelligence",desc:"Personalization engine"},{name:"Marketing Intelligence",desc:"Campaign optimization"},{name:"Operations Intelligence",desc:"Resource allocation"},{name:"Communication Intelligence",desc:"Message generation"},{name:"Legal & Compliance Intelligence",desc:"Risk management"},{name:"Growth Intelligence",desc:"Scaling strategies"},{name:"Productivity Intelligence",desc:"Task automation"}] },
    { id:"phase8", n:"8", title:"Financial Infrastructure", desc:"Cash-to-digital bridging", Icon:IconWallet, modules:[{name:"Cash Ledger Sync",desc:"Offline transaction reconciliation"},{name:"Mobile Financial Services",desc:"Payment ecosystem integration"}] },
  ];
  const active = phases.find(p => p.id === activeTab);
  return (
    <Section id="features" bg="linear-gradient(to bottom,#e9ebef44,#fff)">
      <SectionHead eyebrow="The Platform" title="8 Core Phases, 38 AI Modules" subtitle="A complete AI-powered business operating system" />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(8,1fr)", gap:4, marginBottom:24, background:S.muted, borderRadius:10, padding:4 }}>
        {phases.map(p => (
          <button key={p.id} onClick={() => setActiveTab(p.id)}
            style={{ padding:"8px 4px", border:"none", borderRadius:8, cursor:"pointer", fontFamily:"inherit", fontSize:13, fontWeight:500, textAlign:"center", background:activeTab===p.id ? S.primary : "transparent", color:activeTab===p.id ? S.primaryFg : S.mutedFg, transition:"all 0.15s" }}>
            Phase {p.n}
          </button>
        ))}
      </div>
      {active && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 2fr", gap:24 }}>
          <div style={{ padding:24, borderRadius:10, border:`1px solid rgba(3,2,19,0.25)`, background:"linear-gradient(135deg,rgba(3,2,19,0.04),transparent)" }}>
            <Pill style={{ marginBottom:16 }}><active.Icon size={14} /> Phase {active.n}</Pill>
            <h3 style={{ fontSize:22, fontWeight:500, margin:"0 0 8px", color:S.fg }}>{active.title}</h3>
            <p style={{ fontSize:14, color:S.mutedFg, margin:"0 0 12px" }}>{active.desc}</p>
            <div style={{ fontSize:13, color:S.mutedFg }}>{active.modules.length} AI Modules</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
            {active.modules.map((m,i) => (
              <Card key={i} hover style={{ padding:16 }}>
                <div style={{ display:"flex", gap:12 }}>
                  <div style={{ width:24, height:24, borderRadius:"50%", background:"rgba(3,2,19,0.07)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:600, color:S.fg, flexShrink:0 }}>{i+1}</div>
                  <div>
                    <div style={{ fontWeight:500, fontSize:14, color:S.fg, marginBottom:4 }}>{m.name}</div>
                    <div style={{ fontSize:13, color:S.mutedFg }}>{m.desc}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
      <Card style={{ marginTop:40, textAlign:"center" }}>
        <h3 style={{ fontSize:20, fontWeight:500, margin:"0 0 24px", color:S.fg }}>How the Phases Work Together</h3>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }}>
          {[["1-2","Understand & Find"],["3-4","Match & Protect"],["5-6","Grow & Govern"],["7-8","Coordinate & Connect"]].map(([n,l]) => (
            <div key={n}>
              <div style={{ fontSize:28, fontWeight:600, color:S.fg, marginBottom:6 }}>{n}</div>
              <div style={{ fontSize:13, color:S.mutedFg }}>{l}</div>
            </div>
          ))}
        </div>
      </Card>
    </Section>
  );
}

// ── AI WORKFORCE ──────────────────────────────────────────────────────────
function AIWorkforce() {
  const workforce = [
    { role:"AI Sales Manager", Icon:IconTarget, responsibilities:["Lead discovery","Buyer identification","Opportunity matching","Outreach automation"] },
    { role:"AI Marketing Manager", Icon:IconSparkles, responsibilities:["Content generation","Campaign creation","Organic marketing","Market visibility"] },
    { role:"AI Operations Manager", Icon:IconPackage, responsibilities:["Logistics","Route optimization","Fulfillment tracking","Delivery coordination"] },
    { role:"AI Finance Manager", Icon:IconDollarSign, responsibilities:["Escrow management","Payments","Ledger management","Financial tracking"] },
    { role:"AI Risk Manager", Icon:IconShield, responsibilities:["Verification","Fraud detection","Compliance","Security monitoring"] },
    { role:"AI Growth Advisor", Icon:IconTrendingUp, responsibilities:["Forecasting","Market analysis","Expansion recommendations","Strategic planning"] },
  ];
  return (
    <Section>
      <div style={{ textAlign:"center", marginBottom:56 }}>
        <Pill style={{ marginBottom:16 }}><IconSparkles size={14} /> Your Digital Team</Pill>
        <h2 style={{ fontSize:34, fontWeight:500, margin:"0 0 12px", color:S.fg }}>AI Workforce Model</h2>
        <p style={{ fontSize:17, color:S.mutedFg, maxWidth:560, margin:"0 auto" }}>Rather than functioning as isolated tools, AmanahX operates as a coordinated digital workforce</p>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:20, marginBottom:32 }}>
        {workforce.map((w,i) => (
          <Card key={i} hover>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
              <div style={{ width:40, height:40, borderRadius:8, background:"rgba(3,2,19,0.07)", display:"flex", alignItems:"center", justifyContent:"center", color:S.fg }}><w.Icon size={18} /></div>
              <h3 style={{ fontSize:15, fontWeight:500, margin:0, color:S.fg }}>{w.role}</h3>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {w.responsibilities.map((r,j) => <Dot key={j}>{r}</Dot>)}
            </div>
          </Card>
        ))}
      </div>
      <div style={{ maxWidth:560, margin:"0 auto", padding:32, borderRadius:10, border:`1px solid rgba(3,2,19,0.25)`, background:"linear-gradient(135deg,rgba(3,2,19,0.04),transparent)", textAlign:"center" }}>
        <Pill style={{ marginBottom:16 }}><IconShield size={14} /> AI Governance Model</Pill>
        <h3 style={{ fontSize:20, fontWeight:500, margin:"0 0 20px", color:S.fg }}>Human-AI Collaboration</h3>
        <div style={{ display:"flex", justifyContent:"center", gap:32, marginBottom:16 }}>
          <div><div style={{ fontSize:36 }}>🤖</div><div style={{ fontSize:13, color:S.mutedFg, marginTop:4 }}>AI Assists</div></div>
          <div style={{ fontSize:24, color:S.mutedFg, alignSelf:"center" }}>+</div>
          <div><div style={{ fontSize:36 }}>👤</div><div style={{ fontSize:13, color:S.mutedFg, marginTop:4 }}>Human Approves</div></div>
        </div>
        <p style={{ fontSize:14, color:S.mutedFg, margin:0, lineHeight:1.6 }}>AI handles recommendations, analysis, and automation.<br />Humans remain responsible for final decisions and approvals.</p>
      </div>
    </Section>
  );
}

// ── MARKET ────────────────────────────────────────────────────────────────
function Market() {
  const segments = [
    { name:"Brick Kilns", Icon:IconBuilding2, count:"7,881", volume:"৳12,000 Cr", revenue:"৳19.7 Cr", challenges:["Buyer acquisition","Payment collection","Broker dependency","Seasonal demand"] },
    { name:"Hatcheries", Icon:IconFish, count:"5,000", volume:"৳4,500 Cr", revenue:"৳12.5 Cr", challenges:["Seasonal volatility","Distribution complexity","Market access","Payment risk"] },
    { name:"Engineering Workshops", Icon:IconWrench, count:"6,000", volume:"৳40,000 Cr", revenue:"৳15 Cr", challenges:["Irregular orders","Quality verification","Technical specs","Payment terms"] },
    { name:"Packaging Mills", Icon:IconPackage, count:"230", volume:"৳11,000 Cr", revenue:"৳0.58 Cr", challenges:["Enterprise buyers","Capacity planning","Compliance","Logistics"] },
    { name:"Processing Mills", Icon:IconFactory, count:"2,000", volume:"৳35,000+ Cr", revenue:"৳5 Cr", challenges:["Price volatility","Storage","Transportation","Quality standards"] },
  ];
  return (
    <Section id="market" bg="linear-gradient(to bottom,#fff,#e9ebef44)">
      <SectionHead eyebrow="Market Opportunity" title="Massive Untapped Market" subtitle="Traditional sectors with high transaction volume and low software penetration" />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20, marginBottom:48 }}>
        {[
          { val:"11.8M", title:"Total Addressable Market", sub:"CMSMEs in Bangladesh", note:"Long-term expansion opportunity", accent:false },
          { val:"21,111", title:"Serviceable Available Market", sub:"Target business segments", note:"৳52.77 Cr annual software opportunity", accent:true },
          { val:"2,100", title:"Serviceable Obtainable Market", sub:"Initial customer target (10%)", note:"৳5.25 Cr expected annual revenue", accent:false },
        ].map((t,i) => (
          <div key={i} style={{ padding:32, borderRadius:10, textAlign:"center", border:t.accent ? `1px solid rgba(3,2,19,0.25)` : `1px solid ${S.border}`, background:t.accent ? "linear-gradient(135deg,rgba(3,2,19,0.04),transparent)" : S.card }}>
            <div style={{ fontSize:44, fontWeight:600, marginBottom:10, color:S.fg }}>{t.val}</div>
            <div style={{ fontSize:17, marginBottom:8, color:S.fg }}>{t.title}</div>
            <div style={{ fontSize:13, color:S.mutedFg, marginBottom:12 }}>{t.sub}</div>
            <div style={{ fontSize:12, color:t.accent ? S.fg : S.mutedFg }}>{t.note}</div>
          </div>
        ))}
      </div>
      <h3 style={{ fontSize:22, fontWeight:500, textAlign:"center", margin:"0 0 24px", color:S.fg }}>Beachhead Market Segments</h3>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:20 }}>
        {segments.map((seg,i) => (
          <Card key={i} hover>
            <div style={{ display:"flex", gap:12, alignItems:"flex-start", marginBottom:16 }}>
              <div style={{ width:48, height:48, borderRadius:8, background:"rgba(3,2,19,0.07)", display:"flex", alignItems:"center", justifyContent:"center", color:S.fg, flexShrink:0 }}><seg.Icon size={22} /></div>
              <div>
                <div style={{ fontWeight:500, color:S.fg, marginBottom:2 }}>{seg.name}</div>
                <div style={{ fontSize:13, color:S.mutedFg }}>{seg.count} businesses</div>
              </div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:12, paddingBottom:12, borderBottom:`1px solid ${S.border}` }}>
              <div><div style={{ fontSize:11, color:S.mutedFg, marginBottom:2 }}>Market Volume</div><div style={{ fontWeight:500, fontSize:13 }}>{seg.volume}</div></div>
              <div><div style={{ fontSize:11, color:S.mutedFg, marginBottom:2 }}>Software Revenue</div><div style={{ fontWeight:500, fontSize:13 }}>{seg.revenue}</div></div>
            </div>
            <div style={{ fontSize:11, color:S.mutedFg, marginBottom:6 }}>Key Challenges:</div>
            {seg.challenges.map((c,j) => <Dot key={j} style={{ fontSize:12 }}>{c}</Dot>)}
          </Card>
        ))}
        <div style={{ padding:24, borderRadius:10, border:`1px dashed ${S.border}`, background:S.accent, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center" }}>
          <div style={{ fontSize:28, marginBottom:8 }}>+</div>
          <div style={{ fontWeight:500, color:S.fg, marginBottom:6 }}>Future Expansion</div>
          <div style={{ fontSize:13, color:S.mutedFg }}>Agriculture, Retail, Distribution, Logistics, Professional Services</div>
        </div>
      </div>
    </Section>
  );
}

// ── REVENUE ───────────────────────────────────────────────────────────────
function Revenue() {
  const streams = [
    { title:"Freemium", Icon:IconZap, price:"৳0", desc:"Basic features free forever", features:["Digital ledger","Business profile","Basic record keeping","3 buyer leads/month"], highlight:false },
    { title:"Premium", Icon:IconDollarSign, price:"৳25,000/yr", desc:"Full AI workforce and features", features:["Unlimited buyer matching","Voice AI assistant","Marketing automation","Contract generation","Escrow support","Business analytics"], highlight:true },
    { title:"Success Fees", Icon:IconTrendingUp, price:"1-2%", desc:"Transaction-based revenue", features:["Enterprise procurement","Infrastructure projects","Export transactions"], highlight:false },
    { title:"Logistics Fees", Icon:IconTruck, price:"1-3%", desc:"Fulfillment and delivery", features:["Dispatch coordination","Route optimization","Delivery management"], highlight:false },
    { title:"Marketplace", Icon:IconShoppingCart, price:"Variable", desc:"Platform facilitation fees", features:["Bulk procurement","Industrial inputs","Supplier aggregation"], highlight:false },
    { title:"Advertising", Icon:IconRadio, price:"CPM/CPA", desc:"Sponsored placements", features:["Banks & insurance","Equipment manufacturers","Logistics providers"], highlight:false },
    { title:"Future Finance", Icon:IconLandmark, price:"TBD", desc:"Financial services", features:["Invoice finance","Trade credit","Business insurance","Working capital"], highlight:false },
  ];
  return (
    <Section>
      <SectionHead eyebrow="Business Model" title="Multi-Layered Revenue Model" subtitle="Combining recurring subscriptions with transaction-driven growth" />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:20 }}>
        {streams.map((s,i) => (
          <Card key={i} hover style={{ border:s.highlight ? `1px solid rgba(3,2,19,0.35)` : `1px solid ${S.border}`, background:s.highlight ? "linear-gradient(135deg,rgba(3,2,19,0.05),transparent)" : S.card }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
              <div style={{ width:40, height:40, borderRadius:8, background:s.highlight ? S.primary : "rgba(3,2,19,0.07)", color:s.highlight ? S.primaryFg : S.fg, display:"flex", alignItems:"center", justifyContent:"center" }}><s.Icon size={18} /></div>
              {s.highlight && <span style={{ fontSize:11, padding:"3px 10px", borderRadius:999, background:S.primary, color:S.primaryFg }}>Popular</span>}
            </div>
            <h3 style={{ fontSize:16, fontWeight:500, margin:"0 0 4px", color:S.fg }}>{s.title}</h3>
            <div style={{ fontSize:22, fontWeight:600, marginBottom:4, color:S.fg }}>{s.price}</div>
            <p style={{ fontSize:13, color:S.mutedFg, marginBottom:14 }}>{s.desc}</p>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {s.features.map((f,j) => <Dot key={j}>{f}</Dot>)}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

// ── COMPETITION ───────────────────────────────────────────────────────────
function Competition() {
  const advantages = [
    { title:"Active Automation", sub:"vs Passive Directories", Icon:IconZap, desc:"We don't just list suppliers—we actively find, match, negotiate, and execute deals on your behalf." },
    { title:"Voice First", sub:"vs Complex Software", Icon:IconMic, desc:"Natural Bangla language interface eliminates learning curves and literacy barriers." },
    { title:"Trust Infrastructure", sub:"vs Manual Verification", Icon:IconShield, desc:"Built-in verification, escrow, and contract systems create trust from day one." },
    { title:"Network Effects", sub:"vs Static Tools", Icon:IconNetwork, desc:"Every transaction improves matching algorithms, forecasting accuracy, and trust scores across the entire network." },
    { title:"High Switching Costs", sub:"vs Replaceable Tools", Icon:IconLock, desc:"Accumulated reputation, transaction history, analytics, and credit profile lock in long-term value." },
    { title:"Unified Platform", sub:"vs Fragmented Tools", Icon:IconLayers, desc:"One system replaces 10+ tools—no integration nightmares or data fragmentation." },
  ];
  const alternatives = [
    { name:"Informal Networks", ex:"Facebook groups, WhatsApp, Brokers", pros:"Familiar, Low cost", cons:"Fraud risk, Limited scale, Poor visibility" },
    { name:"B2B Directories", ex:"Online marketplaces, Supplier lists", pros:"Discovery", cons:"Passive, Low engagement, No automation" },
    { name:"ERP Software", ex:"Traditional business software", pros:"Internal management", cons:"Complex, Expensive, No customer acquisition" },
    { name:"Manual Operations", ex:"Phone calls, Notebooks, Excel", pros:"Familiar", cons:"Inefficient, Hard to scale, Time-consuming" },
  ];
  return (
    <Section bg="linear-gradient(to bottom,#e9ebef44,#fff)">
      <SectionHead eyebrow="Competitive Positioning" title="Sustainable Advantages" subtitle="Built different from the ground up" />
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:20, marginBottom:48 }}>
        {advantages.map((a,i) => (
          <Card key={i} hover>
            <div style={{ width:48, height:48, borderRadius:8, background:"rgba(3,2,19,0.07)", display:"flex", alignItems:"center", justifyContent:"center", color:S.fg, marginBottom:16 }}><a.Icon size={22} /></div>
            <h3 style={{ fontSize:16, fontWeight:500, margin:"0 0 4px", color:S.fg }}>{a.title}</h3>
            <div style={{ fontSize:13, color:S.mutedFg, fontWeight:500, marginBottom:10 }}>{a.sub}</div>
            <p style={{ fontSize:13, color:S.mutedFg, lineHeight:1.6, margin:0 }}>{a.desc}</p>
          </Card>
        ))}
      </div>
      <h3 style={{ fontSize:22, fontWeight:500, textAlign:"center", margin:"0 0 24px", color:S.fg }}>Current Alternatives</h3>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))", gap:20, maxWidth:840, margin:"0 auto" }}>
        {alternatives.map((a,i) => (
          <Card key={i}>
            <h4 style={{ fontSize:15, fontWeight:500, margin:"0 0 4px", color:S.fg }}>{a.name}</h4>
            <div style={{ fontSize:12, color:S.mutedFg, marginBottom:12 }}>{a.ex}</div>
            <div style={{ fontSize:12, marginBottom:4 }}><span style={{ color:S.mutedFg }}>Strengths: </span>{a.pros}</div>
            <div style={{ fontSize:12 }}><span style={{ color:S.mutedFg }}>Weaknesses: </span><span style={{ color:S.destructive }}>{a.cons}</span></div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

// ── ROADMAP ───────────────────────────────────────────────────────────────
function Roadmap() {
  const phases = [
    { phase:"Phase 1", title:"Foundation", timeline:"Q2-Q3 2026", status:"in-progress", deliverables:["User onboarding system","Business memory AI","Market intelligence engine","Lead generation","Buyer matching","Voice interface (Bangla)","Verification layer","Basic analytics dashboard"], success:["First active businesses","Successful transactions","Product-market validation"] },
    { phase:"Phase 2", title:"Transaction Infrastructure", timeline:"Q4 2026", status:"planned", deliverables:["Escrow integration","Contract generation","Payment tracking","Delivery management","Reputation system","Trust scoring"], success:["Increased transaction volume","Higher retention","Repeat business activity"] },
    { phase:"Phase 3", title:"Business Intelligence", timeline:"Q1 2027", status:"planned", deliverables:["Demand forecasting","Market prediction","Growth recommendations","Performance analytics","Capacity planning","CRM automation"], success:["Higher customer value","Improved decision quality","Strategic planning adoption"] },
    { phase:"Phase 4", title:"Financial Infrastructure", timeline:"Q2 2027", status:"planned", deliverables:["Business credit scoring","Supply chain financing","Invoice financing","Trade finance partnerships","Insurance integrations"], success:["Financial service adoption","Increased liquidity","Reduced payment friction"] },
    { phase:"Phase 5", title:"Ecosystem Expansion", timeline:"2027-2028", status:"planned", deliverables:["Manufacturing sectors","Agriculture expansion","Retail integration","Distribution networks","Logistics partnerships","Professional services"], success:["Multi-sector adoption","Cross-industry network effects"] },
    { phase:"Phase 6", title:"Regional Expansion", timeline:"2028+", status:"future", deliverables:["South Asia expansion","Southeast Asia markets","Multi-country operations","Regional partnerships","Localization"], success:["Multi-country presence","Regional transaction volume"] },
  ];
  const borderFor = s => s==="in-progress" ? `1px solid rgba(3,2,19,0.35)` : s==="future" ? `1px dashed ${S.border}` : `1px solid ${S.border}`;
  const bgFor = s => s==="in-progress" ? "rgba(3,2,19,0.03)" : s==="future" ? S.accent : S.card;
  return (
    <Section>
      <SectionHead eyebrow="Development Path" title="Product Roadmap" subtitle="Phased rollout from MVP to complete AI business operating system" />
      <div style={{ maxWidth:800, margin:"0 auto", display:"flex", flexDirection:"column", gap:16 }}>
        {phases.map((p,i) => (
          <div key={i} style={{ padding:24, borderRadius:10, border:borderFor(p.status), background:bgFor(p.status) }}>
            <div style={{ display:"flex", gap:16 }}>
              <div style={{ flexShrink:0, marginTop:2 }}>
                {p.status==="in-progress"
                  ? <div style={{ width:12, height:12, borderRadius:"50%", background:S.fg }} />
                  : <IconCircle size={16} />}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12, flexWrap:"wrap", gap:8 }}>
                  <div>
                    <div style={{ fontSize:12, color:S.mutedFg, marginBottom:2 }}>{p.phase}</div>
                    <h3 style={{ fontSize:17, fontWeight:500, margin:0, color:S.fg }}>{p.title}</h3>
                  </div>
                  <div style={{ fontSize:13, color:S.mutedFg }}>{p.timeline}</div>
                </div>
                <div style={{ marginBottom:12 }}>
                  <div style={{ fontSize:13, fontWeight:500, marginBottom:8, color:S.fg }}>Deliverables:</div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:4 }}>
                    {p.deliverables.map((d,j) => <Dot key={j} style={{ fontSize:12 }}>{d}</Dot>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:13, fontWeight:500, marginBottom:8, color:S.fg }}>Success Indicators:</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                    {p.success.map((s,j) => (
                      <span key={j} style={{ fontSize:12, padding:"3px 10px", borderRadius:6, background:"rgba(3,2,19,0.07)", color:S.fg }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ── TEAM ──────────────────────────────────────────────────────────────────
function Team() {
  const futureRoles = [
    { dept:"Engineering", Icon:IconCode, focus:["Platform development","Infrastructure","Security","Integrations"] },
    { dept:"Artificial Intelligence", Icon:IconBrain, focus:["AI systems","Voice intelligence","Forecasting","Recommendation engines"] },
    { dept:"Operations", Icon:IconTarget, focus:["User success","Marketplace operations","Business onboarding"] },
    { dept:"Growth", Icon:IconTrendingUp, focus:["Partnerships","Distribution","Market expansion"] },
  ];
  return (
    <Section id="team" bg="linear-gradient(to bottom,#e9ebef44,#fff)">
      <div style={{ maxWidth:800, margin:"0 auto" }}>
        <SectionHead eyebrow="The Team" title="Building the Future" subtitle="Focused on business transformation through AI" />
        <div style={{ padding:32, borderRadius:10, border:`1px solid rgba(3,2,19,0.25)`, background:"linear-gradient(135deg,rgba(3,2,19,0.04),transparent)", marginBottom:24 }}>
          <div style={{ display:"flex", gap:24, alignItems:"flex-start", flexWrap:"wrap" }}>
            <div style={{ width:72, height:72, borderRadius:"50%", background:"rgba(3,2,19,0.1)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:32, flexShrink:0 }}>👤</div>
            <div style={{ flex:1 }}>
              <h3 style={{ fontSize:22, fontWeight:500, margin:"0 0 4px", color:S.fg }}>Tamanna Islam</h3>
              <div style={{ color:S.mutedFg, marginBottom:10 }}>Founder & CEO</div>
              <a href="mailto:tamannaislam20260701@gmail.com" style={{ display:"inline-flex", alignItems:"center", gap:6, fontSize:13, color:S.fg, textDecoration:"none" }}><IconMail size={14} /> tamannaislam20260701@gmail.com</a>
              <div style={{ marginTop:16 }}>
                <div style={{ fontSize:13, fontWeight:500, marginBottom:8 }}>Responsibilities:</div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:4 }}>
                  {["Product Vision","Business Strategy","Ecosystem Development","Platform Growth"].map((r,i) => <Dot key={i} style={{ fontSize:13 }}>{r}</Dot>)}
                </div>
              </div>
            </div>
          </div>
        </div>
        <Card style={{ marginBottom:24, textAlign:"center" }}>
          <h3 style={{ fontSize:20, fontWeight:500, margin:"0 0 12px", color:S.fg }}>Our Vision</h3>
          <p style={{ fontSize:16, color:S.mutedFg, lineHeight:1.7, maxWidth:540, margin:"0 auto 12px" }}>Every business owner deserves access to an AI-powered workforce. Regardless of location, industry, education level, or technical skill, entrepreneurs should be able to operate sophisticated businesses using simple conversation.</p>
          <p style={{ fontWeight:500, color:S.fg, margin:0 }}>AmanahX exists to make that possible.</p>
        </Card>
        <h3 style={{ fontSize:20, fontWeight:500, textAlign:"center", margin:"0 0 20px", color:S.fg }}>Future Team Structure</h3>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
          {futureRoles.map((r,i) => (
            <Card key={i}>
              <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                <div style={{ width:40, height:40, borderRadius:8, background:"rgba(3,2,19,0.07)", display:"flex", alignItems:"center", justifyContent:"center", color:S.fg }}><r.Icon size={18} /></div>
                <h4 style={{ fontSize:15, fontWeight:500, margin:0, color:S.fg }}>{r.dept}</h4>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                {r.focus.map((f,j) => <Dot key={j}>{f}</Dot>)}
              </div>
            </Card>
          ))}
        </div>
        <div style={{ marginTop:16, padding:20, borderRadius:10, border:`1px dashed ${S.border}`, background:S.accent, display:"flex", alignItems:"center", justifyContent:"center", gap:8, color:S.mutedFg, fontSize:14 }}>
          <IconUsers size={16} /> Plus advisors in Finance, Technology, Compliance, and Industry Expertise
        </div>
      </div>
    </Section>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────
function Footer({ setActivePage }) {
  const scroll = (id) => {
    setActivePage("home");
    setTimeout(() => { const el = document.getElementById(id); if(el) el.scrollIntoView({behavior:"smooth"}); }, 50);
  };
  return (
    <footer style={{ borderTop:`1px solid ${S.border}`, background:S.bg }}>
      <div style={{ padding:"80px 24px", textAlign:"center" }}>
        <div style={{ maxWidth:640, margin:"0 auto" }}>
          <h2 style={{ fontSize:36, fontWeight:500, margin:"0 0 16px", color:S.fg }}>Ready to Transform Your Business?</h2>
          <p style={{ fontSize:17, color:S.mutedFg, lineHeight:1.7, marginBottom:32 }}>Join the waitlist and be among the first businesses to experience AI-powered operations.</p>
          <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap" }}>
            <Btn primary onClick={() => setActivePage("waitlist")}>Join the Waitlist <IconChevronRight size={14} /></Btn>
            <Btn onClick={() => setActivePage("contact")}>Contact Us <IconMail size={14} /></Btn>
          </div>
        </div>
      </div>
      <div style={{ borderTop:`1px solid ${S.border}`, padding:"32px 24px" }}>
        <div style={{ maxWidth:1120, margin:"0 auto", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:28, height:28, borderRadius:6, background:"linear-gradient(135deg,#030213,#444)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff" }}><IconSparkles size={13} /></div>
            <span style={{ fontSize:16, fontWeight:600, color:S.fg }}>AmanahX</span>
            <span style={{ fontSize:12, color:S.mutedFg }}>AI Business OS</span>
          </div>
          <div style={{ display:"flex", gap:24, flexWrap:"wrap" }}>
            {[["overview","Overview"],["problem","Problem"],["solution","Solution"],["features","Features"],["market","Market"],["team","Team"]].map(([id,label]) => (
              <button key={id} onClick={() => scroll(id)} style={{ background:"none", border:"none", cursor:"pointer", fontSize:13, color:S.mutedFg, fontFamily:"inherit", padding:0 }}>{label}</button>
            ))}
          </div>
          <div style={{ fontSize:13, color:S.mutedFg }}>© 2026 AmanahX. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}

// ── WAITLIST PAGE ─────────────────────────────────────────────────────────
function WaitlistPage({ setActivePage }) {
  const [form, setForm] = useState({ name:"", business:"", phone:"", sector:"", size:"" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const sectors = ["Brick Kiln","Hatchery","Engineering Workshop","Packaging Mill","Processing Mill","Other"];
  const sizes = ["1-5 employees","6-20 employees","21-50 employees","50+ employees"];

  const handleSubmit = () => {
    if(!form.name || !form.business || !form.phone) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
  };

  if(submitted) return (
    <div style={{ minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:S.bg, padding:24 }}>
      <div style={{ textAlign:"center", maxWidth:480 }}>
        <div style={{ width:80, height:80, borderRadius:"50%", background:"rgba(3,2,19,0.06)", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px", color:S.fg }}>
          <IconCheckCircle2 size={40} />
        </div>
        <h2 style={{ fontSize:32, fontWeight:500, margin:"0 0 12px", color:S.fg }}>You're on the list!</h2>
        <p style={{ fontSize:16, color:S.mutedFg, lineHeight:1.7, marginBottom:32 }}>Thank you, {form.name}! We'll reach out to you soon with early access details for <strong style={{ color:S.fg }}>{form.business}</strong>.</p>
        <Card style={{ marginBottom:24, textAlign:"left" }}>
          <div style={{ fontSize:13, color:S.mutedFg, marginBottom:12 }}>What happens next:</div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {["Our team reviews your application","You receive a personalized onboarding call","Get early access to AmanahX platform","Start your 30-day free trial"].map((s,i) => (
              <div key={i} style={{ display:"flex", alignItems:"center", gap:10, fontSize:14 }}>
                <div style={{ width:24, height:24, borderRadius:"50%", background:"rgba(3,2,19,0.07)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:600, fontSize:12, color:S.fg, flexShrink:0 }}>{i+1}</div>
                <span style={{ color:S.fg }}>{s}</span>
              </div>
            ))}
          </div>
        </Card>
        <Btn onClick={() => { setActivePage("home"); setSubmitted(false); setForm({ name:"", business:"", phone:"", sector:"", size:"" }); }}>
          <IconArrowLeft size={16} /> Back to Home
        </Btn>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight:"100vh", background:S.bg, padding:"40px 24px" }}>
      <div style={{ maxWidth:560, margin:"0 auto" }}>
        <button onClick={() => setActivePage("home")} style={{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none", cursor:"pointer", color:S.mutedFg, fontFamily:"inherit", fontSize:14, marginBottom:32, padding:0 }}>
          <IconArrowLeft size={16} /> Back
        </button>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <div style={{ width:48, height:48, borderRadius:12, background:"linear-gradient(135deg,#030213,#444)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", margin:"0 auto 16px" }}>
            <IconSparkles size={22} />
          </div>
          <h1 style={{ fontSize:32, fontWeight:500, margin:"0 0 10px", color:S.fg }}>Join the Waitlist</h1>
          <p style={{ fontSize:16, color:S.mutedFg, margin:0 }}>Be among the first businesses to experience AI-powered operations</p>
        </div>
        <Card>
          <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
            <div>
              <label style={{ display:"block", fontSize:13, fontWeight:500, color:S.fg, marginBottom:6 }}>Full Name *</label>
              <input value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Enter your full name"
                style={{ width:"100%", padding:"10px 14px", borderRadius:8, border:`1px solid ${S.border}`, fontSize:14, fontFamily:"inherit", outline:"none", boxSizing:"border-box", color:S.fg }} />
            </div>
            <div>
              <label style={{ display:"block", fontSize:13, fontWeight:500, color:S.fg, marginBottom:6 }}>Business Name *</label>
              <input value={form.business} onChange={e => setForm({...form, business:e.target.value})} placeholder="Enter your business name"
                style={{ width:"100%", padding:"10px 14px", borderRadius:8, border:`1px solid ${S.border}`, fontSize:14, fontFamily:"inherit", outline:"none", boxSizing:"border-box", color:S.fg }} />
            </div>
            <div>
              <label style={{ display:"block", fontSize:13, fontWeight:500, color:S.fg, marginBottom:6 }}>Phone Number *</label>
              <input value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="+880 XXXX XXXXXX"
                style={{ width:"100%", padding:"10px 14px", borderRadius:8, border:`1px solid ${S.border}`, fontSize:14, fontFamily:"inherit", outline:"none", boxSizing:"border-box", color:S.fg }} />
            </div>
            <div>
              <label style={{ display:"block", fontSize:13, fontWeight:500, color:S.fg, marginBottom:6 }}>Business Sector</label>
              <select value={form.sector} onChange={e => setForm({...form, sector:e.target.value})}
                style={{ width:"100%", padding:"10px 14px", borderRadius:8, border:`1px solid ${S.border}`, fontSize:14, fontFamily:"inherit", outline:"none", background:S.bg, color:form.sector ? S.fg : S.mutedFg, boxSizing:"border-box" }}>
                <option value="">Select your sector</option>
                {sectors.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display:"block", fontSize:13, fontWeight:500, color:S.fg, marginBottom:6 }}>Business Size</label>
              <select value={form.size} onChange={e => setForm({...form, size:e.target.value})}
                style={{ width:"100%", padding:"10px 14px", borderRadius:8, border:`1px solid ${S.border}`, fontSize:14, fontFamily:"inherit", outline:"none", background:S.bg, color:form.size ? S.fg : S.mutedFg, boxSizing:"border-box" }}>
                <option value="">Select business size</option>
                {sizes.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <Btn primary onClick={handleSubmit} disabled={loading || !form.name || !form.business || !form.phone} style={{ width:"100%", justifyContent:"center" }}>
              {loading ? "Submitting..." : <>Join Waitlist <IconChevronRight size={14} /></>}
            </Btn>
            <p style={{ textAlign:"center", fontSize:12, color:S.mutedFg, margin:0 }}>By joining, you agree to receive updates about AmanahX. No spam, ever.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}

// ── DEMO PAGE ─────────────────────────────────────────────────────────────
function DemoPage({ setActivePage }) {
  const [step, setStep] = useState(0);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState([
    { from:"ai", text:"আমি AmanahX AI। আপনার ব্যবসার কথা বলুন। (I am AmanahX AI. Tell me about your business.)" }
  ]);
  const demoFlows = [
    { user:"আমার ইটের ভাটা আছে, ক্রেতা খুঁজছি (I have a brick kiln, looking for buyers)", ai:"আমি আপনার ব্যবসার তথ্য বিশ্লেষণ করছি... আপনার এলাকায় 12টি সক্রিয় নির্মাণ প্রকল্প পেয়েছি। আমি এখনই ক্রেতাদের সাথে যোগাযোগ করব। (Analyzing your business... Found 12 active construction projects in your area. I will contact buyers immediately.)" },
    { user:"আমার মাসিক বিক্রি কত হতে পারে? (What could my monthly sales be?)", ai:"আপনার ভাটার ক্ষমতা ও বাজার বিশ্লেষণের ভিত্তিতে: মাসিক আনুমানিক বিক্রি ৳4.2-6.8 লক্ষ। বর্তমান বাজার মূল্য: ৳850-920/হাজার ইট। (Based on your kiln capacity and market analysis: Estimated monthly sales ৳4.2-6.8 lakh. Current market rate: ৳850-920/thousand bricks.)" },
    { user:"পেমেন্ট নিরাপদ করতে চাই (I want to secure payments)", ai:"আমি আপনার জন্য এস্ক্রো পেমেন্ট সেটআপ করতে পারি। ক্রেতা পেমেন্ট করলে আমরা নিরাপদে ধরে রাখি, ডেলিভারি নিশ্চিত হলে আপনাকে দেওয়া হয়। এটা কি চান? (I can set up escrow payment for you. When buyer pays, we hold it securely and release to you upon delivery confirmation. Would you like this?)" },
  ];

  const handleDemo = () => {
    if(step >= demoFlows.length) return;
    const flow = demoFlows[step];
    setMessages(prev => [...prev, { from:"user", text:flow.user }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { from:"ai", text:flow.ai }]);
      setStep(s => s+1);
    }, 1500);
  };

  return (
    <div style={{ minHeight:"100vh", background:S.bg, padding:"40px 24px" }}>
      <div style={{ maxWidth:680, margin:"0 auto" }}>
        <button onClick={() => setActivePage("home")} style={{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none", cursor:"pointer", color:S.mutedFg, fontFamily:"inherit", fontSize:14, marginBottom:32, padding:0 }}>
          <IconArrowLeft size={16} /> Back
        </button>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <Pill style={{ marginBottom:16 }}><IconMic size={14} /> Live Demo</Pill>
          <h1 style={{ fontSize:32, fontWeight:500, margin:"0 0 10px", color:S.fg }}>See AmanahX in Action</h1>
          <p style={{ fontSize:15, color:S.mutedFg }}>Watch how a brick kiln owner interacts with their AI business assistant</p>
        </div>
        <Card style={{ marginBottom:20 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20, paddingBottom:16, borderBottom:`1px solid ${S.border}` }}>
            <div style={{ width:36, height:36, borderRadius:8, background:"linear-gradient(135deg,#030213,#444)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff" }}><IconSparkles size={16} /></div>
            <div>
              <div style={{ fontSize:14, fontWeight:500, color:S.fg }}>AmanahX AI Assistant</div>
              <div style={{ fontSize:12, color:S.mutedFg }}>Voice & Text · Bangla + English</div>
            </div>
            <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:6, fontSize:12, color:"#16a34a" }}>
              <div style={{ width:6, height:6, borderRadius:"50%", background:"#16a34a" }} /> Online
            </div>
          </div>
          <div style={{ minHeight:280, display:"flex", flexDirection:"column", gap:12, marginBottom:20 }}>
            {messages.map((m,i) => (
              <div key={i} style={{ display:"flex", justifyContent:m.from==="user" ? "flex-end" : "flex-start" }}>
                <div style={{ maxWidth:"75%", padding:"10px 14px", borderRadius:12, fontSize:14, lineHeight:1.6, background:m.from==="user" ? S.primary : S.muted, color:m.from==="user" ? S.primaryFg : S.fg }}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div style={{ display:"flex", justifyContent:"flex-start" }}>
                <div style={{ padding:"10px 14px", borderRadius:12, background:S.muted, fontSize:14, color:S.mutedFg }}>
                  AI is thinking...
                </div>
              </div>
            )}
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <div style={{ flex:1, padding:"10px 14px", borderRadius:8, border:`1px solid ${S.border}`, fontSize:13, color:S.mutedFg, background:S.accent }}>
              {step < demoFlows.length ? `Try: "${demoFlows[step].user.split("(")[0].trim()}"` : "Demo complete — join the waitlist!"}
            </div>
            <Btn primary onClick={handleDemo} disabled={typing || step >= demoFlows.length} style={{ flexShrink:0 }}>
              {step >= demoFlows.length ? "Done" : "Send"} <IconChevronRight size={14} />
            </Btn>
          </div>
        </Card>
        <div style={{ textAlign:"center" }}>
          <p style={{ fontSize:14, color:S.mutedFg, marginBottom:16 }}>Ready to experience the real thing?</p>
          <Btn primary onClick={() => setActivePage("waitlist")}>Join the Waitlist <IconChevronRight size={14} /></Btn>
        </div>
      </div>
    </div>
  );
}

// ── WORKFLOW VISUALIZATION ────────────────────────────────────────────────
function WorkflowSection({ setActivePage }) {
  const [activePhase, setActivePhase] = useState(0);
  const [activeStep, setActiveStep] = useState(null);
  const [animating, setAnimating] = useState(false);

  const workflowPhases = [
    { label:"Data Intake", icon:"📥", steps:[
      { n:1, title:"Onboarding Friction Reducer", desc:"Minimal-tap interface accepts basic product selections and strips away all setup complexity.", tag:"UI/UX" },
      { n:2, title:"Business Memory AI", desc:"Logs inputs into permanent user profile — capacity rules, pricing limits, and business preferences.", tag:"Memory" },
      { n:3, title:"Market Analysis AI", desc:"Background scrapers fetch regional competitor pricing, real-time demand shifts, and market trends.", tag:"Intelligence" },
      { n:4, title:"Pricing Optimization AI", desc:"Processes scraped data against saved user limits to calculate and output the most profitable product price.", tag:"Optimization" },
    ]},
    { label:"Content & Outreach", icon:"📣", steps:[
      { n:5, title:"Social Media Content AI", desc:"Scans current viral internet trends and generates optimized marketing scripts and text captions for the niche.", tag:"Content" },
      { n:6, title:"Organic Marketing AI", desc:"Pushes generated content across social networks using algorithmic targeting to capture organic buyer leads.", tag:"Distribution" },
      { n:7, title:"Lead Generation AI", desc:"Constantly parses external public registries, construction permits, and trade listings to identify active buyers.", tag:"Leads" },
      { n:8, title:"Outreach Automation AI", desc:"Takes buyer leads and automatically dispatches tailored B2B proposals and message sequences.", tag:"Automation" },
    ]},
    { label:"Matching & Deals", icon:"🤝", steps:[
      { n:9, title:"Deal Matching AI", desc:"Filters and pairs active sellers with buyers based on five data points: price, location, quantity, urgency, and past rating.", tag:"Matching" },
      { n:10, title:"Reputation & Trust AI", desc:"Filters outbound messages, rewriting them into professional corporate language so buyers trust the communication.", tag:"Trust" },
      { n:11, title:"Negotiation Support AI", desc:"Evaluates incoming buyer text responses and generates instant counter-offer strategies for the user.", tag:"Negotiation" },
    ]},
    { label:"Verification & Fulfillment", icon:"🔐", steps:[
      { n:12, title:"Verification Engine", desc:"Cross-references external company registries to confirm buyer legitimacy and prevent fraud.", tag:"Security" },
      { n:13, title:"Automated Security Fallback", desc:"If Verification Engine flags high fraud risk, AI instantly freezes transaction pipeline and blocks document generation.", tag:"Fraud" },
      { n:14, title:"Contract Drafting AI", desc:"If buyer clears verification, AI pulls deal data to instantly compile localized legal contracts, invoices, and quotations.", tag:"Legal" },
      { n:15, title:"Notification AI", desc:"Sends high-priority push notification requesting single-tap approval for finalized documents.", tag:"Approval" },
      { n:16, title:"Payment & Escrow System", desc:"Integrates with digital payment APIs to lock buyer funds in an escrow vault until delivery conditions are met.", tag:"Payments" },
      { n:17, title:"Delivery Management System", desc:"Triggers third-party shipping APIs, calculates optimized transport routes, and tracks physical cargo containers.", tag:"Logistics" },
      { n:18, title:"Escrow Release", desc:"Verifies delivery confirmation data and automatically signals the API to release locked funds to user wallet.", tag:"Release" },
    ]},
    { label:"Retention & Scale", icon:"📈", steps:[
      { n:19, title:"CRM AI", desc:"Stores transaction logs and interaction histories to automatically schedule automated re-order outreach triggers.", tag:"CRM" },
      { n:20, title:"Predictive Demand AI", desc:"Runs data forecasting models on regional market activity to tell the user when to change production levels.", tag:"Forecast" },
      { n:21, title:"Corporate Buyer AI", desc:"Changes backend scraping parameters to target large enterprise developers and institutional buyers for bulk contracts.", tag:"Enterprise" },
      { n:22, title:"International Expansion AI", desc:"Scans global import/export manifests to find international buyers and match cross-border trade opportunities.", tag:"Global" },
      { n:23, title:"Business Growth AI", desc:"Tracks long-term performance data across all systems to generate high-level capital allocation and asset expansion advice.", tag:"Growth" },
    ]},
    { label:"System Governance", icon:"⚙️", steps:[
      { n:24, title:"Separation of Moats", desc:"Restricts source code access, keeping 100% of the tech architecture locked securely away from the public field team.", tag:"IP" },
      { n:25, title:"3-Month Cliff Rule", desc:"Tracks field partner performance logs against onboarding milestones, locking equity generation until day 90 is cleared.", tag:"Equity" },
      { n:26, title:"2-Year Vesting Schedule", desc:"Automatically calculates and releases designated co-founder equity fractions on a monthly rolling schedule.", tag:"Vesting" },
      { n:27, title:"Daily Sync Routine", desc:"Opens a direct data pipeline at 9:00 PM every night, forcing the field app to dump user feedback and field metrics.", tag:"Sync" },
    ]},
  ];

  const phase = workflowPhases[activePhase];

  const handleNext = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActivePhase(p => (p + 1) % workflowPhases.length);
      setActiveStep(null);
      setAnimating(false);
    }, 200);
  };

  return (
    <Section id="workflow" bg="linear-gradient(to bottom,#fff,#e9ebef44)">
      <SectionHead eyebrow="System Architecture" title="Live Workflow Walkthrough" subtitle="Trace how a deal flows through all 27 AI modules from data intake to escrow release" />

      <div style={{ display:"flex", gap:8, flexWrap:"wrap", justifyContent:"center", marginBottom:40 }}>
        {workflowPhases.map((p,i) => (
          <button key={i} onClick={() => { setActivePhase(i); setActiveStep(null); }}
            style={{ display:"flex", alignItems:"center", gap:6, padding:"8px 16px", borderRadius:999, border:`1px solid ${activePhase===i ? "rgba(3,2,19,0.4)" : S.border}`, background:activePhase===i ? S.primary : "transparent", color:activePhase===i ? S.primaryFg : S.mutedFg, cursor:"pointer", fontSize:13, fontWeight:500, fontFamily:"inherit", transition:"all 0.15s" }}>
            <span>{p.icon}</span> {p.label}
          </button>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"280px 1fr", gap:24, opacity:animating?0:1, transition:"opacity 0.2s" }}>
        <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
          <div style={{ padding:24, borderRadius:"10px 10px 0 0", background:S.primary, color:S.primaryFg }}>
            <div style={{ fontSize:28, marginBottom:8 }}>{phase.icon}</div>
            <div style={{ fontSize:12, opacity:0.6, marginBottom:4 }}>Phase {activePhase + 1} of {workflowPhases.length}</div>
            <h3 style={{ fontSize:20, fontWeight:500, margin:"0 0 8px" }}>{phase.label}</h3>
            <div style={{ fontSize:13, opacity:0.7 }}>{phase.steps.length} AI modules</div>
          </div>
          <div style={{ padding:20, borderRadius:"0 0 10px 10px", border:`1px solid ${S.border}`, borderTop:"none", background:S.card }}>
            <div style={{ fontSize:12, color:S.mutedFg, marginBottom:12 }}>System progress:</div>
            <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
              {workflowPhases.map((p,i) => (
                <div key={i} onClick={() => { setActivePhase(i); setActiveStep(null); }} style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 0", cursor:"pointer", borderBottom:i < workflowPhases.length-1 ? `1px solid ${S.border}` : "none" }}>
                  <div style={{ width:20, height:20, borderRadius:"50%", background:i===activePhase ? S.primary : i<activePhase ? "rgba(3,2,19,0.15)" : S.muted, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                    {i < activePhase
                      ? <IconCheck size={10} />
                      : <span style={{ fontSize:9, color:i===activePhase?S.primaryFg:S.mutedFg, fontWeight:600 }}>{i+1}</span>}
                  </div>
                  <span style={{ fontSize:12, color:i===activePhase ? S.fg : S.mutedFg, fontWeight:i===activePhase?500:400 }}>{p.icon} {p.label}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop:16, display:"flex", gap:8 }}>
              <Btn onClick={() => { setActivePhase(p => Math.max(0,p-1)); setActiveStep(null); }} disabled={activePhase===0} style={{ flex:1, justifyContent:"center", padding:"8px 12px", fontSize:12 }}>← Prev</Btn>
              <Btn primary onClick={handleNext} disabled={activePhase===workflowPhases.length-1} style={{ flex:1, justifyContent:"center", padding:"8px 12px", fontSize:12 }}>Next →</Btn>
            </div>
          </div>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {phase.steps.map((step, i) => (
            <div key={step.n} onClick={() => setActiveStep(activeStep===i ? null : i)}
              style={{ padding:16, borderRadius:10, border:`1px solid ${activeStep===i ? "rgba(3,2,19,0.35)" : S.border}`, background:activeStep===i ? "linear-gradient(135deg,rgba(3,2,19,0.03),transparent)" : S.card, cursor:"pointer", transition:"all 0.15s" }}>
              <div style={{ display:"flex", alignItems:"flex-start", gap:12 }}>
                <div style={{ width:28, height:28, borderRadius:"50%", background:activeStep===i ? S.primary : "rgba(3,2,19,0.07)", display:"flex", alignItems:"center", justifyContent:"center", color:activeStep===i ? S.primaryFg : S.fg, fontWeight:600, fontSize:12, flexShrink:0 }}>{step.n}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:activeStep===i?8:0 }}>
                    <span style={{ fontWeight:500, fontSize:14, color:S.fg }}>{step.title}</span>
                    <span style={{ fontSize:10, padding:"2px 8px", borderRadius:999, background:"rgba(3,2,19,0.07)", color:S.mutedFg }}>{step.tag}</span>
                  </div>
                  {activeStep===i && <p style={{ fontSize:13, color:S.mutedFg, margin:0, lineHeight:1.6 }}>{step.desc}</p>}
                </div>
                <div style={{ color:S.mutedFg, transform:activeStep===i?"rotate(90deg)":"rotate(0deg)", transition:"transform 0.15s", flexShrink:0 }}><IconChevronRight size={14} /></div>
              </div>
            </div>
          ))}
          {activePhase < workflowPhases.length - 1 && (
            <div style={{ padding:14, borderRadius:10, border:`1px dashed ${S.border}`, display:"flex", alignItems:"center", justifyContent:"center", gap:8, color:S.mutedFg, fontSize:13, cursor:"pointer" }} onClick={handleNext}>
              <span>↓</span> Continues to: <strong style={{ color:S.fg }}>{workflowPhases[activePhase+1].label}</strong>
            </div>
          )}
        </div>
      </div>

      <div style={{ marginTop:48, textAlign:"center" }}>
        <p style={{ fontSize:15, color:S.mutedFg, marginBottom:16 }}>Want to see this workflow in action with real AI?</p>
        <Btn primary onClick={() => setActivePage("demo")}><IconMic size={14} /> Try the Live Demo</Btn>
      </div>
    </Section>
  );
}

// ── DEMO PAGE (Voice Agent + AI Chatbot) ─────────────────────────────────────
function DemoPage({ setActivePage }) {
  const [mode, setMode] = useState("chat");

  const [messages, setMessages] = useState([
    { from:"ai", text:"আমি AmanahX AI। আপনার ব্যবসার কথা বলুন। (I am AmanahX AI. Tell me about your business — I can help with pricing, buyers, contracts, and more.)" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const [voiceStatus, setVoiceStatus] = useState("idle");
  const [transcript, setTranscript] = useState("");
  const [voiceMessages, setVoiceMessages] = useState([
    { from:"ai", text:"🎙️ Voice mode active. Press the microphone and speak about your business. I understand both Bangla and English." }
  ]);
  const recognitionRef = useRef(null);
  const transcriptRef = useRef("");
  const voiceEndRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages, loading]);
  useEffect(() => { voiceEndRef.current?.scrollIntoView({ behavior:"smooth" }); }, [voiceMessages]);

  const systemPrompt = `You are AmanahX AI, a smart business assistant for Bangladeshi SME owners — especially in brick kilns, hatcheries, engineering workshops, packaging mills, and processing mills.

You help with: finding buyers, market intelligence, pricing optimization, explaining the AmanahX platform (38 AI modules across 8 phases), escrow payments, contracts, logistics, and business growth.

Respond warmly and concisely (2-4 sentences). When the user writes in Bangla, respond with Bangla text followed by English translation in parentheses. Reference specific AmanahX features when helpful.`;

  const callAPI = async (userText) => {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify({
        model:"claude-sonnet-4-20250514",
        max_tokens:1000,
        system: systemPrompt,
        messages:[{ role:"user", content: userText }]
      })
    });
    const data = await response.json();
    return data.content?.[0]?.text || "I'm having trouble connecting. Please try again.";
  };

  const handleSend = async () => {
    if(!input.trim() || loading) return;
    const text = input.trim();
    setInput("");
    setMessages(prev => [...prev, { from:"user", text }]);
    setLoading(true);
    try {
      const reply = await callAPI(text);
      setMessages(prev => [...prev, { from:"ai", text:reply }]);
    } catch {
      setMessages(prev => [...prev, { from:"ai", text:"Connection error. Please try again." }]);
    }
    setLoading(false);
  };

  const handleKey = (e) => { if(e.key==="Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } };

  const quickPrompts = [
    "আমার ইটের ভাটা আছে, ক্রেতা খুঁজছি",
    "What's the current market rate for bricks?",
    "How does the escrow payment system work?",
    "Help me find buyers in Dhaka",
    "Tell me about contract generation",
    "How can I grow my business internationally?",
  ];

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if(!SpeechRecognition) {
      setVoiceMessages(prev => [...prev, { from:"ai", text:"Speech recognition is not supported in this browser. Please use Chrome or Edge, or switch to Chat mode." }]);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "bn-BD";
    recognitionRef.current = recognition;
    transcriptRef.current = "";

    recognition.onstart = () => { setVoiceStatus("listening"); setTranscript(""); transcriptRef.current = ""; };
    recognition.onresult = (e) => {
      let t = "";
      for(let i = e.resultIndex; i < e.results.length; i++) t += e.results[i][0].transcript;
      setTranscript(t);
      transcriptRef.current = t;
    };
    recognition.onend = async () => {
      setVoiceStatus("processing");
      const finalText = transcriptRef.current || "Hello, tell me about AmanahX";
      setVoiceMessages(prev => [...prev, { from:"user", text:finalText }]);
      setTranscript("");
      try {
        const reply = await callAPI(finalText);
        setVoiceMessages(prev => [...prev, { from:"ai", text:reply }]);
        setVoiceStatus("speaking");
        if(window.speechSynthesis) {
          const englishOnly = reply.replace(/[\u0980-\u09FF\s]+/g, " ").trim();
          const utt = new SpeechSynthesisUtterance(englishOnly);
          utt.lang = "en-US"; utt.rate = 0.95;
          utt.onend = () => setVoiceStatus("idle");
          window.speechSynthesis.speak(utt);
        } else {
          setTimeout(() => setVoiceStatus("idle"), 1000);
        }
      } catch {
        setVoiceMessages(prev => [...prev, { from:"ai", text:"Could not process voice. Please try again." }]);
        setVoiceStatus("idle");
      }
    };
    recognition.onerror = (e) => {
      if(e.error !== "no-speech") setVoiceMessages(prev => [...prev, { from:"ai", text:`Mic error: ${e.error}. Check microphone permissions.` }]);
      setVoiceStatus("idle");
    };
    recognition.start();
  };

  const stopListening = () => { recognitionRef.current?.stop(); };

  const vsMeta = {
    idle:      { label:"Press mic to speak", color:S.mutedFg, bg:"rgba(3,2,19,0.07)", pulse:false },
    listening: { label:"Listening...", color:"#16a34a", bg:"rgba(22,163,74,0.1)", pulse:true },
    processing:{ label:"Processing...", color:"#d97706", bg:"rgba(217,119,6,0.1)", pulse:false },
    speaking:  { label:"Speaking response...", color:"#1d4ed8", bg:"rgba(29,78,216,0.1)", pulse:false },
  };
  const vs = vsMeta[voiceStatus];

  return (
    <div style={{ minHeight:"100vh", background:S.bg, padding:"40px 24px" }}>
      <style>{`
        @keyframes pulse-ring{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.1);opacity:0.7}}
        @keyframes dots{0%,80%,100%{opacity:0.2}40%{opacity:1}}
        .dot1{animation:dots 1.4s infinite;animation-delay:0s}
        .dot2{animation:dots 1.4s infinite;animation-delay:0.2s}
        .dot3{animation:dots 1.4s infinite;animation-delay:0.4s}
      `}</style>
      <div style={{ maxWidth:720, margin:"0 auto" }}>
        <button onClick={() => setActivePage("home")} style={{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none", cursor:"pointer", color:S.mutedFg, fontFamily:"inherit", fontSize:14, marginBottom:24, padding:0 }}>
          <IconArrowLeft size={16} /> Back
        </button>

        <div style={{ textAlign:"center", marginBottom:32 }}>
          <Pill style={{ marginBottom:16 }}><IconSparkles size={14} /> AI-Powered Live Demo</Pill>
          <h1 style={{ fontSize:32, fontWeight:500, margin:"0 0 10px", color:S.fg }}>Experience AmanahX AI</h1>
          <p style={{ fontSize:15, color:S.mutedFg }}>Chat or talk with your AI business assistant — powered by real AI</p>
        </div>

        <div style={{ display:"flex", background:S.muted, borderRadius:10, padding:4, marginBottom:24 }}>
          {[
            { id:"chat", label:"💬 AI Chatbot", desc:"Type your questions" },
            { id:"voice", label:"🎙️ Voice Agent", desc:"Speak naturally" }
          ].map(m => (
            <button key={m.id} onClick={() => setMode(m.id)}
              style={{ flex:1, padding:"12px 16px", border:"none", borderRadius:8, cursor:"pointer", fontFamily:"inherit", background:mode===m.id ? S.primary : "transparent", color:mode===m.id ? S.primaryFg : S.mutedFg, transition:"all 0.15s", textAlign:"center" }}>
              <div style={{ fontWeight:500, fontSize:14 }}>{m.label}</div>
              <div style={{ fontSize:11, opacity:0.7, marginTop:2 }}>{m.desc}</div>
            </button>
          ))}
        </div>

        {mode === "chat" && (
          <div>
            <Card style={{ marginBottom:16 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20, paddingBottom:16, borderBottom:`1px solid ${S.border}` }}>
                <div style={{ width:36, height:36, borderRadius:8, background:"linear-gradient(135deg,#030213,#444)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff" }}><IconSparkles size={16} /></div>
                <div>
                  <div style={{ fontSize:14, fontWeight:500, color:S.fg }}>AmanahX AI Assistant</div>
                  <div style={{ fontSize:12, color:S.mutedFg }}>Real AI · Bangla + English</div>
                </div>
                <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:6, fontSize:12, color:"#16a34a" }}>
                  <div style={{ width:6, height:6, borderRadius:"50%", background:"#16a34a" }} /> Online
                </div>
                <button onClick={() => setMessages([{ from:"ai", text:"আমি AmanahX AI। আপনার ব্যবসার কথা বলুন। (I am AmanahX AI. Tell me about your business.)" }])} style={{ background:"none", border:"none", cursor:"pointer", color:S.mutedFg, padding:4 }} title="Reset chat">↺</button>
              </div>

              <div style={{ minHeight:300, maxHeight:400, overflowY:"auto", display:"flex", flexDirection:"column", gap:12, marginBottom:16 }}>
                {messages.map((m,i) => (
                  <div key={i} style={{ display:"flex", justifyContent:m.from==="user"?"flex-end":"flex-start", alignItems:"flex-end", gap:8 }}>
                    {m.from==="ai" && <div style={{ width:28, height:28, borderRadius:6, background:"linear-gradient(135deg,#030213,#444)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", flexShrink:0 }}><IconSparkles size={12} /></div>}
                    <div style={{ maxWidth:"75%", padding:"10px 14px", borderRadius:m.from==="user"?"12px 12px 4px 12px":"12px 12px 12px 4px", fontSize:14, lineHeight:1.6, background:m.from==="user" ? S.primary : S.muted, color:m.from==="user" ? S.primaryFg : S.fg }}>
                      {m.text}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div style={{ display:"flex", alignItems:"flex-end", gap:8 }}>
                    <div style={{ width:28, height:28, borderRadius:6, background:"linear-gradient(135deg,#030213,#444)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", flexShrink:0 }}><IconSparkles size={12} /></div>
                    <div style={{ padding:"12px 16px", borderRadius:"12px 12px 12px 4px", background:S.muted, display:"flex", gap:4, alignItems:"center" }}>
                      <span className="dot1" style={{ width:6, height:6, borderRadius:"50%", background:S.mutedFg, display:"inline-block" }} />
                      <span className="dot2" style={{ width:6, height:6, borderRadius:"50%", background:S.mutedFg, display:"inline-block" }} />
                      <span className="dot3" style={{ width:6, height:6, borderRadius:"50%", background:S.mutedFg, display:"inline-block" }} />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div style={{ display:"flex", gap:8, alignItems:"flex-end" }}>
                <textarea ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey}
                  placeholder="Ask about pricing, buyers, contracts, payments... (Bangla or English)" rows={2}
                  style={{ flex:1, padding:"10px 14px", borderRadius:8, border:`1px solid ${S.border}`, fontSize:13, fontFamily:"inherit", outline:"none", resize:"none", boxSizing:"border-box", color:S.fg }} />
                <Btn primary onClick={handleSend} disabled={!input.trim() || loading} style={{ flexShrink:0, padding:"10px 16px", alignSelf:"flex-end" }}>
                  ➤
                </Btn>
              </div>
            </Card>

            <div style={{ marginBottom:8 }}>
              <div style={{ fontSize:12, color:S.mutedFg, marginBottom:10 }}>Quick questions to try:</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                {quickPrompts.map((q,i) => (
                  <button key={i} onClick={() => { setInput(q); inputRef.current?.focus(); }}
                    style={{ padding:"6px 12px", borderRadius:999, border:`1px solid ${S.border}`, background:S.bg, color:S.mutedFg, cursor:"pointer", fontSize:12, fontFamily:"inherit" }}>
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {mode === "voice" && (
          <div>
            <Card style={{ marginBottom:16 }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20, paddingBottom:16, borderBottom:`1px solid ${S.border}` }}>
                <div style={{ width:36, height:36, borderRadius:8, background:"linear-gradient(135deg,#030213,#444)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff" }}><IconMic size={16} /></div>
                <div>
                  <div style={{ fontSize:14, fontWeight:500, color:S.fg }}>AmanahX Voice Agent</div>
                  <div style={{ fontSize:12, color:S.mutedFg }}>Speech Recognition · Bangla + English</div>
                </div>
                <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:6, fontSize:12, color:vs.color }}>
                  <div style={{ width:6, height:6, borderRadius:"50%", background:vs.color, animation:vs.pulse?"pulse-ring 1s infinite":"none" }} /> {vs.label}
                </div>
              </div>

              <div style={{ minHeight:240, maxHeight:320, overflowY:"auto", display:"flex", flexDirection:"column", gap:12, marginBottom:20 }}>
                {voiceMessages.map((m,i) => (
                  <div key={i} style={{ display:"flex", justifyContent:m.from==="user"?"flex-end":"flex-start", alignItems:"flex-end", gap:8 }}>
                    {m.from==="ai" && <div style={{ width:28, height:28, borderRadius:6, background:"linear-gradient(135deg,#030213,#444)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", flexShrink:0 }}>🔊</div>}
                    <div style={{ maxWidth:"75%", padding:"10px 14px", borderRadius:m.from==="user"?"12px 12px 4px 12px":"12px 12px 12px 4px", fontSize:14, lineHeight:1.6, background:m.from==="user" ? S.primary : S.muted, color:m.from==="user" ? S.primaryFg : S.fg }}>
                      {m.text}
                    </div>
                  </div>
                ))}
                <div ref={voiceEndRef} />
              </div>

              {transcript && (
                <div style={{ padding:"10px 14px", borderRadius:8, border:`1px dashed ${S.border}`, background:S.accent, fontSize:13, color:S.mutedFg, marginBottom:16 }}>
                  <span style={{ fontSize:11 }}>Hearing: </span>{transcript}
                </div>
              )}

              <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:16, paddingTop:8, paddingBottom:8 }}>
                <button
                  onClick={voiceStatus==="listening" ? stopListening : (voiceStatus==="idle" ? startListening : undefined)}
                  disabled={voiceStatus==="processing" || voiceStatus==="speaking"}
                  style={{ width:72, height:72, borderRadius:"50%", border:"none", cursor:voiceStatus==="processing"||voiceStatus==="speaking"?"not-allowed":"pointer", background:vs.bg, color:vs.color, display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s", animation:vs.pulse?"pulse-ring 1.2s infinite":"none", outline:`2px solid ${vs.color}`, outlineOffset:4, fontSize:28 }}>
                  {voiceStatus==="listening" ? "⏹" : "🎙"}
                </button>
                <div style={{ fontSize:13, color:vs.color, fontWeight:500 }}>{vs.label}</div>
                <div style={{ fontSize:12, color:S.mutedFg, textAlign:"center", maxWidth:340 }}>
                  {voiceStatus==="idle" && "Press mic, speak your question, then AI will respond"}
                  {voiceStatus==="listening" && "Listening — press stop when done speaking"}
                  {voiceStatus==="processing" && "AmanahX AI is thinking..."}
                  {voiceStatus==="speaking" && "Playing response — you can speak again after it finishes"}
                </div>
              </div>
            </Card>

            <Card style={{ background:S.accent }}>
              <div style={{ fontSize:13, fontWeight:500, color:S.fg, marginBottom:10 }}>🎙️ Voice Agent Tips</div>
              <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                {["Speak clearly: 'I have a brick kiln, I need buyers'","Ask pricing: 'What is the current market price for bricks?'","Request leads: 'Help me find buyers in Chittagong'","Ask about features: 'How does the escrow system work?'"].map((t,i) => <Dot key={i} style={{ fontSize:12 }}>{t}</Dot>)}
              </div>
              <div style={{ marginTop:12, padding:10, borderRadius:8, background:"rgba(3,2,19,0.06)", fontSize:12, color:S.mutedFg }}>
                ℹ️ Speech recognition works best in Chrome or Edge. Bangla recognition requires Google Chrome with internet.
              </div>
            </Card>
          </div>
        )}

        <div style={{ textAlign:"center", marginTop:24 }}>
          <p style={{ fontSize:14, color:S.mutedFg, marginBottom:16 }}>Ready to experience the full platform?</p>
          <Btn primary onClick={() => setActivePage("waitlist")}>Join the Waitlist <IconChevronRight size={14} /></Btn>
        </div>
      </div>
    </div>
  );
}

// ── CONTACT PAGE ──────────────────────────────────────────────────────────
function ContactPage({ setActivePage }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", message:"" });

  return (
    <div style={{ minHeight:"100vh", background:S.bg, padding:"40px 24px" }}>
      <div style={{ maxWidth:520, margin:"0 auto" }}>
        <button onClick={() => setActivePage("home")} style={{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none", cursor:"pointer", color:S.mutedFg, fontFamily:"inherit", fontSize:14, marginBottom:32, padding:0 }}>
          <IconArrowLeft size={16} /> Back
        </button>
        <div style={{ textAlign:"center", marginBottom:40 }}>
          <h1 style={{ fontSize:32, fontWeight:500, margin:"0 0 10px", color:S.fg }}>Contact Us</h1>
          <p style={{ fontSize:16, color:S.mutedFg }}>We'd love to hear from you</p>
        </div>
        {sent ? (
          <Card style={{ textAlign:"center" }}>
            <div style={{ fontSize:48, marginBottom:16 }}>✉️</div>
            <h3 style={{ fontSize:22, fontWeight:500, margin:"0 0 10px", color:S.fg }}>Message sent!</h3>
            <p style={{ color:S.mutedFg, marginBottom:24 }}>We'll get back to you within 24 hours.</p>
            <Btn onClick={() => setActivePage("home")}><IconArrowLeft size={16} /> Back to Home</Btn>
          </Card>
        ) : (
          <Card>
            <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
              <div>
                <label style={{ display:"block", fontSize:13, fontWeight:500, color:S.fg, marginBottom:6 }}>Name</label>
                <input value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Your name"
                  style={{ width:"100%", padding:"10px 14px", borderRadius:8, border:`1px solid ${S.border}`, fontSize:14, fontFamily:"inherit", outline:"none", boxSizing:"border-box", color:S.fg }} />
              </div>
              <div>
                <label style={{ display:"block", fontSize:13, fontWeight:500, color:S.fg, marginBottom:6 }}>Email</label>
                <input value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="your@email.com"
                  style={{ width:"100%", padding:"10px 14px", borderRadius:8, border:`1px solid ${S.border}`, fontSize:14, fontFamily:"inherit", outline:"none", boxSizing:"border-box", color:S.fg }} />
              </div>
              <div>
                <label style={{ display:"block", fontSize:13, fontWeight:500, color:S.fg, marginBottom:6 }}>Message</label>
                <textarea value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="How can we help?" rows={5}
                  style={{ width:"100%", padding:"10px 14px", borderRadius:8, border:`1px solid ${S.border}`, fontSize:14, fontFamily:"inherit", outline:"none", resize:"vertical", boxSizing:"border-box", color:S.fg }} />
              </div>
              <Btn primary onClick={() => { if(form.name && form.email) setSent(true); }} style={{ justifyContent:"center" }}>
                Send Message <IconMail size={14} />
              </Btn>
              <div style={{ textAlign:"center", fontSize:13, color:S.mutedFg }}>
                Or email directly: <a href="mailto:tamannaislam20260701@gmail.com" style={{ color:S.fg }}>tamannaislam20260701@gmail.com</a>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

// ── APP ROOT ──────────────────────────────────────────────────────────────
export default function App() {
  const [activePage, setActivePage] = useState("home");

  if(activePage === "waitlist") return <WaitlistPage setActivePage={setActivePage} />;
  if(activePage === "demo") return <DemoPage setActivePage={setActivePage} />;
  if(activePage === "contact") return <ContactPage setActivePage={setActivePage} />;

  return (
    <div style={{ fontFamily:"-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", background:S.bg, color:S.fg }}>
      <style>{`* { box-sizing: border-box; } @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
      <Navigation activePage={activePage} setActivePage={setActivePage} />
      <Hero setActivePage={setActivePage} />
      <FounderLetter />
      <Problem />
      <WhyNow />
      <Solution />
      <Features />
      <AIWorkforce />
      <Market />
      <Revenue />
      <Competition />
      <Roadmap />
      <Team />
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
