import { useState } from 'react'
import { AlarmClock, Award, BarChart3, BellRing, CalendarDays, CheckCircle2, ClipboardCheck, Clock, FileQuestion, Hash, PlayCircle, Plus, ShieldAlert, Target, Trash2, Trophy } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import DashboardCard from '../components/DashboardCard'
import Modal, { ConfirmDialog } from '../components/Modal'
import { Badge, Button, EmptyState, Field, PageHeader, ProgressBar, ResponsiveTable, SearchInput, Select, statusTone, Tabs } from '../components/ui'
import { useApp } from '../context/AppContext'
import { formatDate, SUBJECTS, subjectStyle } from '../data/mockData'
import { cn, daysUntil, uid, useIsAdmin } from '../lib/utils'

export const testMeta = (t) => {
  const q = t.questionIds ? t.questionIds.length : t.totalQuestions
  return { questions: q, maxMarks: t.maxMarks ?? q * 4 }
}

const subjectTone = { Physics: 'blue', Chemistry: 'teal', Mathematics: 'gold', Biology: 'green', General: 'navy' }

// ── Student ──────────────────────────────────────────────────
function StudentTests() {
  const { tests, testResults, toast } = useApp()
  const navigate = useNavigate()
  const [tab, setTab] = useState('available')
  const [instructions, setInstructions] = useState(null)
  const [agree, setAgree] = useState(false)
  const [result, setResult] = useState(null)

  const list = tests.filter((t) => t.status === tab)
  const completed = tests.filter((t) => t.status === 'completed')
  const avg = completed.length ? Math.round(completed.reduce((s, t) => s + (t.score / testMeta(t).maxMarks) * 100, 0) / completed.length) : 0
  const best = completed.reduce((b, t) => (t.rank && (!b || t.rank < b.rank) ? t : b), null)

  return (
    <>
      <PageHeader title="Online Tests" subtitle="Chapter tests, speed drills and all-India mocks in the real JEE computer-based format." />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard icon={PlayCircle} label="Available now" value={tests.filter((t) => t.status === 'available').length} tone="gold" />
        <DashboardCard icon={CalendarDays} label="Upcoming" value={tests.filter((t) => t.status === 'upcoming').length} tone="blue" />
        <DashboardCard icon={Target} label="Average score" value={`${avg}%`} tone="teal" trend={4} />
        <DashboardCard icon={Trophy} label="Best batch rank" value={best ? `#${best.rank}` : '—'} hint={best?.title.split(' — ')[0]} tone="violet" />
      </div>

      <Tabs
        className="mb-5"
        value={tab}
        onChange={setTab}
        tabs={[
          { value: 'available', label: 'Available', count: tests.filter((t) => t.status === 'available').length },
          { value: 'upcoming', label: 'Upcoming', count: tests.filter((t) => t.status === 'upcoming').length },
          { value: 'completed', label: 'Completed', count: completed.length },
        ]}
      />

      {list.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {list.map((t) => {
            const { questions, maxMarks } = testMeta(t)
            const d = daysUntil(t.date)
            const pct = t.score !== undefined ? Math.round((t.score / maxMarks) * 100) : null
            return (
              <article key={t.id} className="card flex flex-col p-5 transition hover:shadow-lift sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap gap-1.5">
                      <Badge tone={subjectTone[t.subject]}>{t.subject === 'General' ? 'PCM' : t.subject}</Badge>
                      <Badge>{t.kind}</Badge>
                    </div>
                    <h3 className="text-[17px] leading-snug font-bold text-navy-900">{t.title}</h3>
                  </div>
                  {t.status === 'completed' && (
                    <div className="shrink-0 text-right">
                      <p className="text-2xl font-extrabold text-navy-900 tabular-nums">{t.score}<span className="text-sm text-slate-400">/{maxMarks}</span></p>
                      {t.rank && <p className="text-xs font-semibold text-gold-600">Rank #{t.rank}</p>}
                    </div>
                  )}
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {[[Clock, `${t.duration} min`, 'Duration'], [Hash, questions, 'Questions'], [Award, maxMarks, 'Max marks'], [CheckCircle2, t.marking || '+4 / −1', 'Marking']].map(([Icon, v, l]) => (
                    <div key={l} className="rounded-xl bg-surface px-3 py-2">
                      <p className="flex items-center gap-1.5 text-[11px] text-slate-500"><Icon className="size-3" />{l}</p>
                      <p className="text-sm font-bold whitespace-nowrap text-navy-900">{v}</p>
                    </div>
                  ))}
                </div>

                {pct !== null && (
                  <div className="mt-4">
                    <div className="mb-1.5 flex justify-between text-xs text-slate-500"><span>Score {pct}%</span><span>Accuracy {t.accuracy}%</span></div>
                    <ProgressBar value={pct} color={pct >= 75 ? '#059669' : pct >= 60 ? '#2f66f0' : '#d4a537'} />
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <p className="text-sm text-slate-500">
                    {t.status === 'available' && <span className="font-semibold text-emerald-600">● Open now</span>}
                    {t.status === 'upcoming' && <>Opens {formatDate(t.date, { weekday: 'short', day: 'numeric', month: 'short' })} · {d === 1 ? 'tomorrow' : `in ${d} days`}</>}
                    {t.status === 'completed' && <>Attempted {formatDate(t.date, { day: 'numeric', month: 'short' })}</>}
                  </p>
                  {t.status === 'available' && <Button variant="gold" icon={PlayCircle} onClick={() => { setAgree(false); setInstructions(t) }}>Start test</Button>}
                  {t.status === 'upcoming' && <Button variant="outline" icon={BellRing} onClick={() => toast(`Reminder set for ${t.title}.`, 'success', 'Reminder on')}>Remind me</Button>}
                  {t.status === 'completed' && (
                    <Button variant="outline" icon={BarChart3} onClick={() => (testResults[t.id] ? navigate(`/student/tests/${t.id}`, { state: { review: true } }) : setResult(t))}>View result</Button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <EmptyState icon={ClipboardCheck} title={`No ${tab} tests`} message={tab === 'available' ? 'You’ve attempted every open test — great work. New tests appear here when they unlock.' : 'Nothing here yet.'} />
      )}

      {/* instructions */}
      <Modal
        open={!!instructions}
        onClose={() => setInstructions(null)}
        title="Before you begin"
        subtitle={instructions?.title}
        icon={ShieldAlert}
        footer={<><Button variant="outline" onClick={() => setInstructions(null)}>Not now</Button><Button variant="gold" icon={PlayCircle} disabled={!agree} onClick={() => navigate(`/student/tests/${instructions.id}`)}>Begin test</Button></>}
      >
        {instructions && (
          <div className="space-y-4 text-[15px] text-slate-600">
            <div className="grid grid-cols-3 gap-2 text-center">
              {[[`${instructions.duration} min`, 'duration'], [testMeta(instructions).questions, 'questions'], [testMeta(instructions).maxMarks, 'marks']].map(([v, l]) => (
                <div key={l} className="rounded-xl bg-surface p-3"><p className="text-lg font-extrabold text-navy-900">{v}</p><p className="text-xs">{l}</p></div>
              ))}
            </div>
            <ul className="space-y-2">
              {['+4 for a correct answer, −1 for a wrong answer, 0 if left blank.', 'The timer starts when you click Begin and cannot be paused.', 'Use “Mark for review” to revisit a question before submitting.', 'The test submits automatically when time runs out.'].map((r) => (
                <li key={r} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-royal-600" />{r}</li>
              ))}
            </ul>
            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 p-3 text-sm font-medium text-navy-900">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="size-4 accent-royal-600" />
              I have read the instructions and I’m ready.
            </label>
          </div>
        )}
      </Modal>

      {/* summary result for historical tests */}
      <Modal open={!!result} onClose={() => setResult(null)} title={result?.title} subtitle="Result summary" icon={Trophy} size="md">
        {result && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3 text-center">
              {[[`${result.score}/${testMeta(result).maxMarks}`, 'Score'], [`${result.accuracy}%`, 'Accuracy'], [`#${result.rank}`, 'Batch rank']].map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-surface p-4"><p className="text-xl font-extrabold text-navy-900">{v}</p><p className="text-xs text-slate-500">{l}</p></div>
              ))}
            </div>
            {['Physics', 'Chemistry', 'Mathematics'].map((s, i) => {
              const v = Math.max(40, Math.min(98, Math.round((result.score / testMeta(result).maxMarks) * 100 + [6, -5, -1][i])))
              return (
                <div key={s}>
                  <div className="mb-1 flex justify-between text-sm"><span className="font-semibold text-navy-900">{s}</span><span className="text-slate-500">{v}%</span></div>
                  <ProgressBar value={v} color={subjectStyle[s].color} />
                </div>
              )
            })}
            <p className="text-sm text-slate-500">Detailed solutions are available in Study Materials → Question Papers.</p>
          </div>
        )}
      </Modal>
    </>
  )
}

// ── Admin ────────────────────────────────────────────────────
const emptyExam = { title: '', subject: 'General', kind: 'Unit Test', date: '', duration: '60', totalQuestions: '25', maxMarks: '100', marking: '+4 / −1' }

function AdminTests() {
  const { tests, setTests, toast } = useApp()
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('all')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(emptyExam)
  const [errors, setErrors] = useState({})
  const [toDelete, setToDelete] = useState(null)
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }))

  const rows = tests.filter((t) => (status === 'all' || t.status === status) && t.title.toLowerCase().includes(q.toLowerCase()))

  const create = (e) => {
    e?.preventDefault()
    const err = {}
    if (form.title.trim().length < 5) err.title = 'Give the exam a clear title.'
    if (!form.date) err.date = 'Pick an exam date.'
    else if (daysUntil(form.date) < 0) err.date = 'The date can’t be in the past.'
    if (!(Number(form.duration) > 0)) err.duration = 'Enter a duration in minutes.'
    if (!(Number(form.totalQuestions) > 0)) err.totalQuestions = 'Enter the number of questions.'
    setErrors(err)
    if (Object.keys(err).length) return
    setTests((ts) => [{ ...form, id: uid('TS'), duration: Number(form.duration), totalQuestions: Number(form.totalQuestions), maxMarks: Number(form.maxMarks) || Number(form.totalQuestions) * 4, status: 'upcoming' }, ...ts])
    toast(`${form.title} scheduled for ${formatDate(form.date)}.`, 'success', 'Examination created')
    setOpen(false)
    setForm(emptyExam)
  }

  const columns = [
    { key: 'title', label: 'Examination', render: (t) => <div className="min-w-0"><p className="font-semibold text-navy-900">{t.title}</p><p className="text-xs text-slate-500">{t.kind} · {t.id}</p></div>, hideOnMobile: true },
    { key: 'subject', label: 'Subject', render: (t) => <Badge tone={subjectTone[t.subject]}>{t.subject === 'General' ? 'PCM / PCB' : t.subject}</Badge> },
    { key: 'date', label: 'Date', render: (t) => <span className="whitespace-nowrap">{formatDate(t.date)}</span> },
    { key: 'duration', label: 'Duration', render: (t) => `${t.duration} min` },
    { key: 'q', label: 'Questions', render: (t) => testMeta(t).questions, align: 'right' },
    { key: 'marks', label: 'Max marks', render: (t) => testMeta(t).maxMarks, align: 'right' },
    { key: 'status', label: 'Status', render: (t) => <Badge tone={statusTone[t.status]} dot>{t.status === 'available' ? 'Live' : t.status === 'upcoming' ? 'Scheduled' : 'Completed'}</Badge> },
    {
      key: 'actions', label: '', align: 'right', render: (t) => (
        <div className="flex justify-end gap-1.5">
          {t.status === 'upcoming' && <Button size="sm" variant="outline" onClick={() => { setTests((ts) => ts.map((x) => (x.id === t.id ? { ...x, status: 'available', date: new Date().toISOString().slice(0, 10), questionIds: x.questionIds || ['Q1', 'Q5', 'Q9', 'Q13', 'Q6', 'Q10'], maxMarks: x.questionIds ? x.maxMarks : 24, duration: x.questionIds ? x.duration : Math.min(x.duration, 10) } : x))); toast(`${t.title} is live for students with a 6-question demo paper.`, 'success', 'Published') }}>Publish now</Button>}
          <Button size="sm" variant="danger-soft" icon={Trash2} onClick={() => setToDelete(t)} aria-label="Delete exam" />
        </div>
      ),
    },
  ]

  return (
    <>
      <PageHeader title="Online Tests" subtitle="Create examinations, publish them to batches and track attempts." actions={<Button icon={Plus} onClick={() => { setErrors({}); setOpen(true) }}>Create examination</Button>} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <DashboardCard icon={PlayCircle} label="Live tests" value={tests.filter((t) => t.status === 'available').length} tone="gold" />
        <DashboardCard icon={AlarmClock} label="Scheduled" value={tests.filter((t) => t.status === 'upcoming').length} tone="blue" />
        <DashboardCard icon={FileQuestion} label="Conducted this month" value={tests.filter((t) => t.status === 'completed').length} hint="Avg attempt rate 93%" tone="teal" />
      </div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <Tabs value={status} onChange={setStatus} tabs={[{ value: 'all', label: 'All', count: tests.length }, { value: 'available', label: 'Live' }, { value: 'upcoming', label: 'Scheduled' }, { value: 'completed', label: 'Completed' }]} />
        <SearchInput value={q} onChange={setQ} placeholder="Search exams…" className="sm:w-72" />
      </div>
      <ResponsiveTable columns={columns} rows={rows} mobileTitle={(t) => <p className="font-bold text-navy-900">{t.title}</p>} empty={<EmptyState icon={ClipboardCheck} title="No examinations found" />} />

      <Modal open={open} onClose={() => setOpen(false)} title="Create examination" icon={ClipboardCheck} size="lg" footer={<><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={create}>Schedule exam</Button></>}>
        <form onSubmit={create} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Exam title" required error={errors.title} className="sm:col-span-2"><input className={cn('input', errors.title && 'input-error')} value={form.title} onChange={set('title')} placeholder="e.g. Physics Unit Test — Thermodynamics" /></Field>
          <Field label="Subject"><Select value={form.subject} onChange={set('subject')} options={[{ value: 'General', label: 'Combined (PCM / PCB)' }, ...SUBJECTS]} /></Field>
          <Field label="Type"><Select value={form.kind} onChange={set('kind')} options={['Chapter Test', 'Unit Test', 'Speed Drill', 'Mini Mock', 'Full Mock']} /></Field>
          <Field label="Exam date" required error={errors.date}><input type="date" className={cn('input', errors.date && 'input-error')} value={form.date} onChange={set('date')} /></Field>
          <Field label="Duration (minutes)" required error={errors.duration}><input className={cn('input', errors.duration && 'input-error')} inputMode="numeric" value={form.duration} onChange={(e) => set('duration')(e.target.value.replace(/\D/g, ''))} /></Field>
          <Field label="Total questions" required error={errors.totalQuestions}><input className={cn('input', errors.totalQuestions && 'input-error')} inputMode="numeric" value={form.totalQuestions} onChange={(e) => set('totalQuestions')(e.target.value.replace(/\D/g, ''))} /></Field>
          <Field label="Maximum marks" hint="Leave blank to use 4 × questions"><input className="input" inputMode="numeric" value={form.maxMarks} onChange={(e) => set('maxMarks')(e.target.value.replace(/\D/g, ''))} /></Field>
          <Field label="Marking scheme" className="sm:col-span-2"><Select value={form.marking} onChange={set('marking')} options={['+4 / −1', '+4 / 0', '+3 / −1', 'Mixed']} /></Field>
        </form>
      </Modal>

      <ConfirmDialog open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={() => { setTests((ts) => ts.filter((t) => t.id !== toDelete.id)); toast('Examination deleted.', 'info'); setToDelete(null) }} title="Delete this examination?" message={`“${toDelete?.title}” and its schedule will be removed.`} />
    </>
  )
}

export default function OnlineTests() {
  return useIsAdmin() ? <AdminTests /> : <StudentTests />
}
