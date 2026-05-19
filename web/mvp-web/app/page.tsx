import { StickyFeatures } from "@/components/sticky-features";
import { WeeklySummarySection } from "@/components/weekly-summary";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">

      {/* ── Nav ─────────────────────────────────────────────────── */}
      <nav className="fixed top-0 w-full z-50">
        <div className="max-w-6xl mx-auto px-6 h-[68px] flex items-center justify-between">
          <span className="text-white font-black text-xl tracking-tight">CoNucleus</span>
          <div className="hidden md:flex items-center gap-1 bg-black/50 backdrop-blur-md border border-white/10 rounded-full px-2 py-2">
            <a href="https://www.conucleus.com/about" className="text-sm text-white/90 hover:text-white transition-colors px-4 py-1.5 rounded-full hover:bg-white/10">
              About us
            </a>
            <a href="https://www.conucleus.com/faq" className="text-sm text-white/90 hover:text-white transition-colors px-4 py-1.5 rounded-full hover:bg-white/10">
              FAQ
            </a>
            <a href="#how-it-works" className="text-sm text-neutral-900 bg-white font-semibold px-5 py-1.5 rounded-full hover:bg-white/90 transition-colors">
              Download App
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section className="relative h-screen bg-white overflow-hidden">
        {/* top gradient for nav readability */}
        <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-black/25 to-transparent pointer-events-none z-10" />
        <div className="flex gap-2 p-2 items-start">
          {(
            [
              /* col 0 — outer left, overflows to fill full viewport height */
              [
                { src: "https://images.pexels.com/photos/34334495/pexels-photo-34334495.jpeg?auto=compress&cs=tinysrgb&w=800", h: 500, pos: "object-center" },
                { src: "https://images.pexels.com/photos/33657770/pexels-photo-33657770.jpeg?auto=compress&cs=tinysrgb&w=800", h: 700, pos: "object-center" },
              ],
              /* col 1 — left */
              [
                { src: "https://images.pexels.com/photos/5835464/pexels-photo-5835464.jpeg?auto=compress&cs=tinysrgb&w=800", h: 290, pos: "object-center" },
                { src: "https://images.pexels.com/photos/8278855/pexels-photo-8278855.jpeg?auto=compress&cs=tinysrgb&w=800", h: 342, pos: "object-top" },
              ],
              /* col 2 — center-left, short → white space for text */
              [
                { src: "https://images.pexels.com/photos/5637766/pexels-photo-5637766.jpeg?auto=compress&cs=tinysrgb&w=800", h: 380, pos: "object-center" },
              ],
              /* col 3 — center, short */
              [
                { src: "https://images.pexels.com/photos/7364122/pexels-photo-7364122.jpeg?auto=compress&cs=tinysrgb&w=800", h: 360, pos: "object-center" },
              ],
              /* col 4 — center-right, short — smartwatch */
              [
                { src: "https://images.pexels.com/photos/4436300/pexels-photo-4436300.jpeg?auto=compress&cs=tinysrgb&w=800", h: 380, pos: "object-center", objPos: "30% 65%"},
              ],
              /* col 5 — right — elderly South Asian woman */
              [
                { src: "https://images.pexels.com/photos/28751737/pexels-photo-28751737.jpeg?auto=compress&cs=tinysrgb&w=800", h: 300, pos: "object-center" },
                { src: "https://images.pexels.com/photos/5637528/pexels-photo-5637528.jpeg?auto=compress&cs=tinysrgb&w=800", h: 332, pos: "object-center" },
              ],
              /* col 6 — outer right, overflows to fill full viewport height */
              [
                { src: "https://images.pexels.com/photos/5637842/pexels-photo-5637842.jpeg?auto=compress&cs=tinysrgb&w=800", h: 500, pos: "object-center" },
                { src: "https://images.pexels.com/photos/25450032/pexels-photo-25450032.jpeg?auto=compress&cs=tinysrgb&w=800", h: 700, pos: "object-center" },
              ],
            ] as { src: string; h: number; pos: string; fit?: string; objPos?: string }[][]
          ).map((col, ci) => (
            <div key={ci} className="flex-1 flex flex-col gap-2">
              {col.map((item, ii) => (
                <div key={ii} style={{ height: item.h }} className="w-full rounded-2xl overflow-hidden bg-neutral-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.src} alt="" className={`w-full h-full ${item.fit ?? "object-cover"}`} style={item.objPos ? { objectPosition: item.objPos } : undefined} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="absolute bottom-0 inset-x-0 pb-16 text-center px-6 z-10">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-[1.05] text-neutral-900 mb-5">
            Families Who Stay<br />Connected
          </h1>
          <p className="text-neutral-500 text-lg max-w-lg mx-auto leading-relaxed">
            CoNucleus turns your parent&apos;s smartwatch data into personalized insights and a weekly health summary — delivered straight to your inbox.
          </p>
        </div>
      </section>

      {/* ── Metrics bar ─────────────────────────────────────────── */}
      <section className="py-16 bg-white border-b border-neutral-100">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-center text-3xl font-black tracking-tight text-neutral-900 mb-3">
            Features
          </h2>
          <p className="text-center text-xs font-black uppercase tracking-widest text-neutral-400 mb-10">
            Tracks what matters most
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { label: "Activity",         bg: "bg-green-50",   text: "text-green-600" },
              { label: "Sleep Quality",    bg: "bg-indigo-50",  text: "text-indigo-600" },
              { label: "Heart Rate",       bg: "bg-rose-50",    text: "text-rose-600" },
              { label: "Blood Oxygen",     bg: "bg-cyan-50",    text: "text-cyan-600" },
            ].map((m) => (
              <div key={m.label} className={`${m.bg} rounded-2xl p-6 flex items-center justify-center`}>
                <span className={`${m.text} text-sm font-bold text-center`}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StickyFeatures />

      {/* ── Sample report ───────────────────────────────────────── */}
      <WeeklySummarySection />

      {/* ── How it works ────────────────────────────────────────── */}
      <section id="how-it-works" className="relative py-28 px-6 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-white pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
              Scan to Sign Up
            </h2>
            <p className="text-neutral-500 text-lg max-w-md mx-auto">
              Scan the code and follow three quick steps — no app to remember, no effort on your parent&apos;s end.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-16 items-center max-w-4xl mx-auto">
            {/* QR code */}
            <div className="flex justify-center">
              <div className="bg-white border border-neutral-200 rounded-3xl p-6 shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=https%3A%2F%2Fwww.conucleus.com%2Fsign-up&margin=0&qzone=1"
                  alt="Scan to sign up for CoNucleus"
                  width={240}
                  height={240}
                  className="w-60 h-60"
                />
                <p className="text-center mt-4 text-[11px] font-black uppercase tracking-widest text-neutral-500">
                  Scan to sign up
                </p>
              </div>
            </div>
            {/* Steps */}
            <div className="space-y-8">
              {[
                { n: "01", title: "Create their profile",     desc: "Enter your parent's details and health context. Takes about 2 minutes." },
                { n: "02", title: "Share the join code",      desc: "A 6-digit code goes to your parent. They enter it in the app and link their smartwatch." },
                { n: "03", title: "Receive weekly summaries", desc: "Every week, a clear email — steps, sleep, heart rate, oxygen, and what to watch." },
              ].map((step) => (
                <div key={step.n} className="flex gap-5 items-start">
                  <div className="shrink-0 w-11 h-11 rounded-full bg-neutral-900 text-white text-sm font-black flex items-center justify-center">
                    {step.n}
                  </div>
                  <div>
                    <h3 className="font-black text-lg mb-1.5">{step.title}</h3>
                    <p className="text-neutral-500 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <footer className="py-16 px-6 bg-neutral-950 text-white">
        <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="font-black text-xl mb-3">CoNucleus</div>
            <p className="text-neutral-500 text-sm leading-relaxed mb-4">
              Passive health monitoring for aging parents.
            </p>
            <p className="text-neutral-600 text-xs">© 2026 CoNucleus</p>
          </div>
          <div>
            <div className="font-black text-xs uppercase tracking-widest text-neutral-500 mb-5">Product</div>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li><a href="https://www.conucleus.com/features" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="https://www.conucleus.com/faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
          <div>
            <div className="font-black text-xs uppercase tracking-widest text-neutral-500 mb-5">Company</div>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li><a href="https://www.conucleus.com/about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="mailto:conuparent@gmail.com" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <div className="font-black text-xs uppercase tracking-widest text-neutral-500 mb-5">Legal</div>
            <ul className="space-y-3 text-sm text-neutral-400">
              <li><a href="https://www.conucleus.com/privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="https://www.conucleus.com/terms" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </footer>

    </div>
  );
}
