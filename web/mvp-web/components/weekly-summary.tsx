"use client";

import { useEffect, useRef, useState } from "react";

const METRICS = [
  { label: "Steps",  value: "6,234",  sub: "↑ 8% from last week",   good: true  },
  { label: "Sleep",  value: "6.8 h",  sub: "Light sleep below avg",  good: false },
  { label: "Heart",  value: "72 bpm", sub: "Normal range",            good: true  },
  { label: "SpO₂",   value: "97%",    sub: "Healthy",                 good: true  },
];

function EmailInbox() {
  return (
    <div className="h-full flex flex-col" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif", background: "#f2f2f7" }}>
      {/* Window chrome */}
      <div className="flex items-center px-4 py-2.5 gap-2" style={{ background: "#e8e8ed", borderBottom: "1px solid #d1d1d6" }}>
        <div className="flex gap-2">
          {(["#ff5f57", "#ffbd2e", "#28c840"] as const).map((c, i) => (
            <div key={i} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div className="flex-1 text-center text-[11px] font-semibold" style={{ color: "#6b6b6b" }}>Inbox — 1 Unread</div>
      </div>
      {/* Email rows */}
      <div className="flex-1 overflow-hidden">
        {/* Unread CoNucleus email */}
        <div style={{ background: "#ddeeff", borderBottom: "1px solid #e0e0e8", padding: "10px 14px" }}>
          <div className="flex justify-between items-center mb-1">
            <div className="flex items-center gap-2">
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#007aff", flexShrink: 0 }} />
              <span style={{ fontSize: 13, fontWeight: 700, color: "#1c1c1e" }}>CoNucleus</span>
            </div>
            <span style={{ fontSize: 11, color: "#8e8e93" }}>Today</span>
          </div>
          <p style={{ fontSize: 12, fontWeight: 600, color: "#1c1c1e", marginLeft: 18, marginBottom: 2 }}>Weekly Summary · Apr 14–20</p>
          <p style={{ fontSize: 11, color: "#8e8e93", marginLeft: 18 }}>Steps, sleep, heart rate & more</p>
        </div>
        {[
          { from: "Apple",    subj: "Your receipt from Apple",          date: "Yesterday" },
          { from: "Google",   subj: "Security alert for your account",  date: "Mon" },
          { from: "LinkedIn", subj: "5 new connections this week",      date: "Sun" },
          { from: "Notion",   subj: "Your weekly digest is ready",      date: "Sun" },
        ].map((e, i) => (
          <div key={i} style={{ borderBottom: "1px solid #e8e8ed", padding: "8px 14px 8px 30px" }}>
            <div className="flex justify-between mb-0.5">
              <span style={{ fontSize: 12, color: "#3a3a3c" }}>{e.from}</span>
              <span style={{ fontSize: 10, color: "#c7c7cc" }}>{e.date}</span>
            </div>
            <p style={{ fontSize: 11, color: "#aeaeb2" }}>{e.subj}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function EmailOpen() {
  return (
    <div className="h-full flex flex-col" style={{ fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif", background: "#fff" }}>
      {/* Window chrome */}
      <div className="flex items-center px-4 py-2.5 gap-2" style={{ background: "#e8e8ed", borderBottom: "1px solid #d1d1d6" }}>
        <div className="flex gap-2">
          {(["#ff5f57", "#ffbd2e", "#28c840"] as const).map((c, i) => (
            <div key={i} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />
          ))}
        </div>
        <div className="flex-1 text-center text-[11px] font-semibold" style={{ color: "#6b6b6b" }}>Weekly Summary · Apr 14–20</div>
      </div>
      {/* Email header */}
      <div style={{ padding: "12px 14px", borderBottom: "1px solid #e8e8ed", background: "#fafafa" }}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: "linear-gradient(160deg,#5ecbfa 0%,#1a7ef5 55%,#1254c4 100%)" }}>
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="white">
              <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: "#1c1c1e", lineHeight: 1.2 }}>CoNucleus</p>
            <p style={{ fontSize: 11, color: "#8e8e93" }}>to me · Apr 20</p>
          </div>
        </div>
        <p style={{ fontSize: 14, fontWeight: 700, color: "#1c1c1e" }}>Weekly Summary · Apr 14–20</p>
      </div>
      {/* Email body */}
      <div className="flex-1 overflow-hidden" style={{ padding: "12px 14px" }}>
        <p style={{ fontSize: 12, color: "#636366", marginBottom: 12 }}>Hi, here's this week's health update for your parent.</p>
        <div style={{ borderRadius: 8, overflow: "hidden", border: "1px solid #e8e8ed" }}>
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              className="flex items-center gap-3"
              style={{
                padding: "8px 12px",
                background: i % 2 === 0 ? "#f9f9fb" : "#fff",
                borderBottom: i < METRICS.length - 1 ? "1px solid #f0f0f5" : "none",
              }}
            >
              <span style={{ fontSize: 12, color: "#8e8e93", width: 46 }}>{m.label}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: "#1c1c1e", width: 62 }}>{m.value}</span>
              <span style={{ fontSize: 11, color: "#aeaeb2", flex: 1 }}>{m.sub}</span>
              <span className={`inline-block w-2.5 h-2.5 rounded-full shrink-0 ${m.good ? "bg-green-400" : "bg-amber-400"}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LaptopDevice({ expanded }: { expanded: boolean }) {
  return (
    <div className="flex flex-col items-center select-none">
      {/* Screen lid — 460 × 295, giving 16:10 aspect */}
      <div className="relative" style={{ width: 460, height: 295 }}>
        <div
          className="absolute inset-0"
          style={{
            borderRadius: "14px 14px 2px 2px",
            background: "linear-gradient(160deg, #4a4a4c 0%, #1c1c1e 50%, #2e2e30 100%)",
            boxShadow: "0 -4px 24px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.08)",
          }}
        />
        {/* Camera dot */}
        <div className="absolute" style={{ top: 6, left: "50%", transform: "translateX(-50%)", width: 6, height: 6, borderRadius: "50%", background: "#2a2a2c" }} />
        {/* Screen display */}
        <div className="absolute overflow-hidden" style={{ top: 12, left: 12, right: 12, bottom: 5, borderRadius: 6 }}>
          <div className="absolute inset-0" style={{ opacity: expanded ? 0 : 1, transition: "opacity 0.4s ease" }}>
            <EmailInbox />
          </div>
          <div className="absolute inset-0" style={{ opacity: expanded ? 1 : 0, transition: "opacity 0.4s ease" }}>
            <EmailOpen />
          </div>
        </div>
        {/* Lid gloss */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ borderRadius: "14px 14px 2px 2px", background: "linear-gradient(145deg, rgba(255,255,255,0.06) 0%, transparent 50%)" }}
        />
      </div>

      {/* Hinge */}
      <div style={{ width: 460, height: 4, background: "linear-gradient(180deg, #0a0a0a 0%, #1c1c1e 100%)" }} />

      {/* Keyboard base — 231 px tall to hit 530 px total */}
      <div
        className="relative"
        style={{
          width: 480,
          height: 231,
          background: "linear-gradient(180deg, #3a3a3c 0%, #2c2c2e 55%, #1c1c1e 100%)",
          borderRadius: "0 0 18px 18px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      >
        {/* Speaker grilles */}
        <div className="absolute flex gap-1" style={{ left: 28, top: 18 }}>
          {Array(7).fill(0).map((_, i) => <div key={i} style={{ width: 2, height: 9, background: "rgba(255,255,255,0.11)", borderRadius: 1 }} />)}
        </div>
        <div className="absolute flex gap-1" style={{ right: 28, top: 18 }}>
          {Array(7).fill(0).map((_, i) => <div key={i} style={{ width: 2, height: 9, background: "rgba(255,255,255,0.11)", borderRadius: 1 }} />)}
        </div>

        {/* Keyboard rows */}
        <div className="absolute" style={{ top: 38, left: 18, right: 18 }}>
          {/* Fn row — shorter keys */}
          <div className="flex gap-1 mb-1">
            {Array(14).fill(0).map((_, i) => <div key={i} className="flex-1" style={{ height: 14, background: "rgba(255,255,255,0.07)", borderRadius: 3 }} />)}
          </div>
          {/* Alpha rows × 4 */}
          {[13, 12, 11, 11].map((count, row) => (
            <div key={row} className="flex gap-1 mb-1">
              {Array(count).fill(0).map((_, i) => <div key={i} className="flex-1" style={{ height: 20, background: "rgba(255,255,255,0.10)", borderRadius: 4 }} />)}
            </div>
          ))}
          {/* Space-bar row */}
          <div className="flex gap-1">
            <div style={{ width: 44, height: 20, background: "rgba(255,255,255,0.07)", borderRadius: 4 }} />
            <div style={{ width: 44, height: 20, background: "rgba(255,255,255,0.07)", borderRadius: 4 }} />
            <div style={{ flex: 1, height: 20, background: "rgba(255,255,255,0.10)", borderRadius: 4 }} />
            <div style={{ width: 44, height: 20, background: "rgba(255,255,255,0.07)", borderRadius: 4 }} />
            <div style={{ width: 44, height: 20, background: "rgba(255,255,255,0.07)", borderRadius: 4 }} />
          </div>
        </div>

        {/* Trackpad */}
        <div
          className="absolute"
          style={{
            bottom: 22,
            left: "50%",
            transform: "translateX(-50%)",
            width: 170,
            height: 46,
            background: "rgba(255,255,255,0.055)",
            borderRadius: 9,
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        />
      </div>
    </div>
  );
}

function IPhoneDevice({ expanded }: { expanded: boolean }) {
  return (
    <div className="relative select-none" style={{ width: 260, height: 530 }}>
      {/* Body */}
      <div className="absolute inset-0" style={{ borderRadius: 54, background: "linear-gradient(160deg,#3a3a3c 0%,#1c1c1e 40%,#2e2e30 100%)", boxShadow: "0 50px 100px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.1), inset 0 -1px 0 rgba(0,0,0,0.3), inset 1px 0 0 rgba(255,255,255,0.05), inset -1px 0 0 rgba(255,255,255,0.05)" }} />
      {/* Left buttons */}
      <div className="absolute" style={{ left:-3, top:108, width:3, height:30, background:"linear-gradient(90deg,#2a2a2c,#5a5a5c)", borderRadius:"3px 0 0 3px" }} />
      <div className="absolute" style={{ left:-3, top:152, width:3, height:52, background:"linear-gradient(90deg,#2a2a2c,#5a5a5c)", borderRadius:"3px 0 0 3px" }} />
      <div className="absolute" style={{ left:-3, top:214, width:3, height:52, background:"linear-gradient(90deg,#2a2a2c,#5a5a5c)", borderRadius:"3px 0 0 3px" }} />
      {/* Right button */}
      <div className="absolute" style={{ right:-3, top:160, width:3, height:80, background:"linear-gradient(90deg,#5a5a5c,#2a2a2c)", borderRadius:"0 3px 3px 0" }} />
      {/* Screen */}
      <div className="absolute overflow-hidden" style={{ inset:3, borderRadius:51, background:"linear-gradient(160deg,#c8d8f8 0%,#b8ccf5 50%,#aabff0 100%)" }}>
        {/* Dynamic Island */}
        <div className="absolute z-10" style={{ top:13, left:"50%", transform:"translateX(-50%)", width:118, height:34, background:"#000", borderRadius:20 }} />
        {/* Time */}
        <div className="text-center" style={{ paddingTop:72 }}>
          <div className="font-thin tracking-tight" style={{ fontSize:62, lineHeight:1, color:"#1c1c1e" }}>9:41</div>
          <div className="text-sm mt-1.5" style={{ color:"#636366" }}>Monday, 21 April</div>
        </div>
        {/* Notification card */}
        <div
          className="mx-3.5 mt-8 overflow-hidden"
          style={{ background:"rgba(255,255,255,0.72)", backdropFilter:"blur(24px)", borderRadius:22, border:"1px solid rgba(0,0,0,0.08)", boxShadow:"0 2px 16px rgba(0,0,0,0.08)" }}
        >
          {/* Header — always visible */}
          <div
            className="flex items-center gap-2.5 px-4 pt-3.5 pb-2.5"
            style={{ borderBottom: expanded ? "1px solid rgba(0,0,0,0.06)" : "none" }}
          >
            <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0" style={{ background: "linear-gradient(160deg,#5ecbfa 0%,#1a7ef5 55%,#1254c4 100%)" }}>
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="white"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            </div>
            <span className="text-[9px] font-semibold uppercase tracking-wider flex-1" style={{ color:"rgba(60,60,67,0.6)" }}>CoNucleus</span>
            <span className="text-[9px]" style={{ color:"rgba(60,60,67,0.4)" }}>now</span>
          </div>
          {/* Collapsed preview */}
          <div style={{ maxHeight: expanded ? "0px" : "72px", overflow: "hidden", transition: "max-height 0.35s ease" }}>
            <div className="px-4 pb-3.5">
              <div className="text-[12px] font-semibold leading-tight" style={{ color:"#1c1c1e" }}>Weekly Summary</div>
              <div className="text-[9px] mt-0.5" style={{ color:"rgba(60,60,67,0.5)" }}>Apr 14 – Apr 20</div>
            </div>
          </div>
          {/* Expanded content */}
          <div style={{ maxHeight: expanded ? "180px" : "0px", overflow: "hidden", transition: "max-height 0.35s ease" }}>
            <div className="px-4 py-3.5">
              <div className="text-[13px] font-semibold mb-0.5" style={{ color:"#1c1c1e" }}>Weekly Summary</div>
              <div className="text-[9px] mb-3.5" style={{ color:"rgba(60,60,67,0.45)" }}>Apr 14 – Apr 20</div>
              <div className="space-y-2.5">
                {METRICS.map(m => (
                  <div key={m.label} className="flex items-center gap-1">
                    <span className="text-[9px]" style={{ width:36, color:"rgba(60,60,67,0.5)" }}>{m.label}</span>
                    <span className="text-[9px] font-bold" style={{ width:52, color:"#1c1c1e" }}>{m.value}</span>
                    <span className="text-[8px] flex-1" style={{ color:"rgba(60,60,67,0.38)" }}>{m.sub}</span>
                    <span className={`inline-block w-2 h-2 rounded-full shrink-0 ${m.good ? "bg-green-500" : "bg-amber-400"}`} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Body gloss */}
      <div className="absolute inset-0 pointer-events-none" style={{ borderRadius:54, background:"linear-gradient(145deg,rgba(255,255,255,0.06) 0%,transparent 45%)" }} />
    </div>
  );
}

export function WeeklySummarySection() {
  const [expanded, setExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const pinned = height - window.innerHeight;
      if (pinned <= 0) return;
      const progress = Math.max(0, Math.min(1, -top / pinned));
      setExpanded(progress > 0.35);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={containerRef} className="relative bg-white text-neutral-900" style={{ height: "180vh" }}>
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 bg-white pointer-events-none" />
        <div className="relative z-10 max-w-5xl w-full">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-sky-400 text-sky-950 text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full mb-6 border border-sky-500">
              Weekly Summary
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
              Everything in one email.
            </h2>
            <p className="text-neutral-500 text-lg max-w-md mx-auto">
              Clear, honest, plain language. No medical jargon, no app to remember to open.
            </p>
          </div>

          <div className="flex items-center justify-center gap-12 md:gap-20">
            <LaptopDevice expanded={expanded} />

            <IPhoneDevice expanded={expanded} />

            {/* Scroll hint */}
            <div
              className="flex flex-col items-center gap-3 shrink-0 bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-4"
              style={{ opacity: expanded ? 0 : 1, transition: "opacity 0.4s ease" }}
            >
              <svg className="w-6 h-6 text-neutral-900 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7-7-7M19 5l-7 7-7-7" />
              </svg>
              <span className="text-[10px] font-black text-neutral-900 uppercase tracking-widest text-center max-w-[100px] leading-relaxed">
                Scroll to preview summary
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
