"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AWS_VALIDATION, AWS_VERIFY_URL, AwsCert, DataCampCert } from "./certs";

const ORANGE = "oklch(0.74 0.16 50)";
const FLAME = "oklch(0.7 0.19 45)";
const EASE = "cubic-bezier(.16,1,.3,1)";
const EMAIL = "ashikashrestha209@gmail.com";

const lucide = (n: string) => `https://unpkg.com/lucide-static@0.460.0/icons/${n}.svg`;

function Icon({ name, size, color }: { name: string; size: number; color: string }) {
  return <span className="icon" style={{ width: size, height: size, background: color, "--icon": `url(${lucide(name)})` } as CSSProperties} />;
}

// role="button" props that also respond to Enter / Space
const pressable = (fn: () => void) => ({
  role: "button",
  tabIndex: 0,
  onKeyDown: (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fn();
    }
  },
});

const NAV = [
  { id: "top", label: "Home", icon: "house" },
  { id: "projects", label: "Projects", icon: "folder-open" },
  { id: "experience", label: "Experience", icon: "briefcase" },
  { id: "certifications", label: "Certifications", icon: "award" },
  { id: "contact", label: "Contact", icon: "mail" },
];

const SOCIALS = [
  { href: "https://github.com/AshikaSth", label: "GitHub", icon: "github" },
  { href: "https://linkedin.com/in/ashika-shrestha", label: "LinkedIn", icon: "linkedin" },
  { href: `mailto:${EMAIL}`, label: "Email", icon: "mail" },
  { href: "https://ashika-shrestha.vercel.app", label: "Website", icon: "globe" },
];

const STATS = [
  { n: 2, prefix: "+", label: ["Years of", "experience"] },
  { n: 7, prefix: "+", label: ["Apps", "shipped"] },
  { n: 5, prefix: "", label: ["Cloud & AI", "certificates"] },
];

const PROJECTS = [
  {
    name: "GoalPulse",
    // no public GoalPulse repo yet; falls back to the profile
    repo: "https://github.com/AshikaSth",
    // covers render as a CSS background, so a missing file just shows the plain card
    cover: "/assets/projects/goalpulse.jpg",
    kind: "Event-driven website",
    desc: "Event-driven Rails backend with audit logging through AWS SQS and background jobs on Sidekiq, containerized with Docker and run locally against LocalStack.",
    tags: ["Ruby on Rails", "Sidekiq", "AWS SQS", "Docker", "LocalStack"],
  },
  {
    name: "Bill Splitter",
    repo: "https://github.com/AshikaSth/Vibhaajan",
    cover: "/assets/projects/bill-splitter.jpg",
    kind: "Expense-sharing website",
    desc: "DRF API for authentication, groups, invites, expenses and settlements, with a Next.js and TypeScript frontend. JWT authentication in secure cookies and input validated with Zod.",
    tags: ["Django", "DRF", "Next.js", "TypeScript", "Zod", "JWT"],
  },
  {
    name: "Weather Scraper",
    repo: "https://github.com/AshikaSth/Weather_scraping",
    cover: "/assets/projects/weather-scraper.jpg",
    kind: "Weather analytics website",
    desc: "Automated weather data collection with Selenium and Celery, processed with Pandas and visualized as time-series charts in Chart.js.",
    tags: ["Python", "Selenium", "Celery", "Pandas", "Chart.js", "Docker"],
  },
];

const JOBS = [
  { company: "ODIN Mortgage & Tax", role: "Software Engineer", dates: "Oct 2026 – Present", now: true, desc: "Started October 2026.", tags: [] },
  {
    company: "Cloco Nepal",
    role: "Software Developer",
    dates: "Sept 2025 – Sept 2026",
    desc: "REST API integrations for a Rails and Vue.js reservation system on AWS Lambda and SQS. Resolved a production SQS payload issue and added i18n for multi-country expansion.",
    tags: ["Rails", "Vue.js", "Python", "Lambda", "SQS", "CloudWatch", "i18n"],
  },
  {
    company: "Cloco Nepal",
    role: "Software Fellow",
    dates: "Jun 2025 – Aug 2025",
    desc: "Four full-stack apps with Django REST Framework and React/Next.js/TypeScript, with OAuth-style auth, bcrypt and Zod validation.",
    tags: ["Django", "DRF", "React", "Next.js", "TypeScript", "Zod"],
  },
  {
    company: "Uranus Tech",
    role: "Database & .NET Support",
    dates: "Jan 2025 – May 2025",
    desc: "Resolved database and application issues for finance-sector clients on Core Banking Software.",
    tags: [".NET", "SQL Server", "Core Banking"],
  },
  {
    company: "Spiralogics International",
    role: ".NET Developer Intern",
    dates: "Oct 2024 – Dec 2024",
    desc: "Feature Flag Management app in .NET 8 / ASP.NET Core MVC with Clean Architecture.",
    tags: [".NET 8", "ASP.NET Core MVC", "Clean Architecture"],
  },
];

const certImg = (src: string, alt: string) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt={alt} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", background: "#fff" }} />
);

const CERTS: {
  issuer: string; title: string; code?: string; issued: string; logo: string;
  meta: string; link?: string; linkLabel?: string; copy?: string; view: ReactNode;
}[] = [
  {
    issuer: "Amazon Web Services", title: "AWS Certified Solutions Architect – Associate", code: "SAA-C03", issued: "Issued July 2026",
    logo: "/assets/aws.svg",
    meta: "Amazon Web Services · SAA-C03 · Issued July 12, 2026 · Expires July 12, 2029",
    link: AWS_VERIFY_URL, linkLabel: "Verify on AWS", copy: AWS_VALIDATION, view: <AwsCert />,
  },
  {
    issuer: "Google Cloud · Coursera", title: "Introduction to Generative AI", issued: "Issued Aug 2023",
    logo: "https://cdn.simpleicons.org/googlecloud/ffffff", meta: "Google Cloud via Coursera · Aug 12, 2023",
    link: "https://www.coursera.org/account/accomplishments/verify/SEVDHJMK5WYK", linkLabel: "Verify on Coursera",
    view: certImg("/assets/cert-genai.jpg", "Introduction to Generative AI certificate"),
  },
  {
    issuer: "Google Cloud · Coursera", title: "Introduction to Responsible AI", issued: "Issued Aug 2023",
    logo: "https://cdn.simpleicons.org/googlecloud/ffffff", meta: "Google Cloud via Coursera · Aug 13, 2023",
    link: "https://www.coursera.org/account/accomplishments/verify/Y24WJD6BMBNY", linkLabel: "Verify on Coursera",
    view: certImg("/assets/cert-rai.jpg", "Introduction to Responsible AI certificate"),
  },
  {
    issuer: "DataCamp", title: "Understanding Cloud Computing", issued: "Issued Apr 2024",
    logo: "https://cdn.simpleicons.org/datacamp/ffffff", meta: "DataCamp · April 2024",
    view: <DataCampCert date="Apr 2024" course="Understanding Cloud Computing" completed="Completed April 2024" />,
  },
  {
    issuer: "DataCamp", title: "Introduction to Python", issued: "Issued Sept 2023",
    logo: "https://cdn.simpleicons.org/datacamp/ffffff", meta: "DataCamp · September 2023",
    view: <DataCampCert date="Sept 2023" course="Introduction to Python" completed="Completed September 2023" />,
  },
];

const INTRO_MS = 2200;

/* ---------- DOM effects ported from the design runtime ---------- */

function syncTimeline(el: HTMLElement | null) {
  if (!el) return;
  const fill = el.querySelector<HTMLElement>("[data-tl-fill]")!;
  const r = el.getBoundingClientRect();
  const mark = window.innerHeight * 0.62;
  fill.style.height = Math.max(0, Math.min(r.height - 66, mark - r.top - 33)) + "px";
  el.querySelectorAll<HTMLElement>("[data-tl-dot]").forEach((d) => {
    const on = d.getBoundingClientRect().top + 8 < mark;
    d.style.background = on ? ORANGE : "#0e0e0e";
    d.style.borderColor = on ? ORANGE : "#3a3a38";
  });
}

// Fade/rise section content in on scroll, and count up the hero stats once the intro is gone.
function setupReveal(): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  type El = HTMLElement & { _t?: string };
  const items: El[] = [];
  document.querySelectorAll("main section[id]").forEach((sec) => {
    Array.from(sec.children).forEach((c) => {
      if (c.tagName === "H2") { items.push(c as El); (c as El).dataset.rd = "0"; return; }
      Array.from(c.children)
        .filter((k) => k.getAttribute("aria-hidden") !== "true")
        .forEach((k, i) => { items.push(k as El); (k as El).dataset.rd = String(i + 1); });
    });
  });
  const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
  const inView = (el: Element) => { const r = el.getBoundingClientRect(); return r.top < window.innerHeight * 0.92 && r.bottom > 0; };
  const reveal = (el: El) => {
    const d = Math.min(+(el.dataset.rd || 0), 8) * 80;
    el.style.transition = `opacity .7s ease ${d}ms, transform 1s ${EASE} ${d}ms`;
    el.style.opacity = "1";
    el.style.transform = "";
    setTimeout(() => { el.style.transition = el._t || ""; }, 1000 + d);
  };
  const hide = (el: El) => { el.style.transition = "none"; el.style.opacity = "0"; el.style.transform = "translateY(48px)"; };
  const timers: ReturnType<typeof setInterval>[] = [];
  const count = (el: HTMLElement) => {
    const n = +el.dataset.count!, p = el.dataset.prefix || "", t0 = performance.now() + 150;
    const iv = setInterval(() => {
      const k = Math.max(0, Math.min(1, (performance.now() - t0) / 1600));
      el.textContent = p + Math.round(n * (1 - Math.pow(1 - k, 3)));
      if (k >= 1) clearInterval(iv);
    }, 40);
    timers.push(iv);
  };

  items.forEach((el) => { el._t = el.style.transition; });
  let pending = items.filter((el) => !inView(el));
  pending.forEach(hide);
  let pendingC = counters.slice();
  counters.forEach((el) => { el.textContent = (el.dataset.prefix || "") + "0"; });
  let countReady = false;

  const check = () => {
    pending = pending.filter((el) => { if (inView(el)) { reveal(el); return false; } return true; });
    items.forEach((el) => { if (!pending.includes(el) && el.getBoundingClientRect().top > window.innerHeight + 40) { hide(el); pending.push(el); } });
    if (countReady) pendingC = pendingC.filter((el) => { if (inView(el)) { count(el); return false; } return true; });
  };
  const t = setTimeout(() => { countReady = true; check(); }, INTRO_MS + 50);
  window.addEventListener("scroll", check, { passive: true });
  window.addEventListener("resize", check);
  check();
  return () => {
    clearTimeout(t);
    timers.forEach(clearInterval);
    window.removeEventListener("scroll", check);
    window.removeEventListener("resize", check);
  };
}

// "Dot + ring" cursor: dot follows the pointer, ring trails and grows over interactive elements.
function setupCursor(): () => void {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const css = document.createElement("style");
  css.textContent = "*{cursor:none!important}";
  const base = "position:fixed;left:0;top:0;pointer-events:none;z-index:2000;border-radius:50%;box-sizing:border-box;will-change:transform;";
  const grow = `width .35s ${EASE},height .35s ${EASE},margin .35s ${EASE}`;
  const ring = document.createElement("div"), dot = document.createElement("div");
  ring.style.cssText = base + `border:1.5px solid rgba(242,242,240,0.55);transition:${grow},border-color .3s,background .3s,opacity .25s`;
  dot.style.cssText = base + `width:5px;height:5px;margin:-2.5px 0 0 -2.5px;background:${ORANGE};transition:${grow},opacity .2s`;
  document.head.appendChild(css);
  document.body.append(ring, dot);

  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, shown = false, sc = 1;
  const setSize = (s: number) => { ring.style.width = ring.style.height = s + "px"; ring.style.margin = `${-s / 2}px 0 0 ${-s / 2}px`; };
  const vis = (v: string) => { ring.style.opacity = dot.style.opacity = v; };
  const move = (e: MouseEvent) => {
    mx = e.clientX; my = e.clientY;
    if (!shown) { shown = true; rx = mx; ry = my; vis("1"); }
    const link = (e.target as Element)?.closest?.('a,button,[role="button"],input,textarea,label');
    setSize(link ? 52 : 36);
    ring.style.borderColor = link ? ORANGE : "rgba(242,242,240,0.55)";
    ring.style.background = link ? "rgba(242,112,61,0.12)" : "transparent";
  };
  const down = () => { sc = 0.85; }, up = () => { sc = 1; };
  const leave = () => { shown = false; vis("0"); };
  let raf = 0;
  const loop = () => {
    rx += (mx - rx) * 0.11; ry += (my - ry) * 0.11;
    ring.style.transform = `translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px) scale(${sc})`;
    dot.style.transform = `translate(${mx}px,${my}px)`;
    raf = requestAnimationFrame(loop);
  };
  setSize(36);
  vis("0");
  window.addEventListener("mousemove", move, { passive: true });
  window.addEventListener("mousedown", down);
  window.addEventListener("mouseup", up);
  document.addEventListener("mouseleave", leave);
  raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("mousemove", move);
    window.removeEventListener("mousedown", down);
    window.removeEventListener("mouseup", up);
    document.removeEventListener("mouseleave", leave);
    css.remove(); ring.remove(); dot.remove();
  };
}

/* ---------- page ---------- */

export default function Home() {
  const [intro, setIntro] = useState(true);
  const [active, setActive] = useState(0);
  const [openJob, setOpenJob] = useState<number | null>(null);
  const [proj, setProj] = useState<{ i: number; l: number; r: number } | null>(null);
  const [cert, setCert] = useState<number | null>(null);
  const [copiedFor, setCopiedFor] = useState<number | null>(null);
  const hoverOK = useRef(true);
  const tlRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    hoverOK.current = window.matchMedia("(hover: hover)").matches;
    const introT = setTimeout(() => setIntro(false), INTRO_MS);

    const onScroll = () => {
      let a = 0;
      NAV.forEach(({ id }, i) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) a = i; });
      setActive(a);
      syncTimeline(tlRef.current);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setCert(null); };
    // touch: tapping outside an open project closes it
    const onDocClick = (e: MouseEvent) => {
      if (!hoverOK.current && !(e.target as Element).closest('#projects [role="button"]')) setProj(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onDocClick);
    onScroll();
    const tlT = setTimeout(() => syncTimeline(tlRef.current), 600);
    const offReveal = setupReveal();
    const offCursor = setupCursor();
    return () => {
      clearTimeout(introT); clearTimeout(tlT);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDocClick);
      offReveal(); offCursor();
    };
  }, []);

  useEffect(() => syncTimeline(tlRef.current), [openJob]);

  // Expanded project card grows sideways into its neighbours, up to 220px total.
  const openProj = (i: number, wrap: HTMLElement) => {
    const g = wrap.parentElement!.getBoundingClientRect(), b = wrap.getBoundingClientRect();
    const sl = Math.max(0, b.left - g.left), sr = Math.max(0, g.right - b.right), G = Math.min(220, sl + sr);
    let l = Math.min(sl, G / 2);
    const r = Math.min(sr, G - l);
    l = Math.min(sl, G - r);
    setProj({ i, l: Math.round(l), r: Math.round(r) });
  };
  const toggleProj = (i: number, wrap: HTMLElement) => {
    if (hoverOK.current) return;
    if (proj?.i === i) setProj(null);
    else openProj(i, wrap);
  };
  const toggleJob = (i: number) => setOpenJob((o) => (o === i && !hoverOK.current ? null : i));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(body)}`;
  };

  const cc = cert != null ? CERTS[cert] : null;
  let letter = 0;

  return (
    <>
      {intro && (
        <div id="intro" style={{ position: "fixed", inset: 0, zIndex: 1000, background: "#0e0e0e", color: "#f2f2f0", overflow: "hidden", animation: `introLift .7s cubic-bezier(.76,0,.24,1) 1.4s forwards` }}>
          <div style={{ position: "absolute", top: 28, left: "4vw", right: "4vw", display: "flex", flexDirection: "column", gap: 12, fontSize: 11, letterSpacing: "0.12em", textTransform: "uppercase", animation: `introFade .5s ${EASE} .05s both` }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
              <span>Ashika Shrestha</span>
              <span style={{ color: "#a3a39e" }}>Software Engineer at ODIN Mortgage &amp; Tax</span>
              <span>Portfolio 2026</span>
            </div>
            <span style={{ height: 1, background: "#f2f2f0", transformOrigin: "left", animation: `introLine .6s ${EASE} .05s both` }} />
          </div>
          <div style={{ position: "absolute", left: "4vw", right: "4vw", top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 20 }}>
            <h1 style={{ margin: 0, fontFamily: "var(--f-anton), Impact, 'Arial Narrow', sans-serif", fontWeight: 400, fontSize: "min(13.2vw,240px)", lineHeight: 0.92, textTransform: "uppercase", display: "flex", flexWrap: "wrap", justifyContent: "space-between", columnGap: "0.22em" }}>
              {["Ashika", "Shrestha"].map((word) => (
                <span key={word} style={{ display: "inline-flex", overflow: "hidden", paddingBottom: "0.04em" }}>
                  {[...word].map((ch, j) => (
                    <span key={j} style={{ display: "inline-block", animation: `introRise .65s ${EASE} ${(0.1 + 0.035 * letter++).toFixed(3)}s both` }}>{ch}</span>
                  ))}
                </span>
              ))}
            </h1>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 13, color: "#a3a39e", animation: `introFade .45s ${EASE} .55s both` }}>
              <span>Full-stack software engineer</span>
              <span>Kathmandu, Nepal</span>
            </div>
          </div>
          <button type="button" className="btn-ghost" onClick={() => setIntro(false)} style={{ position: "absolute", right: 24, bottom: 24, padding: "10px 18px", border: "1px solid rgba(255,255,255,0.25)", borderRadius: 999, background: "rgba(14,14,14,0.6)", color: "#f2f2f0", fontFamily: "inherit", fontSize: 13, cursor: "pointer" }}>
            Skip intro
          </button>
        </div>
      )}

      {cc && (
        <div onClick={() => setCert(null)} style={{ position: "fixed", inset: 0, zIndex: 900, background: "rgba(8,8,8,0.82)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <div role="dialog" aria-modal="true" aria-label={cc.title} onClick={(e) => e.stopPropagation()} style={{ width: "min(980px,100%)", maxHeight: "100%", overflow: "auto", display: "flex", flexDirection: "column", gap: 16, background: "#151515", border: "1px solid #2a2a2a", borderRadius: 20, padding: 20, boxSizing: "border-box" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontSize: 20, fontWeight: 600 }}>{cc.title}</span>
                <span style={{ fontSize: 14, color: "#a3a39e" }}>{cc.meta}</span>
              </div>
              <button type="button" className="icon-btn" autoFocus onClick={() => setCert(null)} aria-label="Close" style={{ width: 40, height: 40, flex: "none", borderRadius: 10, border: "1px solid #2a2a2a", background: "#1b1b1b", color: "#f2f2f0", fontSize: 20, lineHeight: 1, cursor: "pointer" }}>×</button>
            </div>
            <div style={{ position: "relative", alignSelf: "center", width: "min(100%, calc(68vh * 1.414))", aspectRatio: "1.414", borderRadius: 10, overflow: "hidden", background: "#fff" }}>
              {cc.view}
            </div>
            {cc.link && (
              <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                {cc.copy && (
                  <span aria-live="polite" style={{ fontSize: 14, color: "#a3a39e" }}>
                    {copiedFor === cert ? "Validation number copied. Paste it on the AWS page and press Verify." : "Copies the validation number for you to paste on AWS."}
                  </span>
                )}
                <a href={cc.link} target="_blank" rel="noopener" className="btn-primary" onClick={() => { if (cc.copy) { navigator.clipboard?.writeText(cc.copy); setCopiedFor(cert); } }} style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 18px", fontSize: 15 }}>
                  {cc.linkLabel} <span>↗</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "32px 24px 96px", display: "flex", flexDirection: "column", gap: 48 }}>
        <nav style={{ position: "sticky", top: 16, zIndex: 50, alignSelf: "center", display: "flex", gap: 4, padding: 6, background: "rgba(24,24,24,0.82)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", boxShadow: "0 8px 24px rgba(0,0,0,0.35)", border: "1px solid #242424", borderRadius: 14, fontSize: 14, flexWrap: "wrap", justifyContent: "center" }}>
          <span aria-hidden="true" style={{ position: "absolute", top: 6, left: 6 + active * 48, width: 44, height: 44, borderRadius: 10, background: "#2a2a2a", boxShadow: "inset 0 0 0 1px #343434", transition: `left .45s ${EASE}` }} />
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} aria-label={n.label} className="nav-btn">
              <Icon name={n.icon} size={20} color="rgba(242,242,240,0.85)" />
              <span role="tooltip" className="tip">{n.label}</span>
            </a>
          ))}
        </nav>

        <div id="top" className="layout">
          <aside className="profile" style={{ width: "100%", justifySelf: "center", boxSizing: "border-box", background: "#fff", color: "#151515", borderRadius: 24, padding: "28px 28px 32px", display: "flex", flexDirection: "column", alignItems: "center", gap: 24, textAlign: "center", overflow: "hidden", isolation: "isolate", fontFamily: "var(--f-poppins), sans-serif" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/ashika-cutout.png" alt="Ashika Shrestha" style={{ width: "86%", aspectRatio: "240/284", objectFit: "cover", objectPosition: "center 75%", borderRadius: 16, background: "#efeeea", display: "block" }} />
            <svg width="240" height="110" viewBox="0 0 240 110" aria-hidden="true" style={{ position: "absolute", left: 0, top: 0, zIndex: 2, pointerEvents: "none", overflow: "visible" }}>
              <path d="M-4 26 Q 104 158 206 -4" fill="none" stroke={FLAME} strokeWidth="3" strokeDasharray="10 8" strokeLinecap="round" style={{ animation: "dashFlow 1.8s linear infinite" }} />
            </svg>
            <h1 style={{ margin: 0, fontSize: 32, fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1.1 }}>Ashika Shrestha</h1>
            <div style={{ alignSelf: "flex-start", marginLeft: "32%", marginBottom: 20, position: "relative", width: 36, height: 36 }}>
              <svg width="200" height="100" viewBox="0 0 200 100" aria-hidden="true" style={{ position: "absolute", left: -170, top: 0, pointerEvents: "none", overflow: "visible" }}>
                <path d="M188 18 Q 150 70 -80 76" fill="none" stroke={FLAME} strokeWidth="3" strokeDasharray="10 8" strokeLinecap="round" style={{ animation: "dashFlow 1.8s linear infinite" }} />
              </svg>
              <span style={{ position: "relative", width: 36, height: 36, borderRadius: "50%", background: FLAME, display: "flex", alignItems: "center", justifyContent: "center", animation: "badgePulse 2.4s ease-out infinite" }}>
                <Icon name="flame" size={18} color="#fff" />
              </span>
            </div>
            <p style={{ margin: 0, position: "relative", fontSize: 16, lineHeight: 1.45, color: "#6b6b68", textWrap: "pretty", maxWidth: 260 }}>
              Full-stack software engineer at ODIN Mortgage &amp; Tax, based in Kathmandu.
            </p>
            <div style={{ display: "flex", gap: 6 }}>
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} title={s.label} aria-label={s.label} className="social">
                  <Icon name={s.icon} size={24} color={FLAME} />
                </a>
              ))}
            </div>
          </aside>

          <main style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 96 }}>
            <section style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <h2 style={{ margin: 0, fontFamily: "var(--f-archivo), sans-serif", fontWeight: 900, fontSize: "clamp(56px,8.4vw,104px)", lineHeight: 0.9, letterSpacing: "-0.02em", textTransform: "uppercase", display: "flex", flexDirection: "column" }}>
                <span>Software</span>
                <span className="liquid">Engineer</span>
              </h2>
              <p style={{ margin: 0, fontSize: 18, lineHeight: 1.65, color: "#a3a39e", maxWidth: 560, textWrap: "pretty" }}>
                Full-stack engineer with two years of production experience in React, TypeScript and Django, alongside Ruby on Rails and .NET. AWS Certified Solutions Architect with a background supporting finance-sector clients.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 40 }}>
                {STATS.map((s) => (
                  <div key={s.label[1]} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span data-count={s.n} data-prefix={s.prefix} style={{ fontFamily: "var(--f-archivo), sans-serif", fontSize: 56, fontWeight: 800, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>
                      {s.prefix}{s.n}
                    </span>
                    <span style={{ fontSize: 13, lineHeight: 1.35, color: "#a3a39e", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                      {s.label[0]}<br />{s.label[1]}
                    </span>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 24 }}>
                <HeroCard href="#projects" icon="folder-code" text="3 full-stack projects in Rails, Django & Python">
                  <svg viewBox="0 0 300 240" preserveAspectRatio="none" style={heroSvg}>
                    <path d="M180 -10 C 150 30, 200 60, 160 90 S 80 140, 120 180 S 60 230, -10 225" fill="none" stroke="#fff" strokeOpacity="0.06" strokeWidth="5" />
                  </svg>
                </HeroCard>
                <HeroCard href="#certifications" icon="award" text="AWS Solutions Architect + 4 cloud & AI certificates">
                  <svg viewBox="0 0 360 240" preserveAspectRatio="none" style={heroSvg}>
                    <path d="M0 170 L40 110 L60 200 L110 50 L130 140 L170 0 L200 100 L250 -20 L270 70 L310 -10 L330 70 L370 30" fill="none" stroke="#fff" strokeOpacity="0.05" strokeWidth="5" />
                    <path d="M0 250 L60 170 L80 250 L150 130 L170 230 L230 110 L250 200 L300 90 L320 180 L370 120" fill="none" stroke="#fff" strokeOpacity="0.05" strokeWidth="5" />
                  </svg>
                </HeroCard>
              </div>
            </section>

            <section id="projects" style={sectionStyle}>
              <h2 className="h-section"><span>Recent</span><span>Projects</span></h2>
              <div className="grid-auto">
                {PROJECTS.map((p, i) => {
                  const open = proj?.i === i;
                  const dim = proj != null && !open;
                  const t = `.5s ${EASE}`;
                  return (
                    <div
                      key={p.name}
                      onMouseEnter={(e) => hoverOK.current && openProj(i, e.currentTarget)}
                      onMouseLeave={() => hoverOK.current && setProj(null)}
                      style={{ position: "relative", minHeight: 300, zIndex: open ? 30 : 1, opacity: dim ? 0.4 : 1, transform: dim ? "scale(0.97)" : "none", transition: `opacity .4s ease,transform ${t}` }}
                    >
                      <div
                        role="button"
                        tabIndex={0}
                        onFocus={(e) => hoverOK.current && openProj(i, e.currentTarget.parentElement!)}
                        onBlur={() => hoverOK.current && setProj(null)}
                        onClick={(e) => { if (!(e.target as Element).closest("a")) toggleProj(i, e.currentTarget.parentElement!); }}
                        style={{ position: "absolute", top: open ? -12 : 0, left: open ? -proj!.l : 0, right: open ? -proj!.r : 0, minHeight: 300, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 20, padding: open ? "26px 30px" : 24, background: `linear-gradient(180deg, rgba(21,21,21,0.15) 0%, rgba(21,21,21,0.7) 45%, #151515 80%), url(${p.cover}) center top / cover no-repeat, #151515`, border: `1px solid ${open ? ORANGE : "#262626"}`, borderRadius: open ? 24 : 20, boxShadow: open ? "0 30px 80px rgba(0,0,0,0.65), 0 0 0 1px rgba(242,112,61,0.15)" : "0 0 0 rgba(0,0,0,0)", cursor: "pointer", transition: `top ${t},left ${t},right ${t},padding ${t},border-radius ${t},box-shadow .5s ease,border-color .3s ease` }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontSize: 13, letterSpacing: "0.12em", color: "#7d7d78" }}>{String(i + 1).padStart(2, "0")}</span>
                          <a href={p.repo} target="_blank" rel="noopener" aria-label={`${p.name} on GitHub`} className="icon-btn" style={{ width: 36, height: 36, borderRadius: 10, border: "1px solid #2a2a2a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Icon name="github" size={18} color="#f2f2f0" />
                          </a>
                        </div>
                        <span style={{ flex: 1, minHeight: 0 }} />
                        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                          <span style={{ fontFamily: "var(--f-archivo), sans-serif", fontSize: 30, fontWeight: 800, lineHeight: 1, textTransform: "uppercase", letterSpacing: "-0.01em" }}>{p.name}</span>
                          <span style={{ fontSize: 14, color: "#a3a39e" }}>{p.kind}</span>
                        </div>
                        <div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: `grid-template-rows ${t}`, marginTop: -20 }}>
                          <div style={{ overflow: "hidden", minHeight: 0 }}>
                            <div style={{ display: "flex", flexDirection: "column", gap: 14, paddingTop: 20, opacity: open ? 1 : 0, transition: `opacity .35s ease ${open ? ".15s" : "0s"}` }}>
                              <span style={{ height: 1, background: "#262626" }} />
                              <span style={{ fontSize: 15, lineHeight: 1.6, color: "#c8c8c4", textWrap: "pretty" }}>{p.desc}</span>
                              <Chips tags={p.tags} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section id="experience" style={sectionStyle}>
              <h2 className="h-section"><span>2 Years of</span><span>Experience</span></h2>
              <div ref={tlRef} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 4, paddingLeft: 36 }}>
                <span aria-hidden="true" style={{ position: "absolute", left: 11, top: 33, bottom: 33, width: 2, background: "#262626", borderRadius: 2 }} />
                <span aria-hidden="true" data-tl-fill="" style={{ position: "absolute", left: 11, top: 33, width: 2, height: 0, background: ORANGE, borderRadius: 2, boxShadow: `0 0 12px ${ORANGE}` }} />
                {JOBS.map((j, i) => {
                  const open = openJob === i;
                  return (
                    <div
                      key={j.dates}
                      {...pressable(() => toggleJob(i))}
                      aria-expanded={open}
                      onMouseEnter={() => hoverOK.current && setOpenJob(i)}
                      onMouseLeave={() => hoverOK.current && setOpenJob(null)}
                      onClick={() => toggleJob(i)}
                      style={{ position: "relative", display: "flex", flexDirection: "column", padding: 20, borderRadius: 16, cursor: "pointer", background: open ? "#181818" : "transparent", transition: "background .3s" }}
                    >
                      <span data-tl-dot="" style={{ position: "absolute", left: -33, top: 25, width: 16, height: 16, boxSizing: "border-box", borderRadius: "50%", background: "#0e0e0e", border: "2px solid #3a3a38", transition: "background .35s,border-color .35s", animation: j.now ? "badgePulse 2.4s ease-out infinite" : undefined }} />
                      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "4px 16px", alignItems: "baseline" }}>
                        <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          <span style={{ fontSize: 20, fontWeight: 600 }}>{j.company}</span>
                          <span style={{ fontSize: 15, color: "#a3a39e" }}>{j.role}</span>
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 14, color: j.now ? ORANGE : "#7d7d78" }}>
                          {j.now && (
                            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <span style={{ width: 6, height: 6, borderRadius: "50%", background: ORANGE }} />Now
                            </span>
                          )}
                          {j.dates}
                          <span style={{ width: 22, height: 22, borderRadius: 6, border: "1px solid #333", display: "flex", alignItems: "center", justifyContent: "center", color: "#a3a39e", fontSize: 15, lineHeight: 1, transform: `rotate(${open ? 45 : 0}deg)`, transition: `transform .35s ${EASE}` }}>+</span>
                        </span>
                      </div>
                      <div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: `grid-template-rows .45s ${EASE}` }}>
                        <div style={{ overflow: "hidden", minHeight: 0 }}>
                          <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingTop: 12, opacity: open ? 1 : 0, transition: "opacity .35s" }}>
                            <span style={{ fontSize: 15, lineHeight: 1.6, color: "#a3a39e", textWrap: "pretty" }}>{j.desc}</span>
                            {j.tags.length > 0 && <Chips tags={j.tags} />}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section id="certifications" style={sectionStyle}>
              <h2 className="h-section"><span>Certi-</span><span>fications</span></h2>
              <div className="grid-auto">
                {CERTS.map((c, i) => {
                  const big = i === 0;
                  return (
                    <div
                      key={c.title}
                      {...pressable(() => setCert(i))}
                      onClick={() => setCert(i)}
                      className="lift"
                      style={{ cursor: "pointer", gridColumn: big ? "1 / -1" : undefined, position: "relative", display: "flex", flexDirection: big ? "row" : "column", flexWrap: "wrap", gap: big ? 28 : 20, alignItems: big ? "center" : "flex-start", padding: big ? 32 : 24, background: "#151515", border: "1px solid #262626", borderRadius: 20 }}
                    >
                      <span style={{ width: big ? 84 : 56, height: big ? 84 : 56, flex: "none", borderRadius: 16, background: "#1b1b1b", border: "1px solid #2a2a2a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.logo} alt="" style={{ width: big ? 54 : 30, height: big ? 54 : 30, objectFit: "contain", filter: "grayscale(1) brightness(0) invert(1)", opacity: 0.8 }} />
                      </span>
                      <div style={{ flex: "1 1 260px", display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
                        <span style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "#7d7d78" }}>{c.issuer}</span>
                        <span style={{ fontSize: big ? 26 : 20, fontWeight: 600, lineHeight: 1.25, textWrap: "pretty" }}>{c.title}</span>
                        <span style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center", fontSize: 14, color: "#a3a39e" }}>
                          {c.code && <><span style={{ color: ORANGE, fontWeight: 600 }}>{c.code}</span><span>·</span></>}
                          <span>{c.issued}</span>
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4, fontSize: 13, fontWeight: 500, color: ORANGE }}>
                          View certificate <span style={{ fontSize: 15 }}>↗</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section id="contact" style={sectionStyle}>
              <h2 className="h-section"><span>Let&apos;s work</span><span>Together</span></h2>
              <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14 }}>
                  <label style={labelStyle}>Name<input name="name" required placeholder="Your name" className="field" /></label>
                  <label style={labelStyle}>Email<input name="email" type="email" required placeholder="you@company.com" className="field" /></label>
                </div>
                <label style={labelStyle}>Message<textarea name="message" rows={5} required placeholder="Tell me about the role or project" className="field" style={{ resize: "vertical" }} /></label>
                <button type="submit" className="btn-primary" style={{ padding: 16, fontSize: 16 }}>Send message</button>
              </form>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}

const sectionStyle: CSSProperties = { display: "flex", flexDirection: "column", gap: 28 };
const labelStyle: CSSProperties = { display: "flex", flexDirection: "column", gap: 8, fontSize: 14, color: "#a3a39e" };
const heroSvg: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: -1, pointerEvents: "none" };

function Chips({ tags }: { tags: string[] }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {tags.map((t) => <span key={t} className="chip">{t}</span>)}
    </div>
  );
}

function HeroCard({ href, icon, text, children }: { href: string; icon: string; text: string; children: ReactNode }) {
  return (
    <a href={href} className="lift" style={{ position: "relative", overflow: "hidden", isolation: "isolate", background: "#151515", color: "#f2f2f0", border: "1px solid #262626", borderRadius: 12, padding: "24px 20px 20px", minHeight: 240, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 20, fontFamily: "var(--f-poppins), sans-serif" }}>
      {children}
      <Icon name={icon} size={36} color={ORANGE} />
      <span style={{ marginTop: "auto", fontSize: 21, fontWeight: 500, lineHeight: 1.3, textTransform: "uppercase", letterSpacing: "0.01em", textWrap: "pretty" }}>{text}</span>
      <span style={{ alignSelf: "flex-end", width: 32, height: 32, boxSizing: "border-box", border: "1.5px solid #3a3a38", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name="arrow-right" size={18} color="#f2f2f0" />
      </span>
    </a>
  );
}
