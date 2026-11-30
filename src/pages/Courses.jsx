import { useMemo, useState } from 'react'
import { BookOpen, CheckCircle2, Circle, Clock, IndianRupee, ListChecks, Pencil, PlayCircle, Plus, Sparkles, Trash2, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { RadialProgress } from '../components/Charts'
import Modal, { ConfirmDialog } from '../components/Modal'
import { Badge, Button, EmptyState, Field, PageHeader, SearchInput, Select, statusTone, Tabs } from '../components/ui'
import { useApp } from '../context/AppContext'
import { formatINR, SUBJECTS, studentCourses, subjectStyle } from '../data/mockData'
import { cn, uid, useIsAdmin } from '../lib/utils'

const syllabus = {
  Physics: ['Units & Measurements', 'Kinematics', 'Laws of Motion', 'Work, Energy & Power', 'Rotational Motion', 'Gravitation', 'Thermodynamics', 'Oscillations & Waves', 'Electrostatics', 'Current Electricity', 'Magnetism', 'Electromagnetic Induction', 'AC Circuits', 'Ray & Wave Optics', 'Modern Physics'],
  Chemistry: ['Mole Concept', 'Atomic Structure', 'Chemical Bonding', 'Thermodynamics', 'Equilibrium', 'Redox', 'Chemical Kinetics', 'Electrochemistry', 'p-Block Elements', 'd & f Block', 'Coordination Compounds', 'GOC', 'Hydrocarbons', 'Aldehydes & Ketones', 'Amines'],
  Mathematics: ['Sets & Relations', 'Quadratic Equations', 'Sequences & Series', 'Trigonometry', 'Straight Lines', 'Conic Sections', 'Limits & Continuity', 'Differentiation', 'Applications of Derivatives', 'Indefinite Integration', 'Definite Integration', 'Area Under Curves', 'Differential Equations', 'Vectors & 3D', 'Probability'],
  General: ['Mock #1 – #6 (Foundation)', 'Mock #7 – #12 (Part syllabus)', 'Mock #13 – #18 (Full syllabus)', 'Mock #19 – #30 (JEE Main pattern)', 'Mock #31 – #48 (JEE Advanced pattern)'],
}

// ── Student view ─────────────────────────────────────────────
function StudentCourses() {
  const { courses, toast } = useApp()
  const navigate = useNavigate()
  const [open, setOpen] = useState(null)

  const others = courses.filter((c) => c.status === 'Active' && !c.title.startsWith('JEE Main + Advanced'))

  return (
    <>
      <PageHeader title="My Courses" subtitle="Your enrolled subjects in the JEE Main + Advanced — Warrior Batch, with lesson-by-lesson progress." />

      <div className="grid gap-5 md:grid-cols-2">
        {studentCourses.map((c, i) => {
          const s = subjectStyle[c.subject]
          return (
            <article key={c.id} className="card animate-fade-up flex flex-col gap-5 p-5 transition hover:shadow-lift sm:flex-row sm:items-center sm:p-6" style={{ animationDelay: `${i * 70}ms` }}>
              <RadialProgress value={c.progress} size={120} color={s.color} label="complete" />
              <div className="min-w-0 flex-1">
                <Badge tone={c.subject === 'Physics' ? 'blue' : c.subject === 'Chemistry' ? 'teal' : c.subject === 'Mathematics' ? 'gold' : 'slate'}>{c.subject === 'General' ? 'Test Series' : c.subject}</Badge>
                <h2 className="mt-2 text-lg font-bold text-navy-900">{c.title}</h2>
                <p className="text-sm text-slate-500">{c.teacher}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><ListChecks className="size-3.5" />{c.done}/{c.total} lessons</span>
                  <span className="flex items-center gap-1"><Clock className="size-3.5" />{c.hours} h studied</span>
                </div>
                <p className="mt-3 rounded-xl bg-surface px-3 py-2 text-sm text-navy-800"><span className="text-slate-500">Next: </span>{c.next}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button size="sm" icon={PlayCircle} onClick={() => navigate(c.subject === 'General' ? '/student/tests' : '/student/materials', { state: { subject: c.subject } })}>
                    {c.subject === 'General' ? 'Go to tests' : 'Continue learning'}
                  </Button>
                  <Button size="sm" variant="outline" icon={BookOpen} onClick={() => setOpen(c)}>Syllabus</Button>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="mt-10">
        <h2 className="mb-1 text-lg font-bold text-navy-900">Add-on programmes</h2>
        <p className="mb-5 text-sm text-slate-500">Existing students get priority seats and a 10% loyalty discount.</p>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {others.map((c) => (
            <div key={c.id} className="card flex flex-col p-5">
              <div className="flex items-center justify-between">
                <Badge tone="gold">{c.category}</Badge>
                <span className="text-xs text-slate-500">{c.duration}</span>
              </div>
              <h3 className="mt-3 font-bold text-navy-900">{c.title}</h3>
              <p className="mt-1 line-clamp-2 flex-1 text-sm text-slate-500">{c.summary}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-extrabold text-navy-900">{formatINR(c.price)}</span>
                <Button size="sm" variant="outline" icon={Sparkles} onClick={() => toast(`Enrolment request for ${c.title} sent to the academic office.`, 'success', 'Request sent')}>Request</Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open?.title} subtitle={open && `${open.teacher} · ${open.progress}% complete`} icon={BookOpen} size="lg">
        {open && (
          <ol className="grid gap-2 sm:grid-cols-2">
            {syllabus[open.subject].map((ch, i, arr) => {
              const done = i < Math.round((open.progress / 100) * arr.length)
              const current = i === Math.round((open.progress / 100) * arr.length)
              return (
                <li key={ch} className={cn('flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm', current ? 'border-royal-200 bg-royal-50' : 'border-slate-100')}>
                  {done ? <CheckCircle2 className="size-4 shrink-0 text-emerald-600" /> : <Circle className={cn('size-4 shrink-0', current ? 'text-royal-600' : 'text-slate-300')} />}
                  <span className={cn(done ? 'text-slate-500' : 'font-medium text-navy-900')}>{i + 1}. {ch}</span>
                  {current && <Badge tone="blue" className="ml-auto">In progress</Badge>}
                </li>
              )
            })}
          </ol>
        )}
      </Modal>
    </>
  )
}

// ── Admin view ───────────────────────────────────────────────
const emptyCourse = { title: '', category: 'JEE', duration: '1 Year', mode: 'Classroom + Live', level: 'Class 11 – 12', price: '', teacher: '', subjects: ['Physics', 'Chemistry', 'Mathematics'], status: 'Active', summary: '' }

function AdminCourses() {
  const { courses, setCourses, teachers, toast } = useApp()
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [editing, setEditing] = useState(null) // null | 'new' | course
  const [form, setForm] = useState(emptyCourse)
  const [errors, setErrors] = useState({})
  const [toDelete, setToDelete] = useState(null)

  const cats = ['All', ...new Set(courses.map((c) => c.category))]
  const list = useMemo(
    () => courses.filter((c) => (cat === 'All' || c.category === cat) && c.title.toLowerCase().includes(q.toLowerCase())),
    [courses, cat, q],
  )

  const openForm = (c) => {
    setEditing(c || 'new')
    setForm(c ? { ...c, price: String(c.price) } : { ...emptyCourse, teacher: teachers[0].name })
    setErrors({})
  }
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }))

  const save = (e) => {
    e.preventDefault()
    const err = {}
    if (form.title.trim().length < 5) err.title = 'Course title must be at least 5 characters.'
    if (!Number(form.price) || Number(form.price) < 1000) err.price = 'Enter a fee of at least ₹1,000.'
    if (!form.subjects.length) err.subjects = 'Pick at least one subject.'
    setErrors(err)
    if (Object.keys(err).length) return
    const record = { ...form, price: Number(form.price), summary: form.summary || 'New programme — details to be published.' }
    if (editing === 'new') {
      setCourses((cs) => [{ ...record, id: uid('C'), students: 0, lessons: 0, highlights: ['Live & recorded lectures', 'Full test series', 'Doubt clinics'], startDate: '2027-01-04' }, ...cs])
      toast(`${record.title} added to the catalogue.`, 'success', 'Course created')
    } else {
      setCourses((cs) => cs.map((c) => (c.id === editing.id ? { ...c, ...record } : c)))
      toast('Course details updated.', 'success')
    }
    setEditing(null)
  }

  return (
    <>
      <PageHeader title="Courses" subtitle="Manage programmes, fees, faculty and publishing status." actions={<Button icon={Plus} onClick={() => openForm()}>Add course</Button>} />

      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs tabs={cats.map((c) => ({ value: c, label: c, count: c === 'All' ? courses.length : courses.filter((x) => x.category === c).length }))} value={cat} onChange={setCat} />
        <SearchInput value={q} onChange={setQ} placeholder="Search courses…" className="lg:w-72" />
      </div>

      {list.length ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {list.map((c) => (
            <article key={c.id} className="card flex flex-col overflow-hidden">
              <div className="relative bg-navy-900 p-5 text-white">
                <div className="absolute -top-8 -right-8 size-28 rounded-full bg-royal-500/40 blur-2xl" />
                <div className="relative flex items-center justify-between">
                  <Badge tone="gold">{c.category}</Badge>
                  <Badge tone={statusTone[c.status]} dot>{c.status}</Badge>
                </div>
                <h3 className="relative mt-4 text-[17px] leading-snug font-bold">{c.title}</h3>
                <p className="relative mt-1 text-xs text-slate-400">{c.level} · {c.mode}</p>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[[Users, c.students, 'students'], [Clock, c.duration, 'duration'], [IndianRupee, formatINR(c.price).replace('₹', ''), 'fee']].map(([Icon, v, l]) => (
                    <div key={l} className="rounded-xl bg-surface px-2 py-2.5">
                      <Icon className="mx-auto size-4 text-royal-600" />
                      <p className="mt-1 truncate text-sm font-bold text-navy-900">{v}</p>
                      <p className="text-[11px] text-slate-500">{l}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {c.subjects.map((s) => (
                    <span key={s} className={cn('rounded-md px-2 py-0.5 text-xs font-semibold', subjectStyle[s].bg, subjectStyle[s].text)}>{s}</span>
                  ))}
                </div>
                <p className="mt-3 text-sm text-slate-500">Lead: <span className="font-medium text-navy-800">{c.teacher}</span></p>
                <div className="mt-auto flex gap-2 pt-5">
                  <Button size="sm" variant="outline" icon={Pencil} className="flex-1" onClick={() => openForm(c)}>Edit</Button>
                  <Button size="sm" variant="danger-soft" icon={Trash2} onClick={() => setToDelete(c)} aria-label={`Delete ${c.title}`} />
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState icon={BookOpen} title="No courses found" message="Try another category or search term." action={<Button icon={Plus} onClick={() => openForm()}>Add course</Button>} />
      )}

      <Modal
        open={!!editing}
        onClose={() => setEditing(null)}
        title={editing === 'new' ? 'Add new course' : 'Edit course'}
        icon={BookOpen}
        size="lg"
        footer={<><Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save}>{editing === 'new' ? 'Create course' : 'Save changes'}</Button></>}
      >
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Course title" required error={errors.title} className="sm:col-span-2">
            <input className={cn('input', errors.title && 'input-error')} value={form.title} onChange={set('title')} placeholder="e.g. NEET UG — Target 2028" />
          </Field>
          <Field label="Category"><Select value={form.category} onChange={set('category')} options={['JEE', 'NEET', 'Foundation', 'State Exams', 'Olympiad']} /></Field>
          <Field label="Level"><Select value={form.level} onChange={set('level')} options={['Class 9 – 10', 'Class 11 – 12', 'Class 12', 'Droppers', 'Class 12 / Droppers']} /></Field>
          <Field label="Duration"><Select value={form.duration} onChange={set('duration')} options={['3 Months', '4 Months', '6 Months', '1 Year', '2 Years']} /></Field>
          <Field label="Mode"><Select value={form.mode} onChange={set('mode')} options={['Classroom', 'Live Online', 'Classroom + Live']} /></Field>
          <Field label="Programme fee (₹)" required error={errors.price}>
            <input className={cn('input', errors.price && 'input-error')} value={form.price} onChange={(e) => set('price')(e.target.value.replace(/\D/g, ''))} inputMode="numeric" placeholder="95000" />
          </Field>
          <Field label="Lead faculty"><Select value={form.teacher} onChange={set('teacher')} options={teachers.map((t) => t.name)} /></Field>
          <Field label="Subjects" required error={errors.subjects} className="sm:col-span-2">
            <div className="flex flex-wrap gap-2">
              {SUBJECTS.map((s) => {
                const on = form.subjects.includes(s)
                return (
                  <button type="button" key={s} onClick={() => set('subjects')(on ? form.subjects.filter((x) => x !== s) : [...form.subjects, s])}
                    className={cn('flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-3 text-sm font-semibold transition', on ? 'border-royal-500 bg-royal-50 text-royal-700' : 'border-slate-200 text-slate-600 hover:border-slate-300')}>
                    {on ? <CheckCircle2 className="size-4" /> : <Circle className="size-4" />}{s}
                  </button>
                )
              })}
            </div>
          </Field>
          <Field label="Status"><Select value={form.status} onChange={set('status')} options={['Active', 'Draft']} /></Field>
          <Field label="Short description" className="sm:col-span-2">
            <textarea rows={3} className="input resize-none" value={form.summary} onChange={set('summary')} placeholder="One or two lines shown on the website" />
          </Field>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          setCourses((cs) => cs.filter((c) => c.id !== toDelete.id))
          toast(`${toDelete.title} removed.`, 'info', 'Course deleted')
          setToDelete(null)
        }}
        title="Delete this course?"
        message={`“${toDelete?.title}” will be removed from the catalogue. Enrolled students keep their records.`}
      />
    </>
  )
}

export default function Courses() {
  return useIsAdmin() ? <AdminCourses /> : <StudentCourses />
}
