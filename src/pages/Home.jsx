import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, Award, BarChart3, BookOpen, CalendarDays, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck,
  Clock, Crown, FileText, FolderOpen, GraduationCap, Headphones, Mail, MapPin, Megaphone, MessageSquare, MonitorPlay, Phone,
  PlayCircle, Quote, Radio, Shield, Sparkles, Target, Trophy, Users, Wallet,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'
import Logo, { logoSrc } from '../components/Logo'
import Modal from '../components/Modal'
import Navbar, { scrollToSection } from '../components/Navbar'
import { Badge, Button, Field, Select } from '../components/ui'
import { useApp } from '../context/AppContext'
import { academy, courses, faqs, formatINR, landingStats, testimonials } from '../data/mockData'
import { cn, isEmail, isPhone } from '../lib/utils'

// ── Small helpers ────────────────────────────────────────────
function SectionTitle({ kicker, title, text, light, center = true }) {
  return (
    <div className={cn('mb-12 max-w-2xl', center && 'mx-auto text-center')}>
      {kicker && (
        <p className={cn('mb-3 inline-flex items-center gap-2 text-sm font-semibold', light ? 'text-gold-400' : 'text-royal-600')}>
          <Crown className="size-4" /> {kicker}
        </p>
      )}
      <h2 className={cn('text-3xl leading-[1.1] font-extrabold tracking-tight sm:text-[42px]', light ? 'text-white' : 'text-navy-900')}>{title}</h2>
      {text && <p className={cn('mt-4 text-[17px] leading-relaxed', light ? 'text-slate-300' : 'text-slate-600')}>{text}</p>}
    </div>
  )
}

function useInView(options) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setInView(true), io.disconnect()), { threshold: 0.3, ...options })
    io.observe(el)
    return () => io.disconnect()
  }, [options])
  return [ref, inView]
}

function CountUp({ value, suffix, start }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!start) return
    let raf
    const t0 = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1400)
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, value])
  return (
    <span className="tabular-nums">
      {n.toLocaleString('en-IN')}
      {suffix}
    </span>
  )
}

// ── Admission enquiry modal ──────────────────────────────────
function AdmissionModal({ open, onClose, defaultCourse }) {
  const { toast } = useApp()
  const empty = { name: '', phone: '', email: '', course: defaultCourse || courses[0].title, grade: 'Class 11', mode: 'Classroom' }
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(null)

  useEffect(() => {
    if (open) {
      setForm({ ...empty, course: defaultCourse || courses[0].title })
      setErrors({})
      setDone(null)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, defaultCourse])

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }))

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (form.name.trim().length < 3) err.name = 'Enter the student’s full name.'
    if (!isPhone(form.phone)) err.phone = 'Enter a valid 10-digit Indian mobile number.'
    if (form.email && !isEmail(form.email)) err.email = 'Enter a valid email address.'
    setErrors(err)
    if (Object.keys(err).length) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      const ref = 'WCA-ENQ-' + Math.floor(10000 + Math.random() * 89999)
      setDone(ref)
      toast(`Our counsellor will call ${form.name.split(' ')[0]} within 24 hours.`, 'success', 'Enquiry received')
    }, 1100)
  }

  return (
    <Modal open={open} onClose={onClose} title={done ? 'Welcome, future warrior!' : 'Join Our Academy'} subtitle={done ? undefined : 'Book a free counselling session and scholarship test slot.'} icon={GraduationCap} size="md">
      {done ? (
        <div className="py-4 text-center">
          <span className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="size-8" />
          </span>
          <p className="text-[15px] text-slate-600">
            Your enquiry for <span className="font-semibold text-navy-900">{form.course}</span> is registered.
          </p>
          <p className="mt-3 inline-block rounded-xl bg-slate-100 px-4 py-2 font-mono text-sm font-semibold text-navy-900">{done}</p>
          <p className="mt-3 text-sm text-slate-500">Keep this reference number for your counselling visit.</p>
          <Button className="mt-6" onClick={onClose}>
            Done
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Student name" required error={errors.name} className="sm:col-span-2">
            <input className={cn('input', errors.name && 'input-error')} value={form.name} onChange={set('name')} placeholder="e.g. Rahul Verma" />
          </Field>
          <Field label="Mobile number" required error={errors.phone}>
            <input className={cn('input', errors.phone && 'input-error')} value={form.phone} onChange={set('phone')} placeholder="98480 12345" inputMode="tel" />
          </Field>
          <Field label="Email" error={errors.email}>
            <input className={cn('input', errors.email && 'input-error')} value={form.email} onChange={set('email')} placeholder="name@email.com" inputMode="email" />
          </Field>
          <Field label="Programme" className="sm:col-span-2">
            <Select value={form.course} onChange={set('course')} options={courses.map((c) => c.title)} />
          </Field>
          <Field label="Current class">
            <Select value={form.grade} onChange={set('grade')} options={['Class 9', 'Class 10', 'Class 11', 'Class 12', 'Dropper']} />
          </Field>
          <Field label="Preferred mode">
            <Select value={form.mode} onChange={set('mode')} options={['Classroom', 'Live Online', 'Hybrid']} />
          </Field>
          <Button type="submit" variant="gold" size="lg" loading={loading} className="mt-2 sm:col-span-2">
            Submit enquiry
          </Button>
        </form>
      )}
    </Modal>
  )
}

// ── Hero ─────────────────────────────────────────────────────
function Hero({ onJoin }) {
  return (
    <section id="home" className="relative overflow-hidden bg-navy-950 pt-[76px] text-white">
      {/* background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_75%_40%,rgba(47,102,240,0.35),transparent_60%),radial-gradient(ellipse_50%_40%_at_10%_90%,rgba(212,165,55,0.12),transparent_60%)]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.6)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-20 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8 lg:px-8 lg:pt-20 lg:pb-28">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-3.5 py-1.5 text-sm font-semibold text-gold-300">
            <Sparkles className="size-4" /> Admissions open · 2027 JEE & NEET batches
          </span>
          <h1 className="mt-6 text-[40px] leading-[1.04] font-extrabold tracking-tight sm:text-[56px] lg:text-[64px]">
            Train Your Mind.
            <br />
            Build Your Future.
            <br />
            <span className="gold-text">Choose Victory.</span>
          </h1>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-slate-300 sm:text-lg">
            Warrior’s Choice Academy empowers ambitious students with expert faculty, disciplined routines and a learning platform that keeps live classes, tests, notes and mentors in one place.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="gold" size="lg" iconRight={ArrowRight} onClick={() => scrollToSection('courses')}>
              Explore Courses
            </Button>
            <Button variant="outline-light" size="lg" icon={Crown} onClick={onJoin}>
              Join Our Academy
            </Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-slate-400">
            <span className="flex items-center gap-2"><Shield className="size-4 text-gold-400" /> Mentor for every 30 students</span>
            <span className="flex items-center gap-2"><Radio className="size-4 text-gold-400" /> Live + classroom hybrid</span>
            <span className="flex items-center gap-2"><Trophy className="size-4 text-gold-400" /> Weekly all-India mocks</span>
          </div>
        </div>

        {/* emblem composition */}
        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <div className="absolute inset-[8%] rounded-full border border-white/10" />
          <div className="absolute inset-[20%] rounded-full border border-gold-400/20" />
          <div className="absolute inset-[24%] rounded-full bg-[radial-gradient(circle,rgba(212,165,55,0.35),rgba(47,102,240,0.15)_55%,transparent_70%)] blur-2xl" />
          <img src={logoSrc} alt="" className="animate-float absolute inset-[22%] size-[56%] object-contain drop-shadow-[0_20px_40px_rgba(212,165,55,0.35)]" />

          <div className="animate-fade-up absolute top-[6%] left-0 w-[min(230px,52%)] rounded-2xl border border-white/10 bg-white/[0.07] p-3.5 backdrop-blur-xl [animation-delay:200ms] sm:left-[-2%]">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-300">
              <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-rose-400" /><span className="relative size-2 rounded-full bg-rose-400" /></span>
              Live now
            </div>
            <p className="mt-1.5 text-sm font-bold">Electromagnetic Induction</p>
            <p className="text-xs text-slate-400">Physics · Dr. Ramesh Iyer</p>
          </div>

          <div className="animate-fade-up absolute right-0 bottom-[14%] w-[min(220px,50%)] rounded-2xl border border-white/10 bg-white/[0.07] p-3.5 backdrop-blur-xl [animation-delay:400ms] sm:right-[-4%]">
            <p className="text-xs text-slate-400">Mock Test #18 score</p>
            <p className="mt-1 text-2xl font-extrabold">214<span className="text-sm font-semibold text-slate-400"> / 300</span></p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[71%] rounded-full bg-gradient-to-r from-gold-400 to-gold-600" />
            </div>
            <p className="mt-1.5 text-xs text-gold-300">Batch rank 11 · ↑ 6 places</p>
          </div>

          <div className="animate-fade-up absolute bottom-[2%] left-[4%] flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.07] p-3 pr-4 backdrop-blur-xl [animation-delay:600ms]">
            <span className="flex size-10 items-center justify-center rounded-xl bg-royal-500/30 text-royal-200"><ClipboardCheck className="size-5" /></span>
            <div>
              <p className="text-sm font-bold">3 assignments due</p>
              <p className="text-xs text-slate-400">Next: DPP 12 · tomorrow</p>
            </div>
          </div>
        </div>
      </div>

      {/* exam strip */}
      <div className="relative border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 py-5 font-display text-sm font-semibold tracking-[0.2em] text-slate-400 sm:px-6">
          {['JEE MAIN', 'JEE ADVANCED', 'NEET UG', 'TS / AP EAPCET', 'OLYMPIADS', 'BOARDS'].map((x) => (
            <span key={x} className="flex items-center gap-3"><span className="size-1 rotate-45 bg-gold-500" />{x}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── About + Why choose us ────────────────────────────────────
const reasons = [
  { icon: GraduationCap, title: 'Faculty from IITs, NITs & IISc', text: 'Subject experts with 7–18 years of coaching experience teach every core batch.' },
  { icon: Users, title: 'Small, focused batches', text: 'Capped at 60 per section with a dedicated mentor for every 30 students.' },
  { icon: Target, title: 'Exam-pattern testing', text: 'Weekly chapter tests and fortnightly full mocks on a real CBT interface.' },
  { icon: Shield, title: 'Discipline that sticks', text: 'Attendance tracking, supervised study hours and parent progress reviews.' },
  { icon: MonitorPlay, title: 'Never miss a class', text: 'Attend live from anywhere; every lecture is recorded for revision.' },
  { icon: Award, title: 'Merit scholarships', text: 'The quarterly Warrior Scholarship Test awards up to 90% fee waivers.' },
]

function About() {
  return (
    <section id="about" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="relative overflow-hidden rounded-[28px] bg-navy-900 p-8 text-white sm:p-10">
              <div className="absolute -top-16 -right-16 size-56 rounded-full bg-royal-500/30 blur-3xl" />
              <div className="absolute -bottom-20 -left-10 size-56 rounded-full bg-gold-500/15 blur-3xl" />
              <div className="relative">
                <Logo tone="light" size={64} />
                <p className="mt-8 font-display text-xl leading-snug tracking-wide text-gold-300 sm:text-2xl">“{academy.tagline}”</p>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate-300">
                  Our motto is a promise: anyone can enrol, but our students earn their results through consistency, honest self-assessment and the courage to keep going.
                </p>
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {[['12+', 'years teaching'], ['45', 'faculty & mentors'], ['3', 'campuses']].map(([v, l]) => (
                    <div key={l} className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center sm:p-4">
                      <p className="text-2xl font-extrabold text-white">{v}</p>
                      <p className="mt-1 text-xs text-slate-400">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -right-3 -bottom-6 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-lift sm:flex sm:items-center sm:gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-gold-50 text-gold-600"><Trophy className="size-5" /></span>
              <div>
                <p className="text-sm font-bold text-navy-900">Results-first culture</p>
                <p className="text-xs text-slate-500">Every test reviewed with a mentor</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SectionTitle
              center={false}
              kicker="About the academy"
              title="Where serious aspirants become disciplined achievers"
              text="Warrior’s Choice Academy is a Hyderabad-based coaching institute for JEE, NEET and foundation students. We pair concept-first teaching with structured practice, honest feedback and a student app that keeps the whole journey organised."
            />
            <ul className="-mt-4 space-y-4">
              {['Concept clarity before speed — then speed with accuracy.', 'Every test ends with a personal error-log review.', 'Parents see attendance, scores and fee status in real time.'].map((t) => (
                <li key={t} className="flex gap-3 text-[16px] text-navy-800">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-royal-600" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-24">
          <SectionTitle kicker="Why choose us" title="Built for the chosen few — and the many who want to become them" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title} className="group rounded-3xl border border-slate-200/80 bg-surface/60 p-7 transition duration-300 hover:-translate-y-1 hover:border-royal-100 hover:bg-white hover:shadow-lift">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-400 transition group-hover:bg-royal-600 group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-navy-900">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Featured courses ─────────────────────────────────────────
function FeaturedCourses({ onEnquire }) {
  const [filter, setFilter] = useState('All')
  const [detail, setDetail] = useState(null)
  const cats = ['All', ...new Set(courses.map((c) => c.category))]
  const list = courses.filter((c) => c.status === 'Active' && (filter === 'All' || c.category === filter))

  return (
    <section id="courses" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle kicker="Featured courses" title="Choose your battlefield" text="Two-year integrated programmes, focused crash courses and early foundation batches — all with live classes, recorded lectures and full test series." />

        <div className="no-scrollbar mb-10 flex justify-start gap-2 overflow-x-auto sm:justify-center">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn('h-10 shrink-0 cursor-pointer rounded-full px-5 text-sm font-semibold transition', filter === c ? 'bg-navy-900 text-white shadow-card' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-navy-900')}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((c, i) => (
            <article key={c.id} className="group animate-fade-up flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="relative overflow-hidden bg-navy-900 p-6 text-white">
                <div className="absolute -top-10 -right-10 size-40 rounded-full bg-royal-500/40 blur-2xl transition duration-500 group-hover:scale-125" />
                <div className="relative flex items-start justify-between gap-3">
                  <Badge tone="gold">{c.category}</Badge>
                  <span className="text-xs font-medium text-slate-400">{c.level}</span>
                </div>
                <h3 className="relative mt-5 text-xl leading-snug font-bold">{c.title}</h3>
                <div className="relative mt-4 flex flex-wrap gap-2">
                  {c.subjects.map((s) => (
                    <span key={s} className="rounded-lg bg-white/10 px-2 py-1 text-xs text-slate-200">{s}</span>
                  ))}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-[15px] leading-relaxed text-slate-600">{c.summary}</p>
                <ul className="mt-4 space-y-2">
                  {c.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-navy-800"><CheckCircle2 className="size-4 text-royal-600" />{h}</li>
                  ))}
                </ul>
                <div className="mt-5 flex items-center gap-4 border-t border-slate-100 pt-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5"><Clock className="size-4" />{c.duration}</span>
                  <span className="flex items-center gap-1.5"><MonitorPlay className="size-4" />{c.mode}</span>
                </div>
                <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                  <div>
                    <p className="text-xs text-slate-500">Programme fee</p>
                    <p className="text-2xl font-extrabold text-navy-900">{formatINR(c.price)}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => setDetail(c)}>Details</Button>
                    <Button size="sm" onClick={() => onEnquire(c.title)}>Enquire</Button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.title} subtitle={detail && `${detail.category} · ${detail.level}`} icon={BookOpen} size="lg"
        footer={<><Button variant="outline" onClick={() => setDetail(null)}>Close</Button><Button variant="gold" onClick={() => { const t = detail.title; setDetail(null); onEnquire(t) }}>Enquire for this course</Button></>}>
        {detail && (
          <div className="space-y-5">
            <p className="text-[15px] leading-relaxed text-slate-600">{detail.summary}</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[['Duration', detail.duration], ['Mode', detail.mode], ['Lectures', `${detail.lessons}+`], ['Fee', formatINR(detail.price)]].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-surface p-3.5">
                  <p className="text-xs text-slate-500">{k}</p>
                  <p className="mt-1 font-bold text-navy-900">{v}</p>
                </div>
              ))}
            </div>
            <div>
              <p className="mb-2 text-sm font-bold text-navy-900">What’s included</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {[...detail.highlights, 'Study material (print + digital)', 'Doubt chat with faculty', 'Monthly parent reports'].map((h) => (
                  <li key={h} className="flex items-center gap-2 text-sm text-navy-800"><CheckCircle2 className="size-4 text-emerald-600" />{h}</li>
                ))}
              </ul>
            </div>
            <p className="text-sm text-slate-500">Lead faculty: <span className="font-semibold text-navy-900">{detail.teacher}</span> · Next batch starts {new Date(detail.startDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
          </div>
        )}
      </Modal>
    </section>
  )
}

// ── Platform features (interactive phone preview) ────────────
const platform = [
  { icon: CalendarDays, title: 'Smart timetable', text: 'Weekly schedule with live-class status and reminders.', rows: [['Physics · EMI', '7:00 AM', 'Live'], ['Maths · Integration', '9:00 AM', 'Next'], ['Chemistry · Complexes', '4:00 PM', '']] },
  { icon: FolderOpen, title: 'Study materials', text: 'Notes, question papers and video lessons by subject.', rows: [['EMI Notes v3.pdf', '4.2 MB', 'PDF'], ['JEE Main 2026 Paper', '1.8 MB', 'PYQ'], ['Isomerism lesson', '48 min', 'Video']] },
  { icon: ClipboardCheck, title: 'Online tests', text: 'CBT-style mocks with timer, navigation and instant results.', rows: [['Mini Mock — PCM', '20 min', 'Start'], ['Full Mock #19', '6 Dec', 'Soon'], ['Mock #18', '214/300', 'Done']] },
  { icon: FileText, title: 'Assignments', text: 'Submit work from your phone and track grades.', rows: [['DPP 12', 'Due tomorrow', 'Pending'], ['EMI Problem Set 4', 'Due 2 Dec', 'Pending'], ['Kinetics Numericals', '36/40', 'Graded']] },
  { icon: MessageSquare, title: 'Live chat', text: 'Message teachers and classmates, see who is online.', rows: [['Dr. Ramesh Iyer', 'Treat each region…', '●'], ['Prof. Kavitha Nair', 'Reminder: due 4 Dec', ''], ['Study Group', '+1, library at 5 PM', '2']] },
  { icon: Megaphone, title: 'Announcements', text: 'Exam schedules, holidays and notices in one feed.', rows: [['Full Mock #19', 'Exam', 'New'], ['Instalment 4 due', 'Important', 'New'], ['Christmas holiday', 'Holiday', '']] },
  { icon: Wallet, title: 'Fees & receipts', text: 'See dues, pay online and download receipts instantly.', rows: [['Total fee', '₹1,45,000', ''], ['Paid', '₹1,05,000', '✓'], ['Instalment 4', '₹40,000', 'Due']] },
  { icon: BarChart3, title: 'Progress analytics', text: 'Subject-wise scores, ranks and attendance trends.', rows: [['Physics', '76%', '↑'], ['Chemistry', '68%', '→'], ['Mathematics', '70%', '↓']] },
]

function Features() {
  const [active, setActive] = useState(0)
  const f = platform[active]
  return (
    <section id="features" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle kicker="Academy features" title="The whole academy, in every student’s pocket" text="The Warrior’s Choice app and web portal share one account — classes, tests, notes, fees and mentors stay in sync across phone, tablet and laptop." />
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {platform.map((p, i) => (
              <button
                key={p.title}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={cn('flex cursor-pointer gap-4 rounded-2xl border p-4 text-left transition duration-200', active === i ? 'border-royal-200 bg-royal-50/70 shadow-card' : 'border-slate-200/80 hover:border-slate-300')}
              >
                <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-xl transition', active === i ? 'bg-royal-600 text-white' : 'bg-slate-100 text-navy-800')}>
                  <p.icon className="size-5" />
                </span>
                <span>
                  <span className="block font-bold text-navy-900">{p.title}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-slate-500">{p.text}</span>
                </span>
              </button>
            ))}
          </div>

          {/* phone mock */}
          <div className="relative mx-auto w-full max-w-[300px]">
            <div className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(47,102,240,0.18),transparent_65%)]" />
            <div className="relative rounded-[44px] border-[10px] border-navy-950 bg-navy-950 shadow-2xl">
              <div className="absolute top-2 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-navy-950" />
              <div className="overflow-hidden rounded-[34px] bg-surface">
                <div className="bg-navy-900 px-5 pt-10 pb-6 text-white">
                  <div className="flex items-center justify-between">
                    <Logo tone="light" size={28} showText={false} />
                    <span className="text-[11px] text-slate-400">Hi, Aarav</span>
                  </div>
                  <div key={active} className="animate-fade-up">
                    <span className="mt-5 flex size-10 items-center justify-center rounded-xl bg-gold-500 text-navy-950"><f.icon className="size-5" /></span>
                    <p className="mt-3 text-lg font-bold">{f.title}</p>
                    <p className="text-xs text-slate-400">{f.text}</p>
                  </div>
                </div>
                <div key={`rows-${active}`} className="space-y-2.5 p-4 pb-8">
                  {f.rows.map(([a, b, c], i) => (
                    <div key={a} className="animate-fade-up flex items-center justify-between gap-2 rounded-2xl bg-white p-3 shadow-card" style={{ animationDelay: `${i * 70}ms` }}>
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-semibold text-navy-900">{a}</p>
                        <p className="truncate text-[11px] text-slate-500">{b}</p>
                      </div>
                      {c && <span className="shrink-0 rounded-md bg-royal-50 px-2 py-0.5 text-[11px] font-bold text-royal-700">{c}</span>}
                    </div>
                  ))}
                  <div className="flex items-center justify-center gap-1.5 pt-2">
                    {platform.map((_, i) => (
                      <span key={i} className={cn('h-1.5 rounded-full transition-all', i === active ? 'w-5 bg-royal-600' : 'w-1.5 bg-slate-300')} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Stats band ───────────────────────────────────────────────
function Stats() {
  const [ref, inView] = useInView()
  return (
    <section ref={ref} className="relative overflow-hidden bg-navy-900 py-20 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_120%,rgba(212,165,55,0.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle light kicker="Student success" title="Results earned, one test at a time" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {landingStats.map((s) => (
            <div key={s.label} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center sm:p-8">
              <p className="gold-text text-4xl font-extrabold sm:text-5xl">
                <CountUp value={s.value} suffix={s.suffix} start={inView} />
              </p>
              <p className="mt-2 text-sm font-medium text-slate-300 sm:text-[15px]">{s.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">Sample figures for this prototype — replace with the academy’s verified results.</p>
      </div>
    </section>
  )
}

// ── Testimonials ─────────────────────────────────────────────
function Testimonials() {
  const track = useRef(null)
  const scroll = (dir) => {
    const el = track.current
    if (el) el.scrollBy({ left: dir * (el.firstElementChild?.clientWidth + 24 || 360), behavior: 'smooth' })
  }
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle center={false} kicker="Testimonials" title="Warriors who made the cut" />
          <div className="mb-12 flex gap-2">
            <Button variant="outline" size="icon" onClick={() => scroll(-1)} aria-label="Previous testimonial"><ChevronLeft className="size-5" /></Button>
            <Button variant="outline" size="icon" onClick={() => scroll(1)} aria-label="Next testimonial"><ChevronRight className="size-5" /></Button>
          </div>
        </div>
        <div
          ref={track}
          tabIndex={0}
          onKeyDown={(e) => (e.key === 'ArrowRight' ? scroll(1) : e.key === 'ArrowLeft' && scroll(-1))}
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 focus:outline-none"
        >
          {testimonials.map((t) => (
            <figure key={t.name} className="relative flex w-[85%] shrink-0 snap-start flex-col rounded-3xl border border-slate-200/80 bg-white p-7 shadow-card sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <Quote className="size-8 text-gold-400" />
              <blockquote className="mt-4 flex-1 text-[16px] leading-relaxed text-navy-800">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                <span className="flex size-11 items-center justify-center rounded-full bg-navy-900 font-bold text-gold-400">{t.name.split(' ').map((w) => w[0]).join('')}</span>
                <span>
                  <span className="block font-bold text-navy-900">{t.name}</span>
                  <span className="block text-sm font-semibold text-royal-600">{t.result}</span>
                  <span className="block text-xs text-slate-500">{t.course}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-4 text-xs text-slate-400">Sample testimonials for the prototype — to be replaced with real student stories.</p>
      </div>
    </section>
  )
}

// ── FAQ ──────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div>
          <SectionTitle center={false} kicker="FAQ" title="Questions parents and students ask us" text="Can’t find your answer? Our counsellors are available six days a week." />
          <div className="-mt-6 flex items-center gap-3 rounded-2xl bg-surface p-4">
            <span className="flex size-11 items-center justify-center rounded-xl bg-navy-900 text-gold-400"><Headphones className="size-5" /></span>
            <div>
              <p className="text-sm font-bold text-navy-900">Talk to a counsellor</p>
              <p className="text-sm text-slate-500">{academy.phone}</p>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className={cn('rounded-2xl border transition', open === i ? 'border-royal-100 bg-royal-50/40' : 'border-slate-200/80')}>
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left" aria-expanded={open === i}>
                <span className="text-[16px] font-bold text-navy-900">{f.q}</span>
                <ChevronDown className={cn('size-5 shrink-0 text-slate-400 transition-transform', open === i && 'rotate-180 text-royal-600')} />
              </button>
              <div className={cn('grid transition-[grid-template-rows] duration-300', open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Contact ──────────────────────────────────────────────────
function Contact() {
  const { toast } = useApp()
  const empty = { name: '', email: '', phone: '', topic: 'Admissions', message: '' }
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }))

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (form.name.trim().length < 3) err.name = 'Please enter your name.'
    if (!isEmail(form.email)) err.email = 'Enter a valid email address.'
    if (form.phone && !isPhone(form.phone)) err.phone = 'Enter a valid 10-digit mobile number.'
    if (form.message.trim().length < 10) err.message = 'Tell us a little more (at least 10 characters).'
    setErrors(err)
    if (Object.keys(err).length) return toast('Please fix the highlighted fields.', 'error')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setForm(empty)
      toast('Thanks! Our team will reply within one working day.', 'success', 'Message sent')
    }, 1000)
  }

  return (
    <section id="contact" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle kicker="Contact" title="Visit, call or write to us" />
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-7 text-white sm:p-9">
            <div className="absolute -right-16 -bottom-16 size-64 rounded-full bg-royal-500/25 blur-3xl" />
            <h3 className="relative text-xl font-bold">Warrior’s Choice Academy — Main Campus</h3>
            <ul className="relative mt-6 space-y-5">
              {[[MapPin, 'Address', academy.address], [Phone, 'Phone', academy.phone], [MessageSquare, 'WhatsApp', academy.whatsapp], [Mail, 'Email', academy.email], [Clock, 'Office hours', academy.hours]].map(([Icon, k, v]) => (
                <li key={k} className="flex gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-400"><Icon className="size-[18px]" /></span>
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-400">{k}</span>
                    <span className="block text-[15px] break-words text-slate-100">{v}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={submit} noValidate className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8">
            <Field label="Full name" required error={errors.name}>
              <input className={cn('input', errors.name && 'input-error')} value={form.name} onChange={set('name')} placeholder="Your name" />
            </Field>
            <Field label="Email" required error={errors.email}>
              <input className={cn('input', errors.email && 'input-error')} value={form.email} onChange={set('email')} placeholder="you@email.com" inputMode="email" />
            </Field>
            <Field label="Mobile" error={errors.phone}>
              <input className={cn('input', errors.phone && 'input-error')} value={form.phone} onChange={set('phone')} placeholder="98480 12345" inputMode="tel" />
            </Field>
            <Field label="Topic">
              <Select value={form.topic} onChange={set('topic')} options={['Admissions', 'Scholarship test', 'Fees & payments', 'Existing student support', 'Other']} />
            </Field>
            <Field label="Message" required error={errors.message} className="sm:col-span-2">
              <textarea rows={5} className={cn('input resize-none', errors.message && 'input-error')} value={form.message} onChange={set('message')} placeholder="How can we help?" />
            </Field>
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">We reply within one working day.</p>
              <Button type="submit" size="lg" loading={loading} iconRight={ArrowRight}>Send message</Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

// ── CTA band ─────────────────────────────────────────────────
function CTA({ onJoin }) {
  const navigate = useNavigate()
  return (
    <section className="bg-surface pb-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-royal-600 via-royal-700 to-navy-900 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <img src={logoSrc} alt="" className="pointer-events-none absolute -right-10 -bottom-12 size-64 opacity-15 sm:size-80" />
          <h2 className="relative mx-auto max-w-2xl text-3xl font-extrabold sm:text-4xl">Many are called. Will you be chosen?</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-[17px] text-royal-100">Book a free counselling session, or explore the student portal with a demo login.</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="gold" size="lg" icon={Crown} onClick={onJoin}>Join Our Academy</Button>
            <Button variant="outline-light" size="lg" icon={PlayCircle} onClick={() => navigate('/login')}>Try the demo portal</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const [admission, setAdmission] = useState({ open: false, course: undefined })
  const openAdmission = (course) => setAdmission({ open: true, course: typeof course === 'string' ? course : undefined })

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <div className="bg-white">
      <Navbar />
      <Hero onJoin={openAdmission} />
      <About />
      <FeaturedCourses onEnquire={openAdmission} />
      <Features />
      <Stats />
      <Testimonials />
      <FAQ />
      <Contact />
      <CTA onJoin={openAdmission} />
      <Footer />
      <AdmissionModal open={admission.open} defaultCourse={admission.course} onClose={() => setAdmission((a) => ({ ...a, open: false }))} />
    </div>
  )
}
