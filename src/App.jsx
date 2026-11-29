import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp, ArrowRight, Menu, X, Download, Code2, Sparkles, Star, Send, Award, Users, Trophy } from 'lucide-react';
import * as D from './data.js';
import AboutSection from './components/AboutSection.jsx';
import HeroVideoMonitor from './components/HeroVideoMonitor.jsx';
import BeyondCodeSection from './components/BeyondCodeSection.jsx';

const Reveal = ({ children, delay = 0, className = '' }) => (<motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .7, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>);
const Head = ({ kicker, title, sub }) => (<Reveal className="text-center mb-14"><p className="text-xs tracking-[.25em] uppercase text-accent font-semibold">{kicker}</p><h2 className="text-3xl sm:text-5xl font-extrabold mt-3">{title}</h2>{sub && <p className="text-black/60 mt-3 max-w-xl mx-auto">{sub}</p>}</Reveal>);
const Sec = ({ id, children, className = '' }) => (<section id={id} className={`max-w-6xl mx-auto px-5 py-24 scroll-mt-16 ${className}`}>{children}</section>);

function Intro({ done }) {
  useEffect(() => { const t = setTimeout(done, 2600); return () => clearTimeout(t) }, []);
  return (<motion.div className="fixed inset-0 z-[100] bg-cream grid place-items-center" exit={{ y: '-100%' }} transition={{ duration: .9, ease: [.76, 0, .24, 1] }}>
    <div className="text-center overflow-hidden"><motion.h1 initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: .9, ease: [.22, 1, .36, 1] }} className="text-4xl sm:text-7xl font-extrabold tracking-tight">LAKSHMI PRAVALLIKA<span className="text-accent">.</span></motion.h1>
      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: .8, duration: .8 }} className="h-0.5 bg-accent mx-auto mt-4 w-24 origin-left" />
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="text-xs tracking-[.3em] uppercase text-black/50 mt-4">Software Developer · AI/ML</motion.p></div></motion.div>);
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (<header className="fixed top-0 inset-x-0 z-50 bg-cream/80 backdrop-blur border-b border-black/5"><nav aria-label="Main" className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
    <a href="#home" className="font-extrabold text-lg">LAKSHMI<span className="text-accent">.</span></a>
    <ul className="hidden md:flex gap-7 text-sm font-medium">{D.nav.map(n => <li key={n}><a className="hover:text-accent transition" href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul>
    <a href="#contact" className="btn bg-ink text-white hidden md:inline-flex">Hire Me</a>
    <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></nav>
    <AnimatePresence>{open && <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="md:hidden overflow-hidden bg-cream px-5 pb-4">{D.nav.map(n => <li key={n}><a onClick={() => setOpen(false)} className="block py-3 font-medium border-b border-black/5" href={`#${n.toLowerCase()}`}>{n}</a></li>)}</motion.ul>}</AnimatePresence></header>);
}

function Typing() {
  const [i, setI] = useState(0), [t, setT] = useState(''), [del, setDel] = useState(false);
  useEffect(() => {
    const w = D.roles[i]; const id = setTimeout(() => {
      if (!del) { setT(w.slice(0, t.length + 1)); if (t.length + 1 === w.length) setTimeout(() => setDel(true), 1200) }
      else { setT(w.slice(0, t.length - 1)); if (t.length - 1 === 0) { setDel(false); setI((i + 1) % D.roles.length) } }
    }, del ? 40 : 80); return () => clearTimeout(id)
  }, [t, del, i]);
  return <span className="text-accent" aria-live="off">{t}<span className="animate-pulse">|</span></span>;
}

const Social = () => (<div className="flex gap-3">{[[Github, D.GH, 'GitHub'], [Linkedin, D.LI, 'LinkedIn'], [Mail, `mailto:${D.EMAIL}`, 'Email']].map(([I, h, l]) => <a key={l} href={h} target={l === 'Email' ? undefined : '_blank'} rel="noreferrer" aria-label={l} className="w-10 h-10 grid place-items-center rounded-full border border-black/15 hover:bg-ink hover:text-white transition"><I size={17} /></a>)}</div>);

function Hero() {
  return (<section id="home" className="min-h-screen max-w-6xl mx-auto px-5 pt-28 pb-16 grid md:grid-cols-2 gap-10 items-center relative">
    <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.6, duration: .8 }}>
      <h1 className="text-4xl sm:text-6xl font-extrabold leading-[1.05]">Hi, I'm Lakshmi Pravallika,<br /><Typing /></h1>
      <p className="mt-6 text-black/65 max-w-md">CSE (AI/ML) undergraduate at SRM University-AP. I build intelligent applications and dependable backend systems, and turn ideas into practical products.</p>
      <div className="flex flex-wrap gap-3 mt-8"><a href="#projects" className="btn bg-ink text-white">View My Projects <ArrowRight size={16} /></a><a href="#contact" className="btn border border-black/15 bg-white">Contact Me</a><a href="/Lakshmi_Pravallika_Kattamuri_Resume.pdf" download className="btn border border-black/15"><Download size={16} />Download Resume</a></div>
      <div className="mt-8"><Social /></div></motion.div>
    <motion.div initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.8, duration: .9 }} className="relative pb-6">
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 5 }}><HeroVideoMonitor src="/media/hero-intro.mp4" poster="/media/hero-poster.jpg" /></motion.div>
      <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: 'linear' }} className="absolute -top-6 -right-2 text-accent"><Sparkles /></motion.span>
      <motion.span animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute -bottom-2 -left-3 card px-3 py-2 text-xs font-semibold flex items-center gap-2"><Code2 size={14} className="text-accent" />Java · Spring · GenAI</motion.span></motion.div></section>);
}

function About() {
  return <AboutSection />;
}

function Skills() {
 return(<div className="bg-[#faf8f5] relative"><Sec id="skills" className="pt-16 pb-24"><Head kicker="Technical Stack" title="MY SKILLSET" sub="Languages, frameworks, databases and engineering fundamentals."/>
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">{Object.entries(D.skills).map(([g,list],gi)=><Reveal key={g} delay={gi*.08}><div className="card p-6 h-full"><h3 className="font-semibold text-sm text-accent mb-4">{g}</h3><ul className="space-y-2">{list.map(s=><motion.li whileHover={{x:6}} key={s} className="flex items-center gap-2 text-sm font-medium"><Star size={12} className="text-accent"/>{s}</motion.li>)}</ul></div></Reveal>)}</div>
  <Head kicker="Process" title="How I Build" sub="A simple loop that keeps the work honest."/>
  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{D.process.map(([t,d],i)=><Reveal key={t} delay={i*.1}><motion.div whileHover={{y:-6}} className="card p-6 h-full"><span className="text-4xl font-extrabold text-accent/80">0{i+1}</span><h3 className="font-bold mt-3">{t}</h3><p className="text-sm text-black/60 mt-2">{d}</p></motion.div></Reveal>)}</div></Sec>
  <div aria-hidden="true" className="pointer-events-none w-full leading-none overflow-hidden"><svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block w-full h-[38px] sm:h-[52px]"><path d="M0,18 C420,72 1020,-6 1440,42 L1440,72 L0,72 Z" fill="#f4f2ee"/></svg></div></div >);
}

function Projects() {
  return (<Sec id="projects"><Head kicker="Selected Work" title="Work That Speaks for Itself" />
    <div className="space-y-8">{D.projects.map((p, i) => <Reveal key={p.name}><motion.article whileHover={{ y: -6 }} className="card grid md:grid-cols-5 overflow-hidden">
      <div className="md:col-span-2 bg-ink text-white p-6 sm:p-8 flex flex-col justify-between gap-4 min-h-[200px]">
        <span className={p.img ? 'text-4xl font-extrabold text-white/20 leading-none' : 'text-6xl font-extrabold text-white/15'}>0{i + 1}</span>
        {p.img && <div className="rounded-xl overflow-hidden border border-white/15 bg-white shadow-md"><img src={p.img} alt={`${p.name} preview`} loading="lazy" className="w-full h-auto object-cover" /></div>}
        <div className="flex flex-wrap gap-2">{p.tech.map(t => <span key={t} className="text-xs px-3 py-1 rounded-full bg-white/10">{t}</span>)}</div>
      </div>
      <div className="md:col-span-3 p-8"><h3 className="text-xl sm:text-2xl font-bold">{p.name}</h3><p className="text-black/65 mt-3 text-sm">{p.desc}</p><ul className="mt-4 space-y-1.5 text-sm">{p.points.map(x => <li key={x} className="flex gap-2"><span className="text-accent">•</span>{x}</li>)}</ul>
        <a href={p.gh} target="_blank" rel="noreferrer" className="btn bg-ink text-white mt-6"><Github size={16} />GitHub</a></div></motion.article></Reveal>)}</div></Sec>);
}

function Experience() {
  return (<Sec id="experience"><Head kicker="Journey" title="Work Experience" />
    <div className="grid md:grid-cols-2 gap-6">{D.jobs.map((j, i) => <Reveal key={j.role} delay={i * .1}><div className="card p-8 h-full"><p className="text-xs text-accent font-semibold">{j.when}</p><h3 className="text-xl font-bold mt-2">{j.role}</h3><p className="text-black/60 text-sm">{j.org}</p><ul className="mt-5 space-y-2 text-sm">{j.pts.map(x => <li key={x} className="flex gap-2"><span className="text-accent">•</span>{x}</li>)}</ul></div></Reveal>)}</div></Sec>);
}

function Beyond() {
  return <BeyondCodeSection />;
}

function Certs() {
  return (<Sec id="certs"><div className="grid md:grid-cols-2 gap-10">
    <Reveal><h2 className="text-2xl sm:text-3xl font-extrabold mb-6">Certifications</h2><div className="space-y-4">{D.certs.map(c => <div key={c} className="card p-5 flex items-center gap-4"><Award className="text-accent shrink-0" /><span className="font-medium text-sm">{c}</span></div>)}</div></Reveal>
    <Reveal delay={.1}><h2 className="text-2xl sm:text-3xl font-extrabold mb-6">Leadership</h2><div className="space-y-4">{D.lead.map(([t, d], i) => <div key={t} className="card p-5 flex gap-4">{i < 2 ? (i ? <Trophy className="text-accent shrink-0" /> : <Users className="text-accent shrink-0" />) : <Award className="text-accent shrink-0" />}<div><h3 className="font-semibold text-sm">{t}</h3><p className="text-sm text-black/60">{d}</p></div></div>)}</div></Reveal></div></Sec>);
}

function Soft() {
  return (<Sec id="soft"><Head kicker="Core Competencies" title="Professional Soft Skills" />
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{D.soft.map(([t, d], i) => <Reveal key={t} delay={(i % 4) * .07}><motion.div whileHover={{ y: -5 }} className="card p-6 h-full"><Sparkles size={18} className="text-accent" /><h3 className="font-semibold mt-3">{t}</h3><p className="text-sm text-black/60 mt-1">{d}</p></motion.div></Reveal>)}</div></Sec>);
}

function ContactField({ k, label, type = 'text', area, value, error, onChange, disabled }) {
  const C = area ? 'textarea' : 'input';
  return (
    <div>
      <label htmlFor={k} className="text-sm font-medium">{label}</label>
      <C
        id={k}
        name={k}
        type={area ? undefined : type}
        rows={area ? 5 : undefined}
        value={value}
        onChange={onChange}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={error ? `${k}-e` : undefined}
        className="mt-1 w-full rounded-xl border border-black/15 bg-white px-4 py-2.5 text-sm disabled:opacity-60"
      />
      {error && <p id={`${k}-e`} role="alert" className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}

function Contact() {
  const [f, setF] = useState({ name: '', email: '', subject: '', message: '' });
  const [err, setErr] = useState({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const set = (k) => (e) => {
    const val = e.target.value;
    setF((prev) => ({ ...prev, [k]: val }));
    if (err[k]) setErr((prev) => ({ ...prev, [k]: '' }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const x = {};
    if (f.name.trim().length < 2) x.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) x.email = 'Please enter a valid email address.';
    if (f.subject.trim().length < 3) x.subject = 'Please add a subject.';
    if (f.message.trim().length < 10) x.message = 'Message should be at least 10 characters.';
    setErr(x);
    if (Object.keys(x).length) {
      setStatus({ type: '', text: '' });
      return;
    }

    setSending(true);
    setStatus({ type: '', text: '' });
    try {
      const web3Key = import.meta.env.VITE_WEB3FORMS_KEY || '3c18a5be-bba2-4d14-903e-6d251f3d1304';
      let res;
      let data = {};

      if (web3Key) {
        res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3Key,
            name: f.name.trim(),
            email: f.email.trim(),
            replyto: f.email.trim(),
            subject: `[Portfolio] ${f.subject.trim()}`,
            message: f.message.trim(),
            from_name: 'Portfolio Contact Form',
          }),
        });
        data = await res.json().catch(() => ({}));
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Could not deliver message right now.');
        }
      } else {
        res = await fetch(`https://formsubmit.co/ajax/${D.EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: f.name.trim(),
            email: f.email.trim(),
            _replyto: f.email.trim(),
            _subject: `[Portfolio] ${f.subject.trim()}`,
            subject: f.subject.trim(),
            message: f.message.trim(),
            _template: 'table',
            _captcha: 'false',
          }),
        });
        data = await res.json().catch(() => ({}));
        if (!res.ok || data.success === 'false' || data.success === false) {
          throw new Error(data.message || 'Could not deliver message right now.');
        }
      }

      setF({ name: '', email: '', subject: '', message: '' });
      setStatus({
        type: 'success',
        text: `Message sent successfully to ${D.EMAIL}! Thank you for reaching out.`,
      });
    } catch (error) {
      const reason = error instanceof Error && error.message ? error.message : '';
      const isActivation = /activat/i.test(reason);
      setStatus({
        type: isActivation ? 'success' : 'error',
        text: isActivation
          ? `One-time setup: please open ${D.EMAIL} and click the FormSubmit activation link, then future messages will arrive automatically.`
          : `${reason ? `${reason} ` : ''}You can also email directly at ${D.EMAIL}.`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <Sec id="contact">
      <div className="grid md:grid-cols-2 gap-12 items-start">
        <Reveal>
          <h2 className="text-4xl sm:text-6xl font-extrabold leading-tight">
            Let's Build Something <span className="underline decoration-accent decoration-4 underline-offset-8">Meaningful.</span>
          </h2>
          <p className="mt-6 text-black/65 max-w-md">Have an opportunity, idea or interesting project? I'd love to connect and collaborate.</p>
          <div className="mt-6 space-y-2 text-sm">
            <a className="flex items-center gap-2 hover:text-accent" href={`mailto:${D.EMAIL}`}><Mail size={16} />{D.EMAIL}</a>
            <a className="flex items-center gap-2 hover:text-accent" href={D.GH} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>
            <a className="flex items-center gap-2 hover:text-accent" href={D.LI} target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn</a>
          </div>
        </Reveal>
        <Reveal delay={.1}>
          <form onSubmit={submit} noValidate className="card p-7 space-y-4">
            <h3 className="font-bold text-lg">Tell me about your idea.</h3>
            <ContactField k="name" label="Name" value={f.name} error={err.name} onChange={set('name')} disabled={sending} />
            <ContactField k="email" label="Email" type="email" value={f.email} error={err.email} onChange={set('email')} disabled={sending} />
            <ContactField k="subject" label="Subject" value={f.subject} error={err.subject} onChange={set('subject')} disabled={sending} />
            <ContactField k="message" label="Message" area value={f.message} error={err.message} onChange={set('message')} disabled={sending} />
            <button className="btn bg-ink text-white w-full justify-center disabled:opacity-60" type="submit" disabled={sending}>
              <Send size={16} />{sending ? 'Sending...' : 'Send Message'}
            </button>
            {status.text && (
              <p
                role="status"
                className={`text-sm ${status.type === 'success' ? 'text-emerald-700 font-medium' : 'text-red-600'}`}
              >
                {status.text}
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </Sec>
  );
}

function Footer({ top }) {
  return (<footer className="border-t border-black/10"><div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row gap-6 items-center justify-between text-sm">
    <div><p className="font-bold">Lakshmi Pravallika Kattamuri<span className="text-accent">.</span></p><p className="text-black/50">© {new Date().getFullYear()} All rights reserved.</p></div>
    <ul className="flex flex-wrap gap-5 justify-center">{D.nav.map(n => <li key={n}><a className="hover:text-accent" href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul><Social /></div>
    {top && <a href="#home" aria-label="Back to top" className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-ink text-white grid place-items-center shadow-soft"><ArrowUp size={18} /></a>}</footer>);
}

export default function App() {
  const [intro, setIntro] = useState(true), [top, setTop] = useState(false);
  useEffect(() => { const f = () => setTop(scrollY > 600); addEventListener('scroll', f); return () => removeEventListener('scroll', f) }, []);
  return (<><AnimatePresence>{intro && <Intro done={() => setIntro(false)} />}</AnimatePresence><Nav /><main><Hero /><About /><Skills /><Projects /><Experience /><Beyond /><Certs /><Soft /><Contact /></main><Footer top={top} /></>);
}
