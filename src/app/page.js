"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";

gsap.registerPlugin(Observer);

const copy = {
  en: {
    idle: "Every brand has a pulse.",
    headline1: "We make brands",
    headline2: "come alive",
    sub: "Motion & Branding Studio — New site on the way",
    reel: "Watch reel",
    cta: "Start a project",
  },
  es: {
    idle: "Cada marca tiene un pulso.",
    headline1: "Hacemos que las marcas",
    headline2: "cobren vida",
    sub: "Motion & Branding Studio — Nuevo sitio en camino",
    reel: "Ver reel",
    cta: "Iniciar proyecto",
  },
};

// ─── Particle Canvas ──────────────────────────────────────────────────────────
function ParticleCanvas({ phase, mousePos }) {
  const canvasRef = useRef(null);
  const stateRef = useRef({ particles: [], mouse: { x: 0, y: 0 }, targetCount: 5, phase: "idle" });
  const rafRef = useRef(null);

  const createParticle = useCallback((w, h, near) => {
    const x = near ? near.x + (Math.random() - 0.5) * 200 : Math.random() * w;
    const y = near ? near.y + (Math.random() - 0.5) * 200 : Math.random() * h;
    return {
      x, y, vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 2.2 + 0.6,
      opacity: Math.random() * 0.28 + 0.07,
      life: Math.random() * 220 + 120, age: 0,
    };
  }, []);

  useEffect(() => { stateRef.current.mouse = mousePos; }, [mousePos]);

  useEffect(() => {
    stateRef.current.phase = phase;
    if (phase === "idle")        stateRef.current.targetCount = 5;
    else if (phase === "waking") stateRef.current.targetCount = 20;
    else if (phase === "alive")  stateRef.current.targetCount = 50;
    else if (phase === "wow")    stateRef.current.targetCount = 120;
  }, [phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    stateRef.current.particles = Array.from({ length: 5 }, () => createParticle(canvas.width, canvas.height, null));

    let frame = 0;
    const draw = () => {
      const s = stateRef.current;
      const w = canvas.width; const h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      if (s.particles.length < s.targetCount && frame % 6 === 0)
        s.particles.push(createParticle(w, h, s.phase !== "idle" ? s.mouse : null));
      if (s.particles.length > s.targetCount && frame % 20 === 0)
        s.particles.shift();

      const mx = s.mouse.x; const my = s.mouse.y;
      const isWow = s.phase === "wow";

      s.particles.forEach((p) => {
        p.age++;
        const dx = mx - p.x; const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const force = isWow ? Math.min(400 / (dist * dist), 2.5) : Math.min(50 / (dist * dist), 0.15);
        p.vx += (dx / dist) * force; p.vy += (dy / dist) * force;
        p.vx *= isWow ? 0.88 : 0.94; p.vy *= isWow ? 0.88 : 0.94;
        p.x += p.vx; p.y += p.vy;
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;
        const lf = p.age / p.life;
        const fade = lf < 0.1 ? lf / 0.1 : lf > 0.85 ? 1 - (lf - 0.85) / 0.15 : 1;
        const r = isWow ? p.r * 1.4 : p.r;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isWow ? `rgba(15,158,96,${p.opacity * fade * 1.4})` : `rgba(23,28,40,${p.opacity * fade})`;
        ctx.fill();
        if (p.age > p.life) {
          p.x = Math.random() * w; p.y = Math.random() * h;
          p.vx = (Math.random() - 0.5) * 0.35; p.vy = (Math.random() - 0.5) * 0.35;
          p.age = 0; p.life = Math.random() * 220 + 120;
          p.opacity = Math.random() * 0.28 + 0.07;
        }
      });
      frame++;
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener("resize", resize); };
  }, [createParticle]);

  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }} />;
}

// ─── Logo with GSAP inertia ───────────────────────────────────────────────────
function InertiaLogo({ mouse, phase, isWow }) {
  const elRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  // GSAP breathing animation
  useEffect(() => {
    if (!elRef.current) return;
    const tl = gsap.to(elRef.current, {
      scale: 1.06,
      duration: 1.9,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      transformOrigin: "center center",
    });
    return () => tl.kill();
  }, []);

  // Inertia follow
  useEffect(() => {
    const targetX = mouse.x * -3;
    const targetY = mouse.y * -3;
    const animate = () => {
      velRef.current.x = velRef.current.x * 0.75 + (targetX - posRef.current.x) * 0.06;
      velRef.current.y = velRef.current.y * 0.75 + (targetY - posRef.current.y) * 0.06;
      posRef.current.x += velRef.current.x;
      posRef.current.y += velRef.current.y;
      if (elRef.current) {
        gsap.set(elRef.current, { x: posRef.current.x, y: posRef.current.y });
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(rafRef.current);
  }, [mouse]);

  return (
    <div ref={elRef} style={{
      opacity: phase === "idle" ? 0.5 : 1,
      transition: "opacity 1.2s ease",
      willChange: "transform",
    }}>
      <svg width="92" height="99" viewBox="-20 -30 366 410" xmlns="http://www.w3.org/2000/svg"
        style={{
          filter: isWow ? "drop-shadow(0 0 18px rgba(15,158,96,0.55))" : "none",
          transition: "filter 0.5s ease",
        }}
      >
        <path fill="#0f9e60" d="M307.92,117.44c-10.31-27.38-22.17-39.06-30.23-68.38-.88-3.28-2.33-8.6-3.04-11.33-2.33-8.41-3.4-19.89-10.4-21.98-.06-7-6.46-11.18-13.77-11.41-12.92.94-22.49,11.99-30.25,23.78l-.38-.12-.19.39C73.8-27.7-49.27,135.72,33.31,264.14c6.06,11.22,12.43,24.33,16.31,40.56,3.59,9.81,3.52,26.14,12.47,29.43,8.68,22.36,34.83,2.43,43.09-12.55l.51.29.37-.77c124.38,53.54,255.52-80.45,201.85-203.66ZM216.23,72.85c.14-19.88,13.3-57.57,36.04-59.26,6.85,1.52-1.17,6.02-2.04,8.96-22.82,50,24,100.33,18.63,151.05h0c-5.01,56.88-76.69,84.12-118.5,45.5v-.02c-.23-.14-.23-.46-.15-.66.03-.04.04-.06.06-.08h0c.04-.09.19-.17.26-.2,38.01,11.44,64.58-28.27,68.38-61.68,5.36-27.51-3.03-55.6-2.69-83.61h0ZM126.05,173.95c.87-48.91,73.55-48.91,74.42,0-.88,48.9-73.55,48.89-74.42,0ZM69.49,322.05c-3.24,5.93-5.4,4.52-6.57-1.77-1.78-7.43-3.66-14.48-5.66-21.82-5.12-20.96-16.71-38.48-25.75-57.94C4.03,183.77,12.73,115.25,57.32,70.66,96.97,29.15,161.51,14.89,214.9,36.02c-6.71,16.96-9.81,35.24-7.58,53.88,3.25,24.43,6.6,49.93.37,74.21-.08.35-.45.47-.76.39-14.23-58.63-87.81-82.29-132.56-40.95-19.79,17.58-29.13,44.85-25.86,70.94,3.59,40.56,36.16,84.87,20.97,127.56h0ZM110.12,272.08c-.06,22.86-9.07,49.07-29.19,61.4-1.44.75-2.88,1.36-4.5,1.52-1.51.22-6.06-.73-5.23-2.82,34.12-46.27-20.05-106.23-13.8-157.41h0c4.99-56.95,77.31-84.39,118.71-45.16,0,.05,0,.11,0,.16,0,.05,0,.07-.02.09-.05.19-.2.31-.36.37-15.61-4.55-33.42-.37-44.83,11.4-30.27,26.8-26.26,81.57-20.77,130.45h0ZM305.68,215.03c-20.98,82.33-115.24,130.52-194.19,98.87,17.01-38.99.12-72.1,4.34-112.32.74-5.37,1.23-11.36,3.02-16.2.25-.11.54-.05.7.17.45,1.41.75,2.87,1.24,4.3,11.48,40.46,56.7,66.16,97.29,54.75,31.91-7.91,56.93-37.03,59.78-69.81,5.68-48.74-37.25-97.33-21.67-145.74,6-12.55,7.18,1.73,8.8,7.22,1.14,3.99,2.8,11.03,4.01,15.12,5.03,20.68,16.75,38.64,25.65,57.72,15.15,32.72,21.08,71.2,11.03,105.92h0Z"/>
      </svg>
    </div>
  );
}

// ─── Idle text with GSAP stagger ─────────────────────────────────────────────
function IdleText({ text, visible }) {
  const elRef = useRef(null);
  const charsRef = useRef([]);

  useEffect(() => {
    if (!elRef.current) return;
    const chars = text.split("").map((char, i) => {
      const span = document.createElement("span");
      span.textContent = char === " " ? "\u00A0" : char;
      span.style.display = "inline-block";
      span.style.opacity = "0";
      span.style.transform = "translateY(8px)";
      return span;
    });
    elRef.current.innerHTML = "";
    chars.forEach(s => elRef.current.appendChild(s));
    charsRef.current = chars;

    gsap.to(chars, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.03,
      ease: "power2.out",
      delay: 0.3,
    });
  }, [text]);

  useEffect(() => {
    if (!charsRef.current.length) return;
    if (!visible) {
      gsap.to(charsRef.current, {
        opacity: 0,
        y: -6,
        duration: 0.3,
        stagger: 0.015,
        ease: "power2.in",
      });
    }
  }, [visible]);

  return (
    <div ref={elRef} style={{
      fontSize: 12,
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "rgba(23,28,40,0.32)",
      fontFamily: "var(--font-outfit)",
      pointerEvents: "none",
      height: visible ? "auto" : 0,
      overflow: "hidden",
      minHeight: visible ? "18px" : 0,
      transition: "min-height 0.4s ease",
    }} />
  );
}

// ─── Headline with GSAP reveal ────────────────────────────────────────────────
function Headline({ line1, line2, isWow, mouse, onEnter, onLeave, visible }) {
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (visible && !hasAnimated.current) {
      hasAnimated.current = true;
      gsap.fromTo(line1Ref.current,
        { clipPath: "inset(0 100% 0 0)", opacity: 0 },
        { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 1, ease: "power3.out", delay: 0.05 }
      );
      gsap.fromTo(line2Ref.current,
        { clipPath: "inset(0 100% 0 0)", opacity: 0 },
        { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 }
      );
    }
  }, [visible]);

  return (
    <div style={{
      transform: `translate(${mouse.x * -20}px, ${mouse.y * -20}px)`,
      transition: "transform 0.5s cubic-bezier(0.16,1,0.3,1)",
      visibility: visible ? "visible" : "hidden",
      height: visible ? "auto" : 0,
      overflow: "hidden",
    }}>
      <h1 style={{ fontFamily: "var(--font-abril)", fontSize: "clamp(36px, 6vw, 56px)", lineHeight: 1.1, color: "#171c28", margin: 0 }}>
        <span style={{ display: "block", overflow: "hidden" }}>
          <span ref={line1Ref} style={{ display: "block", opacity: 0 }}>{line1}</span>
        </span>
        <span style={{ display: "block", overflow: "hidden" }}>
          <span
            ref={line2Ref}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
            style={{
              display: "inline-block",
              opacity: 0,
              color: isWow ? "#0f9e60" : "#171c28",
              textShadow: isWow ? "0 0 40px rgba(15,158,96,0.4)" : "none",
              transition: "color 0.5s ease, text-shadow 0.5s ease",
              animation: !isWow ? "aliveGlow 2.4s ease-in-out infinite" : "none",
            }}
          >
            {line2}
          </span>
        </span>
      </h1>
    </div>
  );
}

// ─── Magnetic Button ──────────────────────────────────────────────────────────
function MagneticButton({ children, style, onClick, href, glow }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
    const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
    gsap.to(el, { x: dx, y: dy, duration: 0.4, ease: "power2.out" });
  };
  const onLeave = () => {
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1,0.4)" });
    setHovered(false);
  };
  const glowStyle = glow && hovered ? { boxShadow: "0 0 24px rgba(15,158,96,0.45)" } : {};
  const p = {
    ref,
    onMouseMove: onMove,
    onMouseEnter: () => setHovered(true),
    onMouseLeave: onLeave,
    style: { ...style, ...glowStyle, transition: "box-shadow 0.3s ease" },
  };
  if (href) return <a href={href} {...p}>{children}</a>;
  return <button onClick={onClick} {...p}>{children}</button>;
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const [phase, setPhase] = useState("idle");
  const [headlineVisible, setHeadlineVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [lang, setLang] = useState("en");
  const [cursor, setCursor] = useState({ x: -200, y: -200 });
  const [trail, setTrail] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);
  const trailRef = useRef([]);
  const hasActivated = useRef(false);
  const ctaRef = useRef(null);
  const subRef = useRef(null);
  const t = copy[lang];
  const isWow = phase === "wow";
  const isAlive = phase === "alive" || phase === "wow";

  const handleMouseMove = useCallback((e) => {
    setCursor({ x: e.clientX, y: e.clientY });
    trailRef.current = [{ x: e.clientX, y: e.clientY }, ...trailRef.current.slice(0, 7)];
    setTrail([...trailRef.current]);
    setMousePos({ x: e.clientX, y: e.clientY });
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    setMouse({ x: nx, y: ny });
    if (!hasActivated.current) {
      hasActivated.current = true;
      setPhase("waking");
      setTimeout(() => { setPhase("alive"); setHeadlineVisible(true); }, 2000);
      setTimeout(() => setCtaVisible(true), 3800);
    }
  }, []);

  // GSAP animate subtitle
  useEffect(() => {
    if (isAlive && subRef.current) {
      gsap.fromTo(subRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.6 }
      );
    }
  }, [isAlive]);

  // GSAP animate CTAs with stagger
  useEffect(() => {
    if (ctaVisible && ctaRef.current) {
      const btns = ctaRef.current.querySelectorAll("button, a");
      gsap.fromTo(btns,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" }
      );
    }
  }, [ctaVisible]);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  const handleCopy = () => {
    navigator.clipboard.writeText("hola@pulpo.tv");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main style={{
      fontFamily: "var(--font-outfit)",
      background: "#f0ede8",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px",
      overflow: "hidden",
      cursor: "none",
      position: "relative",
    }}>

      <style>{`
        @keyframes aliveGlow {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }
        @keyframes glowExpand {
          0%   { opacity: 0; transform: scale(0.8); }
          50%  { opacity: 1; }
          100% { opacity: 0; transform: scale(2.2); }
        }
        .lang-btn {
          background: none; border: none; cursor: none;
          font-size: 12px; font-family: var(--font-outfit);
          letter-spacing: 0.08em; padding: 4px 8px;
          border-radius: 6px; transition: background 0.15s;
        }
        .lang-btn:hover   { background: rgba(23,28,40,0.06); }
        .lang-btn.active   { color: #171c28; font-weight: 600; }
        .lang-btn.inactive { color: rgba(23,28,40,0.32); }
        * { cursor: none !important; }
        .glow-ring {
          position: fixed;
          border-radius: 50%;
          border: 1.5px solid rgba(15,158,96,0.5);
          pointer-events: none;
          z-index: 9997;
          animation: glowExpand 0.8s cubic-bezier(0.16,1,0.3,1) forwards;
        }
        .copy-feedback {
          font-size: 11px; color: #0f9e60;
          letter-spacing: 0.06em; transition: opacity 0.3s ease;
          position: absolute; bottom: -20px; left: 50%;
          transform: translateX(-50%); white-space: nowrap;
          pointer-events: none;
        }
      `}</style>

      <ParticleCanvas phase={phase} mousePos={mousePos} />

      {isWow && (
        <div key={Date.now()} className="glow-ring" style={{
          width: 120, height: 120,
          left: mousePos.x - 60, top: mousePos.y - 60,
        }} />
      )}

      {/* Cursor */}
      <div style={{
        position: "fixed", left: cursor.x, top: cursor.y,
        width: isWow ? 14 : 10, height: isWow ? 14 : 10,
        borderRadius: "50%",
        background: isWow ? "#0f9e60" : "#171c28",
        transform: "translate(-50%,-50%)",
        pointerEvents: "none", zIndex: 9999,
        transition: "background 0.5s ease, width 0.3s ease, height 0.3s ease",
      }} />
      {trail.map((pt, i) => (
        <div key={i} style={{
          position: "fixed", left: pt.x, top: pt.y,
          width: Math.max(9 - i, 2), height: Math.max(9 - i, 2),
          borderRadius: "50%",
          background: isWow ? "#0f9e60" : "#171c28",
          opacity: (1 - i / 8) * (isWow ? 0.3 : 0.15),
          transform: "translate(-50%,-50%)",
          pointerEvents: "none", zIndex: 9998,
          transition: "background 0.5s ease",
        }} />
      ))}

      {/* Lang toggle */}
      <div style={{ position: "fixed", top: 24, right: 32, display: "flex", alignItems: "center", gap: 2, zIndex: 200 }}>
        <button className={`lang-btn ${lang === "en" ? "active" : "inactive"}`} onClick={() => setLang("en")}>EN</button>
        <span style={{ color: "rgba(23,28,40,0.2)", fontSize: 12 }}>|</span>
        <button className={`lang-btn ${lang === "es" ? "active" : "inactive"}`} onClick={() => setLang("es")}>ES</button>
      </div>

      {/* Reel modal */}
      {reelOpen && (
        <div onClick={() => setReelOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <button onClick={() => setReelOpen(false)} style={{ position: "absolute", top: 24, right: 32, background: "none", border: "none", color: "#fff", fontSize: 28 }}>✕</button>
          <div onClick={e => e.stopPropagation()} style={{ width: "95vw", maxWidth: 1400 }}>
            <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
              <iframe src="https://player.vimeo.com/video/271019210?autoplay=1"
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
                allow="autoplay; fullscreen" allowFullScreen />
            </div>
          </div>
        </div>
      )}

      {/* ── Content ── */}
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        gap: 32, maxWidth: 520, width: "100%", textAlign: "center",
        position: "relative", zIndex: 1,
      }}>

        <InertiaLogo mouse={mouse} phase={phase} isWow={isWow} />

        <IdleText text={t.idle} visible={!isAlive} />

        <Headline
          key={lang}
          line1={t.headline1}
          line2={t.headline2}
          isWow={isWow}
          mouse={mouse}
          onEnter={() => setPhase("wow")}
          onLeave={() => setPhase("alive")}
          visible={headlineVisible}
        />

        {isAlive && (
          <p ref={subRef} style={{
            fontSize: 13, color: "rgba(23,28,40,0.45)", margin: 0,
            letterSpacing: "0.02em", opacity: 0,
            transform: `translate(${mouse.x * -8}px, ${mouse.y * -8}px)`,
            transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
          }}>
            {t.sub}
          </p>
        )}

        {ctaVisible && (
          <div ref={ctaRef} style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            <MagneticButton
              onClick={() => setReelOpen(true)}
              style={{ fontSize: 13, fontWeight: 500, padding: "12px 28px", borderRadius: 100, background: "#171c28", color: "#f0ede8", border: "none", opacity: 0 }}
            >
              {t.reel}
            </MagneticButton>
            <MagneticButton
              glow
              onClick={handleCopy}
              style={{ fontSize: 13, padding: "12px 28px", borderRadius: 100, border: "1px solid rgba(15,158,96,0.4)", color: "#0f9e60", background: "none", position: "relative", opacity: 0 }}
            >
              {copied ? "✓ Copied!" : t.cta}
              {copied && <span className="copy-feedback">hola@pulpo.tv</span>}
            </MagneticButton>
          </div>
        )}

      </div>
    </main>
  );
}