"use client";
import { useState } from "react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);

  return (
    <main style={{ fontFamily: "var(--font-outfit)" }}>

      {/* MENU FULLSCREEN */}
      {menuOpen && (
        <div style={{
          position: "fixed", inset: 0, background: "#0f9e60",
          zIndex: 100, display: "flex", flexDirection: "column",
          padding: "24px 40px"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 17, fontWeight: 500, color: "#f0ede8" }}>Pulpo</span>
            <button onClick={() => setMenuOpen(false)} style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: 28, color: "#f0ede8", lineHeight: 1
            }}>✕</button>
          </div>
          <nav style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 8 }}>
            {["Work", "Reel", "About", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: "var(--font-abril)", fontSize: "clamp(56px, 10vw, 96px)",
                  color: "#f0ede8", textDecoration: "none", lineHeight: 1.1,
                  transition: "opacity 0.2s"
                }}
                onMouseEnter={e => e.target.style.opacity = "0.5"}
                onMouseLeave={e => e.target.style.opacity = "1"}
              >{item}</a>
            ))}
          </nav>
          <div style={{ fontSize: 12, color: "rgba(240,237,232,0.5)", letterSpacing: "0.1em" }}>
            hola@pulpo.tv
          </div>
        </div>
      )}
      {reelOpen && (
  <div onClick={() => setReelOpen(false)} style={{
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.92)",
    zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center"
  }}>
    <button onClick={() => setReelOpen(false)} style={{
      position: "absolute", top: 24, right: 32,
      background: "none", border: "none", color: "#fff",
      fontSize: 28, cursor: "pointer"
    }}>✕</button>
    <div onClick={e => e.stopPropagation()} style={{ width: "95vw", maxWidth: 1400 }}>
      <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
        <iframe
          src="https://player.vimeo.com/video/271019210?autoplay=1"
          style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", border: "none" }}
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      </div>
    </div>
  </div>
)}

      {/* NAV */}
      <header style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "24px 48px", background: "#f0ede8"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <svg width="36" height="38" viewBox="0 0 326.26 348.37" xmlns="http://www.w3.org/2000/svg">
  <path fill="#171c28" d="M307.92,117.44c-4.4-11.44-8.84-19.98-13.13-28.23-.59-1.13-1.18-2.25-1.76-3.36l-.44-.82c-5.5-10.47-10.71-20.35-14.9-35.97l-1.12-4.15c-.71-2.62-1.46-5.42-1.92-7.18-.84-3.14-2.8-11.22-2.99-12.01-1.43-6.19-4.6-8.85-7.41-9.97.06-2.77-1.08-5.4-3.23-7.39-.87-.8-2.29-1.97-4.62-2.86-1.3-.5-3.32-1.16-5.92-1.16-3.6,0-7.22,1.19-11.38,3.76-6.74,4.14-13.57,11.4-18.87,20.02l-.38-.12-.19.39c-.53-.34-1.1-.62-1.68-.84-17.74-6.78-36.44-10.22-55.58-10.22C76.43,17.33,6.49,87.28,6.49,173.25c0,19.55,5.95,43.8,11.85,59.16,4.42,11.49,8.85,20,13.13,28.23.62,1.18,1.23,2.34,1.84,3.5l.35.67c5.51,10.47,10.72,20.36,14.92,35.98l1.05,3.91c.7,2.63,1.5,5.6,1.98,7.42.9,3.39,2.86,11.48,2.99,12.02,1.45,6.26,4.69,8.9,7.5,9.99.31,2.22,1.4,4.28,3.14,5.88.87.8,2.3,1.97,4.62,2.86,1.29.5,3.32,1.16,5.93,1.16,3.6,0,7.21-1.19,11.38-3.76,6.46-3.98,12.82-10.58,18.02-18.69l.51.29.37-.77c.68.49,1.42.9,2.2,1.2,17.73,6.78,36.44,10.21,55.6,10.21,85.97,0,155.91-69.94,155.91-155.91,0-19.56-5.96-43.81-11.86-59.16Z"/>
</svg>
          <span style={{ fontSize: 18, fontWeight: 500, color: "#171c28", letterSpacing: "-0.02em" }}>Pulpo</span>
        </div>
        <button onClick={() => setMenuOpen(true)} style={{
          background: "none", border: "none", cursor: "pointer",
          display: "flex", flexDirection: "column", gap: 5, padding: 4
        }}>
          <span style={{ display: "block", width: 24, height: 1.5, background: "#171c28" }}></span>
          <span style={{ display: "block", width: 24, height: 1.5, background: "#171c28" }}></span>
        </button>
      </header>

      {/* HERO */}
      <section style={{
        padding: "40px 48px 80px", background: "#f0ede8",
        minHeight: "80vh", display: "flex", flexDirection: "column", justifyContent: "flex-end"
      }}>
        <p style={{
          fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase",
          color: "#0f9e60", marginBottom: 20
        }}>Motion &amp; Branding Studio</p>

        <h1 style={{
          fontFamily: "var(--font-abril)",
          fontSize: "clamp(52px, 8vw, 96px)",
          lineHeight: 1.0, letterSpacing: "-0.02em",
          color: "#171c28", marginBottom: 40,
          maxWidth: 800
        }}>
          We make brands<br />
          <em style={{ color: "#0f9e60", fontStyle: "italic" }}>come alive</em>
        </h1>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
          <p style={{ fontSize: 15, color: "rgba(23,28,40,0.5)", maxWidth: 320, lineHeight: 1.7 }}>
            Animated identities, motion graphics and visual storytelling for brands that move.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <a href="#" onClick={(e) => { e.preventDefault(); setReelOpen(true); }} style={{
              fontSize: 13, fontWeight: 500, padding: "12px 28px",
              borderRadius: 100, background: "#171c28", color: "#f0ede8",
              textDecoration: "none"
            }}>Watch reel</a>
            <a href="#work" style={{
              fontSize: 13, padding: "12px 28px", borderRadius: 100,
              border: "1px solid rgba(23,28,40,0.2)", color: "#171c28",
              textDecoration: "none"
            }}>See work</a>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" style={{ padding: "64px 48px", background: "#f0ede8" }}>
        <p style={{
          fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase",
          color: "rgba(23,28,40,0.35)", marginBottom: 24
        }}>Selected work</p>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))",
          gap: 12
        }}>
          {[
            { name: "Seguro Canguro", type: "Animation · Character design", col: 2, bg: "#c8d8e8" },
            { name: "Vamos Colombia", type: "Motion graphics", col: 1, bg: "#d4c8e0" },
            { name: "Primera Fila", type: "Branding · Motion", col: 1, bg: "#c8ddd0" },
            { name: "5 Minutitos Más", type: "Title sequence", col: 1, bg: "#ddd0c0" },
          ].map((item) => (
            <div key={item.name} style={{
              gridColumn: `span ${item.col}`,
              background: item.bg, borderRadius: 10,
              aspectRatio: "16/10", position: "relative",
              cursor: "pointer", overflow: "hidden"
            }}>
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                padding: "16px 20px",
                background: "linear-gradient(transparent, rgba(0,0,0,0.5))"
              }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: "#fff", margin: 0 }}>{item.name}</p>
                <p style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", margin: 0 }}>{item.type}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "32px 48px", background: "#f0ede8",
        borderTop: "1px solid rgba(23,28,40,0.08)",
        display: "flex", justifyContent: "space-between", alignItems: "center"
      }}>
        <span style={{ fontSize: 13, color: "rgba(23,28,40,0.4)" }}>© 2026 Pulpo Studio</span>
        <span style={{ fontSize: 13, color: "rgba(23,28,40,0.4)" }}>hola@pulpo.tv</span>
      </footer>

    </main>
  );
}