import { useRef, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BrainCircuit,
  Check,
  ChevronRight,
  CloudCog,
  Fingerprint,
  Laptop,
  LineChart,
  Paintbrush,
  Route,
  ServerCog,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { tracks } from "../../data/tracks";
import { pipelineStages } from "../../data/pipelineStages";
import { storyAssets } from "../../data/storyAssets";
import { useHomeStoryAnimations } from "../../hooks/useHomeStoryAnimations";

const ICONS = {
  ai: BrainCircuit,
  cloud: CloudCog,
  odoo: ServerCog,
  fullstack: Laptop,
  cyber: ShieldCheck,
  design: Paintbrush,
  growth: LineChart,
};

const rainLines = Array.from({ length: 82 }, (_, index) => ({
  left: `${(index * 37.7) % 100}%`,
  height: 72 + ((index * 17) % 74),
  delay: `${(index % 12) * 0.09}s`,
  opacity: 0.25 + ((index * 13) % 50) / 100,
}));

const particles = Array.from({ length: 42 }, (_, index) => ({
  left: `${(index * 19.3) % 100}%`,
  top: `${(index * 31.9) % 100}%`,
  delay: `${(index % 9) * 0.18}s`,
}));

export default function HomePage() {
  const rootRef = useRef(null);
  useHomeStoryAnimations(rootRef);

  return (
    <main ref={rootRef} className="min-h-screen overflow-hidden bg-[var(--bbt-bg)] text-white">
      <SiteNav />
      <CinematicHero />
      <CampusDiscovery />
      <TrackSelector />
      <PipelineIntro />
      <section className="relative bg-[linear-gradient(180deg,#05060d_0%,#070a17_50%,#05060d_100%)] px-5 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14">
          {pipelineStages.map((stage, index) => (
            <PipelineStage key={stage.key} stage={stage} index={index} />
          ))}
        </div>
      </section>
      <ExpertTrackGrid />
      <FinalCTA />
    </main>
  );
}

function SiteNav() {
  return (
    <nav className="fixed left-1/2 top-4 z-50 w-[calc(100%-1rem)] max-w-7xl -translate-x-1/2 rounded-full border border-[rgba(247,152,29,0.24)] bg-[rgba(5,6,13,0.78)] px-3 py-3 shadow-[0_22px_80px_rgba(0,0,0,0.38)] backdrop-blur-2xl">
      <div className="flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(247,152,29,0.22)] bg-transparent">
            <img src={storyAssets.logo} alt="Big Binary Tech logo" className="h-8 w-8 object-contain" />
          </span>
          <span className="hidden leading-tight sm:block">
            <span className="block text-sm font-black uppercase tracking-[0.26em] text-white">Big Binary Tech</span>
            <span className="block text-xs font-semibold text-[var(--bbt-orange)]">Built for the Gap</span>
          </span>
        </a>
        <div className="hidden items-center gap-6 text-xs font-bold uppercase tracking-[0.16em] text-white/62 md:flex">
          <a href="#tracks" className="transition hover:text-[var(--bbt-orange)]">Tracks</a>
          <a href="#pipeline" className="transition hover:text-[var(--bbt-orange)]">Pipeline</a>
          <a href="#apply" className="transition hover:text-[var(--bbt-orange)]">Apply</a>
        </div>
        <a href="#tracks" className="inline-flex items-center gap-2 rounded-full bg-[var(--bbt-orange)] px-4 py-2 text-sm font-black text-black shadow-[0_0_34px_rgba(247,152,29,0.34)]">
          Explore <ArrowRight size={16} />
        </a>
      </div>
    </nav>
  );
}

function CinematicHero() {
  return (
    <section id="top" className="cinematic-hero relative min-h-screen overflow-hidden">
      <RainLayer />
      <CloudLayer />
      <div className="hero-camera absolute inset-0">
        <ResponsiveStoryImage image={storyAssets.lost} alt="A lost young learner walking through rain" className="absolute inset-0 h-full w-full object-cover opacity-80" priority />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_70%,rgba(247,152,29,0.16),transparent_30%),linear-gradient(90deg,rgba(5,6,13,0.94)_0%,rgba(5,6,13,0.46)_48%,rgba(5,6,13,0.9)_100%)]" />
        <div className="hero-feet absolute bottom-0 left-0 right-0 h-[38vh] bg-[radial-gradient(ellipse_at_42%_80%,rgba(255,255,255,0.2),transparent_18%),linear-gradient(180deg,transparent,#020307_78%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 puddle-reflection" />
        <div className="hero-face absolute right-[8vw] top-[24vh] hidden h-44 w-36 rounded-full border border-white/10 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.2),transparent_22%),rgba(11,17,35,0.56)] shadow-[0_0_60px_rgba(247,152,29,0.15)] lg:block" />
        <div className="hero-destination absolute bottom-[18vh] right-[6vw] hidden max-w-sm rounded-3xl border border-[rgba(247,152,29,0.28)] bg-[rgba(10,18,42,0.58)] p-5 shadow-[0_0_80px_rgba(247,152,29,0.2)] backdrop-blur-xl lg:block">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[var(--bbt-orange)]">Ahead</p>
          <p className="mt-2 text-2xl font-black">Big Binary Tech</p>
          <p className="mt-2 text-sm text-white/70">A glowing entrance in the rain. Direction begins to appear.</p>
        </div>
      </div>
      <div className="hero-copy relative z-20 flex min-h-screen items-end px-5 pb-20 pt-32 sm:items-center sm:pb-0">
        <div className="mx-auto w-full max-w-7xl">
          <p className="mb-5 inline-flex rounded-full border border-[rgba(247,152,29,0.35)] bg-[rgba(247,152,29,0.08)] px-4 py-2 text-xs font-black uppercase tracking-[0.3em] text-[var(--bbt-orange)]">Pre-entry 01</p>
          <h1 className="max-w-4xl text-6xl font-black leading-[0.88] tracking-normal text-white sm:text-8xl lg:text-[9.5rem]">Lost is not the end.</h1>
          <p className="mt-7 max-w-xl text-xl font-semibold text-white/72 sm:text-2xl">It is where direction begins.</p>
          <a href="#discovery" className="mt-9 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white px-6 py-4 text-sm font-black uppercase tracking-[0.14em] text-black shadow-[0_0_60px_rgba(255,255,255,0.18)]">
            Start the Journey <ChevronRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function RainLayer() {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {rainLines.map((line, index) => (
        <span
          className="rain-line absolute top-[-22vh] w-px rounded-full bg-[linear-gradient(180deg,transparent,rgba(210,231,255,0.88),transparent)]"
          key={index}
          style={{ left: line.left, height: line.height, opacity: line.opacity, animationDelay: line.delay }}
        />
      ))}
      <span className="lightning-flash absolute inset-0" />
    </div>
  );
}

function CloudLayer() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-72 overflow-hidden opacity-70">
      <span className="cloud cloud-a" />
      <span className="cloud cloud-b" />
      <span className="cloud cloud-c" />
    </div>
  );
}

function CampusDiscovery() {
  return (
    <section id="discovery" className="campus-discovery relative min-h-screen overflow-hidden bg-[#05060d] px-5 py-24">
      <RainLayer />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_48%,rgba(247,152,29,0.22),transparent_36%),linear-gradient(180deg,#060816,#020307)]" />
      <ResponsiveStoryImage image={storyAssets.discovery} alt="Glowing technology campus entrance in the rain" className="campus-image absolute inset-0 h-full w-full object-cover opacity-64" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,6,13,0.94)_0%,rgba(5,6,13,0.36)_55%,rgba(5,6,13,0.82)_100%)]" />
      <CampusEntrance />
      <div className="relative z-20 mx-auto flex min-h-[calc(100vh-12rem)] max-w-7xl items-center">
        <div className="reveal-up max-w-2xl">
          <p className="mb-5 inline-flex rounded-full border border-[rgba(247,152,29,0.35)] bg-[rgba(247,152,29,0.08)] px-4 py-2 text-xs font-black uppercase tracking-[0.3em] text-[var(--bbt-orange)]">Pre-entry 02</p>
          <h2 className="text-5xl font-black leading-[0.95] sm:text-7xl">He sees a different future.</h2>
          <p className="mt-6 text-xl font-semibold leading-relaxed text-white/72">A place built for people who want direction, skill, discipline, and real opportunity.</p>
        </div>
      </div>
    </section>
  );
}

function CampusEntrance() {
  return (
    <div className="pointer-events-none absolute bottom-[7vh] left-5 right-5 z-20 mx-auto w-[min(46rem,calc(100%-2.5rem))] lg:left-auto lg:right-[5vw] lg:mx-0 lg:max-w-[54vw]">
      <div className="relative rounded-[1.5rem] border border-[rgba(247,152,29,0.24)] bg-[linear-gradient(135deg,rgba(15,28,62,0.76),rgba(5,6,13,0.62))] p-4 shadow-[0_0_110px_rgba(247,152,29,0.22)] backdrop-blur-xl sm:rounded-[2rem] sm:p-7">
        <div className="campus-sign rounded-2xl border border-[rgba(247,152,29,0.32)] bg-black/54 px-4 py-4 text-center text-2xl font-black tracking-normal text-white shadow-[0_0_44px_rgba(247,152,29,0.26)] sm:px-8 sm:py-5 sm:text-4xl">Big Binary Tech</div>
        <div className="mt-5 grid grid-cols-8 gap-2 sm:mt-6 sm:gap-3">
          {Array.from({ length: 32 }, (_, index) => (
            <span key={index} className="h-7 rounded-lg border border-white/8 bg-[rgba(255,255,255,0.06)] window-blink sm:h-12" style={{ animationDelay: `${index * 0.07}s` }} />
          ))}
        </div>
        <span className="circuit-line absolute left-8 top-8 h-px w-48 origin-left bg-[var(--bbt-orange)]" />
        <span className="circuit-line absolute bottom-12 right-9 h-px w-60 origin-left bg-[var(--bbt-orange)]" />
        <span className="people-silhouette absolute -bottom-8 left-24 h-20 w-8 rounded-t-full bg-black/70" />
        <span className="people-silhouette absolute -bottom-8 left-40 h-16 w-7 rounded-t-full bg-black/60" />
        <span className="people-silhouette absolute -bottom-8 left-56 h-24 w-9 rounded-t-full bg-black/75" />
      </div>
    </div>
  );
}

function TrackSelector() {
  const [selectedTrack, setSelectedTrack] = useState(tracks[0]);

  return (
    <section className="track-selector relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#05060d,#091027)] px-5 py-24">
      <ParticleField />
      <ResponsiveStoryImage image={storyAssets.chooseTrack} alt="Learner selecting an expert track in a futuristic lab" className="absolute inset-0 h-full w-full object-cover opacity-28" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,13,0.86),rgba(5,6,13,0.94))]" />
      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-12rem)] max-w-7xl items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="reveal-up">
          <p className="mb-5 inline-flex rounded-full border border-[rgba(247,152,29,0.35)] bg-[rgba(247,152,29,0.08)] px-4 py-2 text-xs font-black uppercase tracking-[0.3em] text-[var(--bbt-orange)]">Pre-entry 03</p>
          <h2 className="text-5xl font-black leading-[0.95] sm:text-7xl">Choose your expert track.</h2>
          <p className="mt-6 text-lg font-semibold leading-relaxed text-white/68">Every track exists because the market lacks qualified talent.</p>
          <div className="floating-ui mt-9 rounded-3xl border border-white/10 bg-[rgba(10,20,48,0.62)] p-5 backdrop-blur-xl">
            <p className="text-xs font-black uppercase tracking-[0.22em] text-white/42">Selected direction</p>
            <p className="mt-2 text-2xl font-black text-[var(--bbt-orange)]">{selectedTrack.title}</p>
            <p className="mt-3 text-sm leading-relaxed text-white/64">{selectedTrack.outcome}</p>
          </div>
        </div>
        <div id="tracks" className="grid gap-3 sm:grid-cols-2">
          {tracks.map((track) => (
            <TrackCard key={track.id} track={track} selected={selectedTrack.id === track.id} onSelect={() => setSelectedTrack(track)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TrackCard({ track, selected, onSelect }) {
  const Icon = ICONS[track.id] || Sparkles;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`track-panel group min-h-48 rounded-3xl border p-5 text-left transition duration-300 ${
        selected
          ? "border-[rgba(247,152,29,0.72)] bg-[rgba(247,152,29,0.12)] shadow-[0_0_42px_rgba(247,152,29,0.22)]"
          : "border-white/10 bg-[rgba(12,21,49,0.62)] hover:border-[rgba(247,152,29,0.45)] hover:bg-[rgba(247,152,29,0.08)]"
      }`}
    >
      <span className="mb-5 flex items-center justify-between gap-4">
        <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-black/25 text-[var(--bbt-orange)]"><Icon size={22} /></span>
        <span className="text-xs font-black text-white/38">{track.number}</span>
      </span>
      <span className="block text-xl font-black leading-tight text-white">{track.title}</span>
      <span className="mt-3 block text-sm leading-relaxed text-white/62">{track.outcome}</span>
      <span className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-[var(--bbt-orange)]">View Roadmap <ArrowRight size={14} /></span>
    </button>
  );
}

function PipelineIntro() {
  return (
    <section id="pipeline" className="pipeline-intro relative overflow-hidden bg-[#05060d] px-5 py-24 sm:py-32">
      <ParticleField />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="reveal-up max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-[rgba(247,152,29,0.35)] bg-[rgba(247,152,29,0.08)] px-4 py-2 text-xs font-black uppercase tracking-[0.3em] text-[var(--bbt-orange)]">Professional pipeline</p>
          <h2 className="text-5xl font-black leading-[0.95] sm:text-7xl">One pipeline. Seven expert tracks.</h2>
          <p className="mt-6 text-lg font-semibold leading-relaxed text-white/68">The track changes. The professional journey stays the same.</p>
        </div>
        <PipelineTimeline />
      </div>
    </section>
  );
}

function PipelineTimeline() {
  return (
    <div className="relative mt-20 rounded-[2rem] border border-white/10 bg-[rgba(10,20,48,0.48)] p-6 shadow-[0_0_90px_rgba(10,20,48,0.36)] backdrop-blur-xl">
      <div className="absolute left-10 right-10 top-1/2 hidden h-px -translate-y-1/2 bg-white/12 md:block" />
      <div className="pipeline-line-fill absolute left-10 right-10 top-1/2 hidden h-px origin-left -translate-y-1/2 bg-[var(--bbt-orange)] shadow-[0_0_24px_rgba(247,152,29,0.72)] md:block" />
      <div className="grid gap-4 md:grid-cols-4">
        {pipelineStages.map((stage) => (
          <div key={stage.key} className="pipeline-node relative rounded-3xl border border-white/10 bg-black/25 p-5">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[var(--bbt-orange)]">Stage {stage.number}</p>
            <p className="mt-3 text-3xl font-black">{stage.title}</p>
            <p className="mt-2 text-sm text-white/60">{stage.subcopy}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PipelineStage({ stage, index }) {
  const reverse = index % 2 === 1;

  return (
    <article className={`pipeline-stage grid items-center gap-8 lg:grid-cols-2 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
      <div className="reveal-up">
        <p className="mb-4 inline-flex rounded-full border border-[rgba(247,152,29,0.34)] bg-[rgba(247,152,29,0.08)] px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-[var(--bbt-orange)]">{stage.label}</p>
        <h2 className="text-5xl font-black leading-none sm:text-7xl">{stage.title}</h2>
        <p className="mt-4 text-2xl font-black text-[var(--bbt-orange)]">{stage.subcopy}</p>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/66">{stage.description}</p>
        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {stage.checklist.map((item) => (
            <div key={item} className="stage-check flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-3 text-sm font-bold text-white/74">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--bbt-orange)] text-black"><Check size={15} strokeWidth={4} /></span>
              {item}
            </div>
          ))}
        </div>
      </div>
      <div className="relative min-h-[34rem] overflow-hidden rounded-[2rem] border border-white/10 bg-[rgba(10,20,48,0.62)] shadow-[0_0_90px_rgba(0,0,0,0.3)]">
        <ResponsiveStoryImage image={stage.image} alt={`${stage.title} stage at Big Binary Tech`} className="stage-art absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,6,13,0.02),rgba(5,6,13,0.72)_78%,rgba(5,6,13,0.94))]" />
        <div className="absolute left-5 right-5 top-5 grid gap-3 sm:grid-cols-2">
          {stage.ui.map((item, chipIndex) => (
            <span key={item} className="dashboard-chip rounded-2xl border border-[rgba(247,152,29,0.24)] bg-black/44 px-4 py-3 text-xs font-black uppercase tracking-[0.14em] text-white/76 backdrop-blur-xl" style={{ transitionDelay: `${chipIndex * 80}ms` }}>
              {item}
            </span>
          ))}
        </div>
        <CharacterTransformation stage={stage} />
      </div>
    </article>
  );
}

function CharacterTransformation({ stage }) {
  return (
    <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-white/10 bg-[rgba(5,6,13,0.72)] p-5 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-white/38">Transformation lock</p>
          <p className="mt-1 text-2xl font-black text-white">{stage.title}</p>
        </div>
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--bbt-orange)] text-black shadow-[0_0_34px_rgba(247,152,29,0.34)]">
          <BadgeCheck size={28} />
        </span>
      </div>
    </div>
  );
}

function ExpertTrackGrid() {
  return (
    <section className="relative bg-[linear-gradient(180deg,#05060d,#080d1c)] px-5 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="reveal-up max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-[rgba(247,152,29,0.35)] bg-[rgba(247,152,29,0.08)] px-4 py-2 text-xs font-black uppercase tracking-[0.3em] text-[var(--bbt-orange)]">Seven expert tracks</p>
          <h2 className="text-5xl font-black leading-[0.95] sm:text-7xl">Choose the track. Follow the pipeline.</h2>
          <p className="mt-6 text-lg font-semibold leading-relaxed text-white/68">Every track moves through Trainee, Internee, Shadow, and Expert.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tracks.map((track) => {
            const Icon = ICONS[track.id] || Fingerprint;
            return (
              <article key={track.id} className="reveal-up rounded-[1.75rem] border border-white/10 bg-[rgba(10,20,48,0.56)] p-6 transition duration-300 hover:border-[rgba(247,152,29,0.42)] hover:shadow-[0_0_42px_rgba(247,152,29,0.12)]">
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[rgba(247,152,29,0.12)] text-[var(--bbt-orange)]"><Icon size={24} /></span>
                  <span className="text-xs font-black text-white/36">{track.number}</span>
                </div>
                <h3 className="mt-7 text-2xl font-black leading-tight">{track.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/62">{track.gap}</p>
                <p className="mt-4 text-sm font-bold leading-relaxed text-white/78">{track.outcome}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {track.skills.map((skill) => (
                    <span key={skill} className="rounded-full border border-white/10 bg-white/[0.045] px-3 py-1 text-xs font-bold text-white/58">{skill}</span>
                  ))}
                </div>
                <a href="#apply" className="mt-7 inline-flex items-center gap-2 text-sm font-black text-[var(--bbt-orange)]">View Track <ArrowRight size={16} /></a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="apply" className="final-cta relative min-h-screen overflow-hidden bg-[#030407] px-5 py-20">
      <ParticleField />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(247,152,29,0.18),transparent_38%),linear-gradient(180deg,#080d1c,#030407)]" />
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-10rem)] max-w-5xl flex-col items-center justify-center pt-12 text-center sm:pt-16">
        <AnimatedLogoMark />
        <p className="reveal-up mt-7 inline-flex rounded-full border border-[rgba(247,152,29,0.35)] bg-[rgba(247,152,29,0.08)] px-4 py-2 text-xs font-black uppercase tracking-[0.3em] text-[var(--bbt-orange)]">Built for the Gap</p>
        <h2 className="reveal-up mt-6 text-6xl font-black leading-[0.88] sm:text-8xl">From Trainee to Expert.</h2>
        <p className="reveal-up mt-7 max-w-2xl text-xl font-semibold leading-relaxed text-white/68">One pipeline. Seven expert tracks. Built for the gap.</p>
        <div className="reveal-up mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <a href="#tracks" className="inline-flex items-center justify-center gap-3 rounded-full bg-[var(--bbt-orange)] px-7 py-4 text-sm font-black uppercase tracking-[0.14em] text-black shadow-[0_0_44px_rgba(247,152,29,0.32)]">
            Explore Expert Tracks <Route size={18} />
          </a>
          <a href="mailto:admissions@bbt.edu.pk" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/8 px-7 py-4 text-sm font-black uppercase tracking-[0.14em] text-white backdrop-blur-xl">
            Apply Now <ArrowRight size={18} />
          </a>
        </div>
        <div className="reveal-up mt-12 flex flex-wrap items-center justify-center gap-3 text-sm font-black text-white/54">
          {pipelineStages.map((stage, index) => (
            <span key={stage.key} className="inline-flex items-center gap-3">
              <span>{stage.title}</span>
              {index < pipelineStages.length - 1 && <ChevronRight size={16} className="text-[var(--bbt-orange)]" />}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function AnimatedLogoMark() {
  return (
    <div className="relative grid h-40 w-40 place-items-center rounded-[2rem] border border-[rgba(247,152,29,0.28)] bg-transparent shadow-[0_0_100px_rgba(247,152,29,0.2)]">
      <svg className="absolute -inset-16 h-[18rem] w-[18rem]" viewBox="0 0 288 288" fill="none" aria-hidden="true">
        <path className="final-circuit" pathLength="360" d="M144 10v54M144 224v54M10 144h54M224 144h54M64 64l40 40M184 184l40 40M224 64l-40 40M104 184l-40 40" stroke="var(--bbt-orange)" strokeWidth="2" strokeLinecap="round" strokeDasharray="360" />
      </svg>
      <img src={storyAssets.logo} alt="Big Binary Tech logo" className="relative z-10 h-28 w-28 object-contain" loading="lazy" />
    </div>
  );
}

function ResponsiveStoryImage({ image, alt, className, priority = false }) {
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={image.mobile} />
      <img
        src={image.desktop}
        alt={alt}
        className={className}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}

function ParticleField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle, index) => (
        <span key={index} className="particle absolute h-1 w-1 rounded-full bg-[var(--bbt-orange)] opacity-20" style={{ left: particle.left, top: particle.top, animationDelay: particle.delay }} />
      ))}
    </div>
  );
}
