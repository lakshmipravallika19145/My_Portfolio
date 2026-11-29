import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import HangingIdCard from './HangingIdCard.jsx';

const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const textItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function AboutSection() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Gentle scroll-linked lift for the curved bottom transition wave (stays flush with Skills below)
  const waveY = useTransform(scrollYProgress, [0.5, 0.95], prefersReducedMotion ? [0, 0] : [18, 0]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-cream min-h-screen flex flex-col justify-center scroll-mt-16 overflow-x-clip pt-14 pb-32 sm:pt-20 sm:pb-40"
    >
      {/* Subtle top editorial hairline rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-ink/10 to-transparent"
      />

      {/* Minimalist floating background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[8%] w-52 h-52 rounded-full bg-accent/[0.045] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-36 left-[6%] w-64 h-64 rounded-full bg-[#e39b4f]/[0.06] blur-3xl"
      />

      {/* Main Two-Column Editorial Container */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Hanging SRM University-AP Student ID Card */}
          <div className="lg:col-span-5 flex justify-center">
            <HangingIdCard />
          </div>

          {/* Right Column: Editorial Introduction */}
          <motion.div
            className="lg:col-span-7 lg:pl-6 max-w-2xl mx-auto lg:mx-0"
            variants={textContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.22 }}
          >
            {/* Editorial Kicker */}
            <motion.div
              variants={textItemVariants}
              className="flex items-center gap-2.5 mb-3"
            >
              <span className="w-7 h-[2px] bg-accent rounded-full" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-accent">
                About Me
              </span>
            </motion.div>

            {/* Large Bold Editorial Heading */}
            <motion.div variants={textItemVariants} className="relative inline-block">
              <h2 className="text-5xl sm:text-6xl lg:text-[4.75rem] font-extrabold tracking-[-0.03em] leading-[0.98] text-ink">
                HELLO<span className="text-accent">!</span>
              </h2>
              {/* Subtle orange editorial sparkle next to heading */}
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                className="hidden sm:block absolute -top-2 -right-7 text-accent/85"
              >
                <path
                  d="M12 1.5C12.7 7.2 16.8 11.3 22.5 12C16.8 12.7 12.7 16.8 12 22.5C11.3 16.8 7.2 12.7 1.5 12C7.2 11.3 11.3 7.2 12 1.5Z"
                  fill="currentColor"
                />
              </svg>
            </motion.div>

            {/* Lead Name Line */}
            <motion.p
              variants={textItemVariants}
              className="mt-7 text-xl sm:text-2xl font-medium text-ink/90 leading-snug"
            >
              I&apos;m{' '}
              <span className="font-bold text-ink underline decoration-accent/45 decoration-[3px] underline-offset-[5px]">
                Lakshmi Pravallika Kattamuri
              </span>
              .
            </motion.p>

            {/* Structured Editorial Paragraphs */}
            <div className="mt-6 space-y-5 text-[15.5px] sm:text-[17px] leading-[1.82] text-ink/75">
              <motion.p variants={textItemVariants}>
                I&apos;m a{' '}
                <strong className="font-semibold text-ink">
                  Computer Science undergraduate
                </strong>{' '}
                specializing in{' '}
                <strong className="font-semibold text-ink">
                  Artificial Intelligence and Machine Learning
                </strong>{' '}
                at{' '}
                <strong className="font-semibold text-ink">SRM University-AP</strong>,
                with a CGPA of{' '}
                <strong className="font-bold text-accent">8.64/10</strong>.
              </motion.p>

              <motion.p variants={textItemVariants}>
                I enjoy building{' '}
                <strong className="font-semibold text-ink">
                  intelligent applications
                </strong>
                , developing{' '}
                <strong className="font-semibold text-ink">backend systems</strong> and
                exploring{' '}
                <strong className="font-semibold text-ink">Generative AI</strong>.
              </motion.p>

              <motion.p variants={textItemVariants}>
                I have practical experience through internships and projects involving{' '}
                <strong className="font-semibold text-ink">Java</strong>,{' '}
                <strong className="font-semibold text-ink">Spring Boot</strong>,{' '}
                <strong className="font-semibold text-ink">React</strong>,{' '}
                <strong className="font-semibold text-ink">Python</strong>,{' '}
                <strong className="font-semibold text-ink">Machine Learning</strong> and{' '}
                <strong className="font-semibold text-ink">RAG systems</strong>.
              </motion.p>

              <motion.p variants={textItemVariants}>
                My goal is to build{' '}
                <strong className="font-semibold text-ink">
                  impactful software solutions
                </strong>{' '}
                and continuously grow as a{' '}
                <strong className="font-semibold text-ink">software engineer</strong>.
              </motion.p>
            </div>

            {/* Minimal Editorial Highlights Strip */}
            <motion.div
              variants={textItemVariants}
              className="mt-9 pt-7 border-t border-ink/10 flex flex-wrap items-center gap-x-8 gap-y-4"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                  8.64<span className="text-accent text-lg font-bold">/10</span>
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-ink/50 font-medium mt-0.5">
                  Academic CGPA
                </p>
              </div>
              <span aria-hidden="true" className="hidden sm:block h-8 w-px bg-ink/10" />
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                  2<span className="text-accent">+</span>
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-ink/50 font-medium mt-0.5">
                  Tech Internships
                </p>
              </div>
              <span aria-hidden="true" className="hidden sm:block h-8 w-px bg-ink/10" />
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
                  5<span className="text-accent">+</span>
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-ink/50 font-medium mt-0.5">
                  Featured Projects
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Curved / Wavy Bottom Section Transition into "MY SKILLSET" */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px inset-x-0 w-full overflow-hidden leading-none z-10"
      >
        <motion.div style={{ y: waveY }} className="w-full">
          <svg
            viewBox="0 0 1440 156"
            preserveAspectRatio="none"
            className="block w-full h-[76px] sm:h-[106px] lg:h-[128px]"
          >
            {/* Subtle orange editorial wave contour */}
            <path
              d="M0,74 C280,14 540,126 860,64 C1110,16 1290,46 1440,78"
              fill="none"
              stroke="#c2500a"
              strokeOpacity="0.28"
              strokeWidth="2"
            />
            {/* Smooth organic curved transition into Skills section surface (extended skirt prevents any seam) */}
            <path
              d="M0,86 C290,22 555,128 872,70 C1120,24 1300,54 1440,86 L1440,158 L0,158 Z"
              fill="#faf8f5"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
