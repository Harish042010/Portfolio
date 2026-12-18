import { ArrowDownRight, ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { GITHUB_URL, LINKEDIN_URL } from '../data';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

interface LandingProps {
  onEnter: (x: number, y: number) => void;
}

export default function Landing({ onEnter }: LandingProps) {
  const enterPortfolio = (bounds: DOMRect) => {
    onEnter(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
  };

  return (
    <main className="relative min-h-[100svh] overflow-hidden bg-[#111019] text-cream selection:bg-lilac selection:text-ink">
      <div aria-hidden="true" className="absolute -right-40 -top-48 h-[650px] w-[650px] rounded-full bg-deep/25 blur-[140px]" />
      <div aria-hidden="true" className="absolute -bottom-64 -left-48 h-[620px] w-[620px] rounded-full bg-lilac/15 blur-[150px]" />
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 sm:px-10 lg:px-14">
        <a href="#home" className="font-display text-sm font-black tracking-tight sm:text-base">HARISH<span className="text-lilac">.</span></a>
        <div className="flex items-center gap-3 text-cream/65">
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-full border border-white/10 p-2.5 transition hover:border-lilac/60 hover:text-cream"><GithubIcon className="h-4 w-4" /></a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-full border border-white/10 p-2.5 transition hover:border-lilac/60 hover:text-cream"><LinkedinIcon className="h-4 w-4" /></a>
        </div>
      </header>

      <section id="home" className="relative z-10 mx-auto grid min-h-[calc(100svh-84px)] w-full max-w-7xl items-center gap-12 px-6 pb-16 pt-8 sm:px-10 lg:grid-cols-[1.15fr_.85fr] lg:px-14 lg:pb-24 lg:pt-0">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.045] px-4 py-2 text-[11px] font-semibold uppercase tracking-[.18em] text-cream/75 sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
            Full stack developer <span className="text-cream/30">/</span> AI &amp; DS student
          </div>
          <p className="mb-3 font-mono text-sm text-lilac sm:text-base">Hello, I’m</p>
          <h1 className="font-display text-[clamp(3.8rem,11vw,8.8rem)] font-black leading-[.9] tracking-[-.07em] text-cream">Harish<span className="text-lilac"> H.</span></h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-cream/65 sm:text-xl lg:text-2xl">
            I build thoughtful digital products, from polished interfaces to the systems that power them.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-cream/45"><MapPin className="h-4 w-4 text-lilac" /> Coimbatore, Tamil Nadu, India</div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button onClick={(event) => enterPortfolio(event.currentTarget.getBoundingClientRect())} className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-lilac px-7 font-bold text-ink transition hover:-translate-y-0.5 hover:bg-[#c9baff]" type="button">
              <Sparkles className="h-4 w-4" /> Explore my work <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a href="#about" onClick={(event) => { event.preventDefault(); enterPortfolio(event.currentTarget.getBoundingClientRect()); }} className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/15 px-7 font-semibold text-cream/80 transition hover:border-white/35 hover:text-cream">
              A little about me <ArrowDownRight className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-9 font-mono text-[11px] tracking-wide text-cream/35">REACT · TYPESCRIPT · NODE.JS · AI</p>
        </div>

        <div className="relative mx-auto flex aspect-square w-full max-w-[440px] items-center justify-center lg:justify-self-end">
          <div aria-hidden="true" className="absolute inset-[8%] rounded-full border border-white/10" />
          <div aria-hidden="true" className="absolute inset-[19%] rounded-full border border-dashed border-lilac/25" />
          <div aria-hidden="true" className="absolute left-[14%] top-[23%] h-3 w-3 rounded-full bg-butter shadow-[0_0_22px_rgba(255,233,168,.75)]" />
          <div className="relative flex h-[62%] w-[62%] flex-col justify-between rounded-[2rem] border border-white/15 bg-white/[0.055] p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <div className="flex items-center justify-between"><span className="font-mono text-xs text-cream/45">PROFILE / 001</span><span className="h-2 w-2 rounded-full bg-emerald-400" /></div>
            <div><p className="font-display text-4xl font-black tracking-tight sm:text-5xl">H<span className="text-lilac">.</span></p><p className="mt-3 text-sm leading-relaxed text-cream/60">Curious by nature.<br />Builder by choice.</p></div>
            <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs text-cream/45"><span>SKCET · AI &amp; DS</span><span>2024—28</span></div>
          </div>
          <div className="absolute bottom-[9%] right-0 rounded-2xl border border-white/10 bg-[#191725]/90 px-4 py-3 shadow-xl backdrop-blur"><span className="block font-mono text-[10px] uppercase tracking-wider text-cream/40">Currently building</span><span className="mt-1 block text-sm font-semibold text-cream">Useful things for people</span></div>
        </div>
      </section>
      <div className="absolute bottom-5 left-6 right-6 z-10 flex justify-between font-mono text-[10px] text-cream/30 sm:left-10 sm:right-10 lg:left-14 lg:right-14"><span>© {new Date().getFullYear()} HARISH H.</span><span>SCROLL TO EXPLORE</span></div>
    </main>
  );
}
