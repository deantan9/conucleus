"use client";

import { useEffect, useRef, useState } from "react";

const FEATURES = [
  {
    tag: "Activity",
    tagColor: "text-green-600",
    tagBg: "bg-green-50",
    title: "Monitor\nactivity.",
    body: "Track daily steps and movement. Spot slow weeks before they become a concern.",
    screenBg: "bg-[#0A1628]",
  },
  {
    tag: "Sleep",
    tagColor: "text-indigo-600",
    tagBg: "bg-indigo-50",
    title: "Dial in\ntheir sleep.",
    body: "Full breakdown of light, deep, and REM — in plain language, every week.",
    screenBg: "bg-[#0D0B1E]",
  },
  {
    tag: "Heart Rate",
    tagColor: "text-rose-600",
    tagBg: "bg-rose-50",
    title: "Push with\nawareness.",
    body: "Monitor resting heart rate trends and catch changes early.",
    screenBg: "bg-[#180A0A]",
  },
  {
    tag: "Blood Oxygen",
    tagColor: "text-cyan-600",
    tagBg: "bg-cyan-50",
    title: "A peace\nof mind.",
    body: "Get flagged when SpO₂ dips outside the healthy range.",
    screenBg: "bg-[#020E1A]",
  },
];

function ActivityScreen() {
  return (
    <div className="px-5 py-2 h-full flex flex-col">
      <div className="text-white/40 text-[9px] font-bold uppercase tracking-widest mb-0.5">Today</div>
      <div className="text-white text-xs font-bold mb-1">Activity</div>
      <div className="text-white text-3xl font-black leading-tight">6,234</div>
      <div className="text-blue-400 text-[9px] font-semibold mb-3">↑ 8% from last week</div>
      <div className="flex items-end gap-1.5 h-14 mb-3">
        {[
          { d: "M", v: 60 }, { d: "T", v: 78 }, { d: "W", v: 45 },
          { d: "T", v: 88 }, { d: "F", v: 72 }, { d: "S", v: 55 }, { d: "S", v: 80 },
        ].map((b, i) => (
          <div key={i} className="flex flex-col items-center gap-1 flex-1">
            <div
              className="w-full rounded-t-sm"
              style={{ height: `${b.v}%`, backgroundColor: i === 3 ? "#3b82f6" : "#1e3a5f" }}
            />
            <span className="text-white/25 text-[7px]">{b.d}</span>
          </div>
        ))}
      </div>
      <div className="mt-auto space-y-2.5">
        {[
          { label: "Steps",    value: "6,234", color: "bg-blue-500" },
          { label: "Distance", value: "4.2 km", color: "bg-blue-400" },
          { label: "Calories", value: "312 kcal", color: "bg-blue-300" },
        ].map((s) => (
          <div key={s.label} className="flex items-center gap-2.5">
            <div className={`w-2 h-2 rounded-full shrink-0 ${s.color}`} />
            <span className="text-white/40 text-[10px] flex-1">{s.label}</span>
            <span className="text-white text-[10px] font-bold">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SleepScreen() {
  return (
    <div className="px-5 py-2 h-full flex flex-col">
      <div className="text-white/40 text-[9px] font-bold uppercase tracking-widest mb-0.5">Last night</div>
      <div className="text-white text-xs font-bold mb-1">Sleep</div>
      <div className="text-white text-3xl font-black leading-tight">6h 48m</div>
      <div className="text-indigo-400 text-[9px] font-semibold mb-4">↓ 22 min from average</div>
      <div className="mb-3">
        <div className="flex h-8 rounded-lg overflow-hidden gap-px">
          <div className="bg-indigo-900/70" style={{ width: "15%" }} />
          <div className="bg-indigo-700" style={{ width: "40%" }} />
          <div className="bg-indigo-400" style={{ width: "28%" }} />
          <div className="bg-purple-400" style={{ width: "17%" }} />
        </div>
      </div>
      <div className="mt-auto space-y-2.5">
        {[
          { stage: "Awake", time: "0h 42m", color: "bg-indigo-900" },
          { stage: "Light", time: "3h 12m", color: "bg-indigo-700" },
          { stage: "Deep",  time: "1h 48m", color: "bg-indigo-400" },
          { stage: "REM",   time: "1h 06m", color: "bg-purple-400" },
        ].map((s) => (
          <div key={s.stage} className="flex items-center gap-2.5">
            <div className={`w-2 h-2 rounded-full shrink-0 ${s.color}`} />
            <span className="text-white/40 text-[10px] flex-1">{s.stage}</span>
            <span className="text-white text-[10px] font-bold">{s.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HeartScreen() {
  return (
    <div className="px-5 py-2 h-full flex flex-col">
      <div className="text-white/40 text-[9px] font-bold uppercase tracking-widest mb-0.5">Today</div>
      <div className="text-white text-xs font-bold mb-1">Heart Rate</div>
      <div className="flex items-baseline gap-2 mb-0.5">
        <span className="text-white text-4xl font-black">72</span>
        <span className="text-white/40 text-sm">BPM</span>
      </div>
      <div className="text-rose-400 text-[9px] font-semibold mb-3">♥ Resting · Normal range</div>
      <div className="relative h-16 mb-3">
        <svg viewBox="0 0 200 55" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="hrGradSticky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,38 C15,38 18,22 28,22 C38,22 42,34 52,34 C62,34 66,14 76,14 C86,14 90,28 100,28 C110,28 114,10 124,10 C134,10 138,26 148,26 C158,26 162,18 178,18 L178,55 L0,55 Z"
            fill="url(#hrGradSticky)"
          />
          <path
            d="M0,38 C15,38 18,22 28,22 C38,22 42,34 52,34 C62,34 66,14 76,14 C86,14 90,28 100,28 C110,28 114,10 124,10 C134,10 138,26 148,26 C158,26 162,18 178,18"
            fill="none" stroke="#f43f5e" strokeWidth="1.5" strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="mt-auto grid grid-cols-3 gap-1.5">
        {[{ label: "Low", val: "58" }, { label: "Avg", val: "72" }, { label: "High", val: "112" }].map((s) => (
          <div key={s.label} className="bg-white/5 rounded-xl p-2.5 text-center">
            <div className="text-white text-sm font-black">{s.val}</div>
            <div className="text-white/30 text-[8px]">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SpO2Screen() {
  return (
    <div className="px-5 py-2 h-full flex flex-col">
      <div className="text-white/40 text-[9px] font-bold uppercase tracking-widest mb-0.5">Latest reading</div>
      <div className="text-white text-xs font-bold mb-1">Blood Oxygen</div>
      <div className="flex items-baseline gap-2 mb-0.5">
        <span className="text-white text-4xl font-black">97</span>
        <span className="text-white/40 text-sm">%</span>
      </div>
      <div className="text-cyan-400 text-[9px] font-semibold mb-3">● SpO₂ · Normal range</div>
      <div className="relative h-16 mb-3">
        <svg viewBox="0 0 200 55" className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="spo2Grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,32 C15,32 18,18 28,18 C38,18 42,38 52,38 C62,38 66,12 76,12 C86,12 90,28 100,28 C110,28 114,20 124,20 C134,20 138,34 148,34 C158,34 162,16 178,16 L178,55 L0,55 Z"
            fill="url(#spo2Grad)"
          />
          <path
            d="M0,32 C15,32 18,18 28,18 C38,18 42,38 52,38 C62,38 66,12 76,12 C86,12 90,28 100,28 C110,28 114,20 124,20 C134,20 138,34 148,34 C158,34 162,16 178,16"
            fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="mt-auto grid grid-cols-3 gap-1.5">
        {[{ label: "Low", val: "95%" }, { label: "Avg", val: "97%" }, { label: "High", val: "99%" }].map((s) => (
          <div key={s.label} className="bg-white/5 rounded-xl p-2.5 text-center">
            <div className="text-white text-sm font-black">{s.val}</div>
            <div className="text-white/30 text-[8px]">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const SCREENS = [<ActivityScreen key="a" />, <SleepScreen key="s" />, <HeartScreen key="h" />, <SpO2Screen key="o" />];

export function StickyFeatures() {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      const scrollRange = height - window.innerHeight;
      if (scrollRange <= 0) return;
      const progress = Math.max(0, Math.min(scrollRange, -top));
      const idx = Math.min(FEATURES.length - 1, Math.floor((progress / scrollRange) * FEATURES.length));
      setActive(Math.max(0, idx));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (i: number) => {
    const el = containerRef.current;
    if (!el) return;
    const sectionH = el.offsetHeight / FEATURES.length;
    window.scrollTo({ top: el.offsetTop + sectionH * i, behavior: "smooth" });
  };

  return (
    <section ref={containerRef} id="features" className="relative h-[500vh] bg-white">
      <div className="sticky top-0 w-full h-screen flex items-center justify-center overflow-hidden bg-neutral-900">
        {/* Left video */}
        <video
          className="absolute left-0 top-0 w-1/2 h-full object-cover pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          src="/video-left.mp4"
        />
        {/* Right video */}
        <video
          className="absolute right-0 top-0 w-1/2 h-full object-cover pointer-events-none"
          autoPlay
          muted
          loop
          playsInline
          src="/video-right.mp4"
        />
        {/* Center divider */}
        <div className="absolute top-0 bottom-0 pointer-events-none" style={{ left: "50%", width: 1, background: "rgba(255,255,255,0.25)" }} />
        {/* Scrim for readability */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />

        <div className="relative z-10 flex items-center" style={{ transform: "translateY(-5vh)" }}>

          {/* Center column: tag + bubble + text */}
          <div className="flex flex-col items-center">

            {/* Tag pill */}
            <div className="relative flex items-center justify-center mb-5" style={{ width: 320, height: 36 }}>
              {FEATURES.map((f, i) => (
                <div
                  key={i}
                  className={`absolute transition-all duration-500 ease-in-out ${
                    i === active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className={`inline-flex ${f.tagBg} ${f.tagColor} text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full`}>
                    {f.tag}
                  </div>
                </div>
              ))}
            </div>

            {/* Square bubble + dots */}
            <div className="relative mb-8">
              {/* Vertical dots — centred on bubble's left edge */}
              <div
                className="absolute flex flex-col items-center gap-2"
                style={{ left: -28, top: "50%", transform: "translateY(-50%)" }}
              >
                {FEATURES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => scrollToSection(i)}
                    className={`rounded-full transition-all duration-300 cursor-pointer ${
                      i === active ? "h-6 w-1 bg-white" : "h-1 w-1 bg-white/40 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>

              <div
                className="relative shrink-0 overflow-hidden"
                style={{
                  width: 300,
                  height: 300,
                  borderRadius: 32,
                  boxShadow: "0 40px 100px rgba(0,0,0,0.35)",
                }}
              >
                {FEATURES.map((f, i) => (
                  <div
                    key={i}
                    className={`absolute inset-0 transition-opacity duration-500 ${f.screenBg} ${
                      i === active ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {SCREENS[i]}
                  </div>
                ))}
              </div>
            </div>{/* end bubble+dots wrapper */}

            {/* Description */}
            <div className="relative" style={{ width: 320, minHeight: 52 }}>
              {FEATURES.map((f, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 flex items-start justify-center transition-all duration-500 ease-in-out ${
                    i === active ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-3 pointer-events-none"
                  }`}
                >
                  <p className="text-white/70 text-sm leading-relaxed text-center">{f.body}</p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
