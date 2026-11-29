import { useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion';
import { Instagram } from 'lucide-react';

const CHAPTERS = [
  {
    num: '01',
    title: 'Computer Science',
    category: 'EDUCATION',
    description:
      'Pursuing B.Tech in Computer Science and Engineering with AI/ML specialization at SRM University-AP, with a CGPA of 8.64/10.',
    tags: ['SRM University-AP', 'AI/ML', 'Computer Science'],
  },
  {
    num: '02',
    title: 'Personal Projects',
    category: 'BUILDING',
    description:
      'I enjoy transforming ideas into practical applications through personal projects involving software development, Generative AI and intelligent systems.',
    tags: ['RAG', 'Full Stack', 'Generative AI'],
  },
  {
    num: '03',
    title: 'Leadership',
    category: 'EXPERIENCE',
    description:
      'My experience as a Placement Coordinator and Sports Council Member has helped me develop leadership, ownership and teamwork skills.',
    tags: ['Leadership', 'Coordination', 'Teamwork'],
  },
  {
    num: '04',
    title: 'UI/UX & Visual Design',
    category: 'CREATIVE',
    description:
      'I enjoy exploring interface design, visual composition and intuitive user experiences.',
    tags: ['UI/UX', 'Design', 'Creativity'],
  },
  {
    num: '05',
    title: 'Creative Thinking',
    category: 'CREATIVITY',
    description:
      'I enjoy experimenting with ideas, solving problems creatively and building meaningful software experiences.',
    tags: ['Innovation', 'Problem Solving', 'Product Building'],
  },
  {
    num: '06',
    title: 'Technology Exploration',
    category: 'TECHNOLOGY',
    description:
      'I continuously explore Generative AI, LLMs, Spring Boot, RAG systems and emerging technologies.',
    tags: ['GenAI', 'LLMs', 'Spring Boot'],
  },
  {
    num: '07',
    title: 'Always Learning',
    category: 'GROWTH',
    description:
      'Learning, experimenting and building are continuous parts of my journey. I believe in improving my skills through practical experience.',
    tags: ['Learn', 'Experiment', 'Build'],
  },
];

const TOTAL = CHAPTERS.length;

function ChapterIllustration({ index }) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      aria-hidden="true"
      className="w-28 h-28 md:w-36 md:h-36 text-ink/25 shrink-0 select-none"
    >
      {/* Subtle outer editorial circle common across chapters */}
      <circle cx="70" cy="70" r="56" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />

      {index === 0 && (
        <>
          {/* Compass / academic foundation crosshair */}
          <line x1="42" y1="42" x2="98" y2="98" stroke="currentColor" strokeWidth="1.2" />
          <line x1="98" y1="42" x2="42" y2="98" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="70" r="8" fill="#ffffff" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="70" r="2.2" fill="#c2500a" fillOpacity="0.7" />
        </>
      )}

      {index === 1 && (
        <>
          {/* Layered modular architecture blocks */}
          <rect x="44" y="44" width="34" height="34" rx="5" stroke="currentColor" strokeWidth="1.2" />
          <rect x="62" y="62" width="34" height="34" rx="5" stroke="currentColor" strokeWidth="1.2" fill="#ffffff" />
          <line x1="70" y1="74" x2="88" y2="74" stroke="currentColor" strokeWidth="1.1" />
          <line x1="70" y1="82" x2="82" y2="82" stroke="#c2500a" strokeOpacity="0.65" strokeWidth="1.2" />
        </>
      )}

      {index === 2 && (
        <>
          {/* Connected leadership & teamwork triad */}
          <polygon points="70,38 98,88 42,88" stroke="currentColor" strokeWidth="1.15" />
          <circle cx="70" cy="38" r="4.5" fill="#ffffff" stroke="#c2500a" strokeOpacity="0.75" strokeWidth="1.2" />
          <circle cx="98" cy="88" r="4.5" fill="#ffffff" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="42" cy="88" r="4.5" fill="#ffffff" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="71" r="2.5" fill="currentColor" fillOpacity="0.45" />
        </>
      )}

      {index === 3 && (
        <>
          {/* Golden-ratio UI/UX composition grid */}
          <rect x="40" y="44" width="60" height="52" rx="7" stroke="currentColor" strokeWidth="1.2" />
          <line x1="40" y1="58" x2="100" y2="58" stroke="currentColor" strokeWidth="1" />
          <line x1="62" y1="58" x2="62" y2="96" stroke="currentColor" strokeWidth="1" />
          <circle cx="48" cy="51" r="2" fill="#c2500a" fillOpacity="0.7" />
          <circle cx="55" cy="51" r="2" fill="currentColor" fillOpacity="0.4" />
        </>
      )}

      {index === 4 && (
        <>
          {/* Editorial sparkle & orbital ideation rings */}
          <ellipse cx="70" cy="70" rx="38" ry="18" transform="rotate(-30 70 70)" stroke="currentColor" strokeWidth="1.1" />
          <ellipse cx="70" cy="70" rx="38" ry="18" transform="rotate(30 70 70)" stroke="currentColor" strokeWidth="1.1" />
          <path
            d="M70 55C71 64 76 69 85 70C76 71 71 76 70 85C69 76 64 71 55 70C64 69 69 64 70 55Z"
            fill="#c2500a"
            fillOpacity="0.5"
          />
        </>
      )}

      {index === 5 && (
        <>
          {/* Technology & neural exploration graph */}
          <circle cx="70" cy="70" r="28" stroke="currentColor" strokeDasharray="3 4" strokeWidth="1.1" />
          <line x1="70" y1="42" x2="70" y2="98" stroke="currentColor" strokeWidth="1.1" />
          <line x1="42" y1="70" x2="98" y2="70" stroke="currentColor" strokeWidth="1.1" />
          <circle cx="70" cy="70" r="7" fill="#ffffff" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="42" r="3" fill="#c2500a" fillOpacity="0.75" />
          <circle cx="98" cy="70" r="3" fill="currentColor" fillOpacity="0.55" />
        </>
      )}

      {index === 6 && (
        <>
          {/* Continuous growth compass / expanding arcs */}
          <circle cx="70" cy="70" r="34" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <line x1="46" y1="46" x2="94" y2="94" stroke="currentColor" strokeWidth="1.2" />
          <line x1="94" y1="46" x2="46" y2="94" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="70" r="9" fill="#ffffff" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="70" cy="70" r="2.8" fill="#c2500a" fillOpacity="0.75" />
        </>
      )}
    </svg>
  );
}

function StackedChapterCard({ chapter, index, progress, reducedMotion }) {
  // Map continuous scroll progress [0..1] to active chapter index [0..TOTAL-1]
  // delta = index - activeIdx:
  //   delta === 0  -> foreground active card
  //   delta < 0    -> previous cards moving smoothly upward & behind
  //   delta > 0    -> upcoming cards peeking smoothly below & behind
  const y = useTransform(progress, (p) => {
    if (reducedMotion) return 0;
    const active = p * (TOTAL - 1);
    const delta = index - active;
    if (delta < 0) {
      // Previous cards tuck cleanly upward behind the active card
      return Math.max(delta, -3.2) * 38;
    }
    // Upcoming cards stack visibly below the active card
    return Math.min(delta, 3.6) * 42;
  });

  const scale = useTransform(progress, (p) => {
    if (reducedMotion) return 1;
    const active = p * (TOTAL - 1);
    const dist = Math.abs(index - active);
    return Math.max(0.84, 1 - dist * 0.036);
  });

  const opacity = useTransform(progress, (p) => {
    if (reducedMotion) return 1;
    const active = p * (TOTAL - 1);
    const delta = index - active;
    const dist = Math.abs(delta);
    if (dist <= 0.35) return 1;
    const adj = dist - 0.35;
    if (delta < 0) {
      // Previous cards stay subtly visible as layered magazine edges above
      return Math.max(0, 1 - adj * 0.34);
    }
    // Upcoming cards remain layered cleanly beneath
    return Math.max(0, 1 - adj * 0.24);
  });

  const contentOpacity = useTransform(progress, (p) => {
    if (reducedMotion) return 1;
    const active = p * (TOTAL - 1);
    const dist = Math.abs(index - active);
    // Keep foreground card crisp; gently soften interior text on deep background cards
    return Math.max(0.18, 1 - dist * 0.65);
  });

  const zIndex = useTransform(progress, (p) => {
    const active = p * (TOTAL - 1);
    const dist = Math.abs(index - active);
    // Active card strictly sits on top; ties broken in favor of incoming chapter
    return Math.round(500 - dist * 60 + index * 0.1);
  });

  return (
    <motion.article
      style={{ y, scale, opacity, zIndex }}
      aria-label={`Chapter ${chapter.num}: ${chapter.title}`}
      className="absolute inset-x-0 mx-auto w-full max-w-[740px] rounded-[26px] sm:rounded-[30px] bg-white border border-ink/[0.08] shadow-[0_24px_64px_-20px_rgba(18,20,28,0.14),0_4px_16px_-4px_rgba(18,20,28,0.06)] p-6 sm:p-10 md:p-11 will-change-transform"
    >
      {/* Top Row: Chapter Counter + Category */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl sm:text-[1.85rem] font-extrabold tracking-tight text-ink leading-none">
              {chapter.num}
            </span>
            <span className="text-xs sm:text-sm font-semibold text-ink/35">
              / 0{TOTAL}
            </span>
          </div>
          <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/40">
            CHAPTER {chapter.num}
          </p>
        </div>

        <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-accent/85 pt-1">
          {chapter.category}
        </span>
      </div>

      {/* Main Editorial Content + Minimalist Right Illustration */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-8"
      >
        <div className="min-w-0 flex-1">
          <h3 className="text-2xl sm:text-4xl md:text-[2.6rem] font-extrabold tracking-[-0.025em] leading-[1.08] text-ink">
            {chapter.title}
          </h3>

          <p className="mt-4 text-sm sm:text-[15.5px] leading-[1.72] text-ink/65 max-w-lg">
            {chapter.description}
          </p>

          {/* Rounded Editorial Tags */}
          <div className="mt-6 sm:mt-7 flex flex-wrap gap-2">
            {chapter.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-ink/10 bg-[#f9f8f5] px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-ink/70"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Minimalist Abstract Line Illustration */}
        <div className="hidden sm:flex items-center justify-center pl-2">
          <ChapterIllustration index={index} />
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function BeyondCodeSection() {
  const trackRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Update active chapter index only when the rounded integer chapter changes (at most 7 times)
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(TOTAL - 1, Math.max(0, Math.round(latest * (TOTAL - 1))));
    setActiveChapter((prev) => (prev === idx ? prev : idx));
  });

  const progressScaleY = useTransform(scrollYProgress, [0, 1], [0.14, 1]);
  const activeNumLabel = `0${activeChapter + 1}`;

  return (
    <section
      id="beyond"
      className="relative bg-cream scroll-mt-16 pt-20 sm:pt-28 pb-12"
    >
      {/* Centered Editorial Section Heading */}
      <div className="max-w-4xl mx-auto px-5 text-center mb-8 sm:mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/75 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-ink/55 shadow-sm">
            My Journey
          </span>
          <h2 className="mt-5 text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-ink">
            BEYOND CODE
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-ink/55 max-w-md mx-auto leading-relaxed">
            A look at the things I build, explore, and keep learning beyond the code itself.
          </p>
        </motion.div>
      </div>

      {/* Reduced-motion accessible fallback: clean vertical stack without scroll pinning */}
      {prefersReducedMotion ? (
        <div className="max-w-3xl mx-auto px-5 space-y-6 pb-12">
          {CHAPTERS.map((chapter, index) => (
            <article
              key={chapter.num}
              className="rounded-[26px] bg-white border border-ink/[0.08] shadow-soft p-6 sm:p-10"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-2xl font-extrabold text-ink">{chapter.num}</span>
                  <span className="text-xs font-semibold text-ink/35 ml-1.5">/ 0{TOTAL}</span>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/40">
                    CHAPTER {chapter.num}
                  </p>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent/85">
                  {chapter.category}
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-ink">{chapter.title}</h3>
                  <p className="mt-3 text-sm sm:text-base text-ink/65">{chapter.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {chapter.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-ink/10 bg-[#f9f8f5] px-3 py-1 text-[11px] font-semibold text-ink/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="hidden sm:block">
                  <ChapterIllustration index={index} />
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Scroll-Driven Pinned Runway for the 7 Stacked Editorial Cards */
        <div ref={trackRef} className="relative h-[500vh]">
          <div className="sticky top-16 h-[calc(100vh-4rem)] w-full flex items-center justify-center overflow-hidden px-4 sm:px-8">
            {/* Subtle decorative warm ambient editorial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-accent/[0.035] blur-3xl"
            />

            {/* Compact Journey Pill on Mobile / Tablet */}
            <div
              aria-live="polite"
              className="lg:hidden absolute top-4 right-5 z-[600] inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/85 backdrop-blur px-3.5 py-1.5 shadow-sm"
            >
              <span className="text-[11px] font-extrabold text-ink tabular-nums">
                {activeNumLabel}
                <span className="text-ink/35 font-semibold"> / 0{TOTAL}</span>
              </span>
              <span className="h-3 w-px bg-ink/15" />
              <span className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-ink/45">
                Journey
              </span>
            </div>

            {/* Centered 7-Layer Floating Card Stack */}
            <div className="relative w-full max-w-[760px] h-[390px] sm:h-[420px] flex items-center justify-center">
              {CHAPTERS.map((chapter, index) => (
                <StackedChapterCard
                  key={chapter.num}
                  chapter={chapter}
                  index={index}
                  progress={scrollYProgress}
                  reducedMotion={false}
                />
              ))}
            </div>

            {/* Right-Side Editorial Journey Indicator (Desktop) */}
            <aside
              aria-label="Beyond Code chapter progress"
              className="hidden lg:flex flex-col items-center gap-3.5 absolute right-7 xl:right-12 top-1/2 -translate-y-1/2 z-[600] select-none"
            >
              <div className="flex flex-col items-center gap-1.5">
                <span className="w-8 h-8 rounded-full border border-ink/12 bg-white/80 grid place-items-center text-ink/55 shadow-sm">
                  <Instagram size={14} />
                </span>
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-ink/45">
                  LAKSHMI<span className="text-accent">.</span>
                </span>
              </div>

              {/* Vertical Scroll Progress Track */}
              <div className="relative w-[2px] h-16 rounded-full bg-ink/10 overflow-hidden">
                <motion.div
                  style={{ scaleY: progressScaleY, transformOrigin: 'top' }}
                  className="absolute inset-0 bg-accent rounded-full"
                />
              </div>

              {/* Dynamic Chapter Counter */}
              <div className="text-center">
                <p className="text-xs font-extrabold tracking-tight text-ink tabular-nums">
                  {activeNumLabel}{' '}
                  <span className="text-ink/35 font-semibold">/ 0{TOTAL}</span>
                </p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.24em] text-ink/40">
                  JOURNEY
                </p>
              </div>
            </aside>
          </div>
        </div>
      )}
    </section>
  );
}
