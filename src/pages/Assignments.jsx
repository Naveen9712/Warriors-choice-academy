import { useMemo, useRef, useState } from 'react'
import { CalendarClock, CheckCircle2, ClipboardList, Download, Eye, FileText, GraduationCap, Hourglass, MessageSquareText, Paperclip, Plus, Send, Star, Trash2, Upload, UploadCloud, X } from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import Modal, { ConfirmDialog } from '../components/Modal'
import { Badge, Button, EmptyState, Field, PageHeader, ProgressBar, ResponsiveTable, SearchInput, Select, statusTone, Tabs } from '../components/ui'
import { useApp } from '../context/AppContext'
import { formatDate, SUBJECTS, subjectStyle } from '../data/mockData'
import { cn, daysUntil, uid, useIsAdmin } from '../lib/utils'

const label = { pending: 'Pending', submitted: 'Submitted', completed: 'Graded' }
const ACCEPT = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png']

function DueText({ a }) {
  if (a.status !== 'pending') return <span className="text-slate-500">Due {formatDate(a.deadline, { day: 'numeric', month: 'short' })}</span>
  const d = daysUntil(a.deadline)
  return (
    <span className={cn('font-semibold', d < 0 ? 'text-rose-600' : d <= 1 ? 'text-amber-600' : 'text-slate-600')}>
      {d < 0 ? `Overdue by ${-d} day${d === -1 ? '' : 's'}` : d === 0 ? 'Due today' : d === 1 ? 'Due tomorrow' : `Due in ${d} days`} · {formatDate(a.deadline, { day: 'numeric', month: 'short' })}
    </span>
  )
}

// ── Upload modal (simulated) ─────────────────────────────────
function UploadModal({ assignment, onClose }) {
  const { setAssignments, toast } = useApp()
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const [note, setNote] = useState('')
  const [drag, setDrag] = useState(false)
  const [error, setError] = useState('')
  const [progress, setProgress] = useState(null)

  const pick = (f) => {
    if (!f) return
    const ext = f.name.split('.').pop().toLowerCase()
    if (!ACCEPT.includes(ext)) return setError('Upload a PDF, Word document or image (JPG/PNG).')
    if (f.size > 10 * 1024 * 1024) return setError('File must be 10 MB or smaller.')
    setError('')
    setFile(f)
  }

  const close = () => {
    if (progress !== null) return
    setFile(null)
    setNote('')
    setError('')
    onClose()
  }

  const submit = () => {
    if (!file) return setError('Attach your work before submitting.')
    let p = 0
    setProgress(0)
    const t = setInterval(() => {
      p = Math.min(100, p + 12 + Math.random() * 18)
      setProgress(Math.round(p))
      if (p >= 100) {
        clearInterval(t)
        setAssignments((as) => as.map((a) => (a.id === assignment.id ? { ...a, status: 'submitted', submittedOn: new Date().toISOString().slice(0, 10), file: file.name, note } : a)))
        toast(`${assignment.title} sent to ${assignment.teacher}.`, 'success', 'Assignment submitted')
        setTimeout(() => {
          setProgress(null)
          setFile(null)
          setNote('')
          onClose()
        }, 350)
      }
    }, 160)
  }

  const uploading = progress !== null
  return (
    <Modal open={!!assignment} onClose={close} title="Upload assignment" subtitle={assignment?.title} icon={UploadCloud} size="md"
      footer={<><Button variant="outline" onClick={close} disabled={uploading}>Cancel</Button><Button icon={Send} loading={uploading} onClick={submit}>{uploading ? `Uploading ${progress}%` : 'Submit assignment'}</Button></>}>
      {assignment && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-surface p-4 text-sm">
            <p className="text-slate-600">{assignment.description}</p>
            <p className="mt-2 text-xs text-slate-500">{assignment.teacher} · Max {assignment.maxMarks} marks · <DueText a={assignment} /></p>
          </div>
          <div
            onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
            onDragLeave={() => setDrag(false)}
            onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]) }}
            onClick={() => !uploading && inputRef.current?.click()}
            className={cn('flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed px-5 py-8 text-center transition', drag ? 'border-royal-500 bg-royal-50' : error ? 'border-rose-300 bg-rose-50/40' : 'border-slate-200 hover:border-royal-300 hover:bg-slate-50')}
          >
            <input ref={inputRef} type="file" className="hidden" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" onChange={(e) => pick(e.target.files?.[0])} />
            {file ? (
              <div className="flex w-full items-center gap-3 rounded-xl bg-white p-3 text-left shadow-card">
                <FileText className="size-8 shrink-0 text-royal-600" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-navy-900">{file.name}</p>
                  <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(0)} KB</p>
                </div>
                {!uploading && <button onClick={(e) => { e.stopPropagation(); setFile(null) }} className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100" aria-label="Remove file"><X className="size-4" /></button>}
              </div>
            ) : (
              <>
                <UploadCloud className="size-10 text-royal-500" />
                <p className="mt-3 font-semibold text-navy-900">Drop your file here or <span className="text-royal-600">browse</span></p>
                <p className="mt-1 text-xs text-slate-500">PDF, DOCX, JPG or PNG · max 10 MB</p>
              </>
            )}
          </div>
          {error && <p className="-mt-2 text-xs font-medium text-rose-600">{error}</p>}
          {uploading && <ProgressBar value={progress} />}
          <Field label="Note to teacher" hint="Optional">
            <textarea rows={3} className="input resize-none" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Q17 attempted using an alternate method" />
          </Field>
        </div>
      )}
    </Modal>
  )
}

// ── Student view ─────────────────────────────────────────────
function StudentAssignments() {
  const { assignments, toast } = useApp()
  const [tab, setTab] = useState('all')
  const [q, setQ] = useState('')
  const [subject, setSubject] = useState('All')
  const [uploading, setUploading] = useState(null)
  const [viewing, setViewing] = useState(null)

  const list = useMemo(
    () => assignments.filter((a) => (tab === 'all' || a.status === tab) && (subject === 'All' || a.subject === subject) && a.title.toLowerCase().includes(q.toLowerCase())),
    [assignments, tab, subject, q],
  )
  const count = (s) => assignments.filter((a) => a.status === s).length
  const graded = assignments.filter((a) => a.status === 'completed')
  const avg = graded.length ? Math.round(graded.reduce((s, a) => s + (a.marks / a.maxMarks) * 100, 0) / graded.length) : 0

  return (
    <>
      <PageHeader title="Assignments" subtitle="Submit work before the deadline and track your teachers’ feedback." />
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard icon={Hourglass} label="Pending" value={count('pending')} tone="gold" />
        <DashboardCard icon={Send} label="Submitted" value={count('submitted')} hint="Awaiting grading" tone="blue" />
        <DashboardCard icon={CheckCircle2} label="Graded" value={count('completed')} tone="green" />
        <DashboardCard icon={Star} label="Average grade" value={`${avg}%`} tone="violet" />
      </div>

      <div className="mb-5 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <Tabs value={tab} onChange={setTab} tabs={[{ value: 'all', label: 'All', count: assignments.length }, { value: 'pending', label: 'Pending', count: count('pending') }, { value: 'submitted', label: 'Submitted', count: count('submitted') }, { value: 'completed', label: 'Completed', count: count('completed') }]} />
        <div className="flex gap-2">
          <Select value={subject} onChange={setSubject} options={['All', 'Physics', 'Chemistry', 'Mathematics'].map((s) => ({ value: s, label: s === 'All' ? 'All subjects' : s }))} className="w-40" aria-label="Filter by subject" />
          <SearchInput value={q} onChange={setQ} placeholder="Search assignments…" className="flex-1 xl:w-72" />
        </div>
      </div>

      {list.length ? (
        <div className="space-y-3">
          {list.map((a) => {
            const st = subjectStyle[a.subject]
            return (
              <article key={a.id} className="card flex flex-col gap-4 p-5 transition hover:shadow-lift md:flex-row md:items-center">
                <span className={cn('flex size-12 shrink-0 items-center justify-center rounded-2xl', st.bg, st.text)}><ClipboardList className="size-6" /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-navy-900">{a.title}</h3>
                    <Badge tone={statusTone[a.status]} dot>{label[a.status]}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{a.subject} · {a.teacher} · Max {a.maxMarks} marks</p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm"><CalendarClock className="size-4 text-slate-400" /><DueText a={a} /></p>
                  {a.file && <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500"><Paperclip className="size-3.5" />{a.file} · submitted {formatDate(a.submittedOn, { day: 'numeric', month: 'short' })}</p>}
                </div>
                <div className="flex shrink-0 items-center gap-3 md:flex-col md:items-end">
                  {a.status === 'completed' && <p className="text-2xl font-extrabold text-navy-900 tabular-nums">{a.marks}<span className="text-sm text-slate-400">/{a.maxMarks}</span></p>}
                  <div className="flex gap-2">
                    {a.status === 'pending' ? (
                      <>
                        <Button size="sm" variant="outline" icon={Download} onClick={() => toast(`${a.id}_question_sheet.pdf downloaded.`, 'success')}>Brief</Button>
                        <Button size="sm" icon={Upload} onClick={() => setUploading(a)}>Upload</Button>
                      </>
                    ) : (
                      <Button size="sm" variant="outline" icon={Eye} onClick={() => setViewing(a)}>{a.status === 'completed' ? 'View feedback' : 'View submission'}</Button>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <EmptyState icon={ClipboardList} title={tab === 'pending' ? 'No pending assignments' : 'No assignments found'} message={tab === 'pending' ? 'You’re all caught up — nicely done.' : 'Try a different filter.'} />
      )}

      <UploadModal assignment={uploading} onClose={() => setUploading(null)} />

      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing?.title} subtitle={viewing && `${viewing.subject} · ${viewing.teacher}`} icon={viewing?.status === 'completed' ? GraduationCap : Eye}>
        {viewing && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3 rounded-2xl bg-surface p-4">
              <FileText className="size-8 text-royal-600" />
              <div className="min-w-0 flex-1"><p className="truncate font-semibold text-navy-900">{viewing.file}</p><p className="text-xs text-slate-500">Submitted {formatDate(viewing.submittedOn)}</p></div>
              <Badge tone={statusTone[viewing.status]}>{label[viewing.status]}</Badge>
            </div>
            {viewing.note && <p className="text-slate-600"><span className="font-semibold text-navy-900">Your note: </span>{viewing.note}</p>}
            {viewing.status === 'completed' ? (
              <>
                <div>
                  <div className="mb-1.5 flex justify-between"><span className="font-semibold text-navy-900">Grade</span><span className="font-bold text-navy-900">{viewing.marks} / {viewing.maxMarks}</span></div>
                  <ProgressBar value={(viewing.marks / viewing.maxMarks) * 100} color="#059669" />
                </div>
                <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-4">
                  <p className="flex items-center gap-2 font-semibold text-emerald-800"><MessageSquareText className="size-4" /> Teacher feedback</p>
                  <p className="mt-1 text-emerald-900">{viewing.feedback}</p>
                </div>
              </>
            ) : (
              <p className="rounded-2xl bg-royal-50 p-4 text-royal-800">Your teacher hasn’t graded this yet. You’ll get a notification when feedback is posted.</p>
            )}
          </div>
        )}
      </Modal>
    </>
  )
}

// ── Admin view ───────────────────────────────────────────────
const emptyA = { title: '', subject: 'Physics', teacher: '', deadline: '', maxMarks: '50', description: '', batch: 'Warrior A' }

function AdminAssignments() {
  const { assignments, setAssignments, teachers, toast } = useApp()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(emptyA)
  const [errors, setErrors] = useState({})
  const [grading, setGrading] = useState(null)
  const [grade, setGrade] = useState({ marks: '', feedback: '' })
  const [toDelete, setToDelete] = useState(null)
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }))

  const rows = assignments.filter((a) => a.title.toLowerCase().includes(q.toLowerCase()))
  const submissions = (a) => (a.status === 'pending' ? 18 + (a.id.charCodeAt(a.id.length - 1) % 12) : 42)

  const create = (e) => {
    e?.preventDefault()
    const err = {}
    if (form.title.trim().length < 5) err.title = 'Enter an assignment title.'
    if (!form.deadline) err.deadline = 'Choose a deadline.'
    else if (daysUntil(form.deadline) < 0) err.deadline = 'Deadline can’t be in the past.'
    if (form.description.trim().length < 10) err.description = 'Add instructions for students (10+ characters).'
    setErrors(err)
    if (Object.keys(err).length) return
    setAssignments((as) => [{ ...form, id: uid('A'), teacher: form.teacher || teachers[0].name, maxMarks: Number(form.maxMarks) || 50, assigned: new Date().toISOString().slice(0, 10), status: 'pending' }, ...as])
    toast(`Assigned to ${form.batch}. Students have been notified.`, 'success', 'Assignment created')
    setOpen(false)
    setForm(emptyA)
  }

  const saveGrade = () => {
    const m = Number(grade.marks)
    if (grade.marks === '' || m < 0 || m > grading.maxMarks) return toast(`Enter marks between 0 and ${grading.maxMarks}.`, 'error')
    setAssignments((as) => as.map((a) => (a.id === grading.id ? { ...a, status: 'completed', marks: m, feedback: grade.feedback || 'Well done.' } : a)))
    toast(`${grading.title} graded ${m}/${grading.maxMarks}.`, 'success', 'Grade published')
    setGrading(null)
  }

  const columns = [
    { key: 'title', label: 'Assignment', hideOnMobile: true, render: (a) => <div><p className="font-semibold text-navy-900">{a.title}</p><p className="text-xs text-slate-500">{a.teacher}</p></div> },
    { key: 'subject', label: 'Subject', render: (a) => <span className={cn('rounded-md px-2 py-0.5 text-xs font-semibold', subjectStyle[a.subject].bg, subjectStyle[a.subject].text)}>{a.subject}</span> },
    { key: 'deadline', label: 'Deadline', render: (a) => <span className="whitespace-nowrap">{formatDate(a.deadline)}</span> },
    { key: 'subs', label: 'Submissions', align: 'right', render: (a) => <span className="tabular-nums">{submissions(a)} / 42</span> },
    { key: 'status', label: 'Status', render: (a) => <Badge tone={a.status === 'submitted' ? 'amber' : statusTone[a.status]} dot>{a.status === 'pending' ? 'Open' : a.status === 'submitted' ? 'Needs grading' : 'Graded'}</Badge> },
    {
      key: 'act', label: '', align: 'right', render: (a) => (
        <div className="flex justify-end gap-1.5">
          {a.status === 'submitted' && <Button size="sm" icon={Star} onClick={() => { setGrade({ marks: '', feedback: '' }); setGrading(a) }}>Grade</Button>}
          {a.status === 'pending' && <Button size="sm" variant="outline" onClick={() => toast(`Reminder sent to ${42 - submissions(a)} students.`, 'success')}>Remind</Button>}
          <Button size="sm" variant="danger-soft" icon={Trash2} onClick={() => setToDelete(a)} aria-label="Delete assignment" />
        </div>
      ),
    },
  ]

  return (
    <>
      <PageHeader title="Assignments" subtitle="Create assignments, follow submissions and publish grades." actions={<Button icon={Plus} onClick={() => { setErrors({}); setForm({ ...emptyA, teacher: teachers[0].name }); setOpen(true) }}>Create assignment</Button>} />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <DashboardCard icon={ClipboardList} label="Open assignments" value={assignments.filter((a) => a.status === 'pending').length} tone="blue" />
        <DashboardCard icon={Hourglass} label="Awaiting grading" value={assignments.filter((a) => a.status === 'submitted').length} tone="gold" />
        <DashboardCard icon={CheckCircle2} label="Graded" value={assignments.filter((a) => a.status === 'completed').length} tone="green" />
      </div>
      <SearchInput value={q} onChange={setQ} placeholder="Search assignments…" className="mb-5 sm:w-80" />
      <ResponsiveTable columns={columns} rows={rows} mobileTitle={(a) => <p className="font-bold text-navy-900">{a.title}</p>} />

      <Modal open={open} onClose={() => setOpen(false)} title="Create assignment" icon={Plus} size="lg" footer={<><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button onClick={create}>Assign to batch</Button></>}>
        <form onSubmit={create} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Title" required error={errors.title} className="sm:col-span-2"><input className={cn('input', errors.title && 'input-error')} value={form.title} onChange={set('title')} placeholder="e.g. Thermodynamics — Problem Set 2" /></Field>
          <Field label="Subject"><Select value={form.subject} onChange={set('subject')} options={SUBJECTS} /></Field>
          <Field label="Teacher"><Select value={form.teacher} onChange={set('teacher')} options={teachers.map((t) => t.name)} /></Field>
          <Field label="Batch"><Select value={form.batch} onChange={set('batch')} options={['Warrior A', 'Warrior B', 'Achiever A', 'Achiever B', 'Phoenix 1', 'Foundation 9']} /></Field>
          <Field label="Deadline" required error={errors.deadline}><input type="date" className={cn('input', errors.deadline && 'input-error')} value={form.deadline} onChange={set('deadline')} /></Field>
          <Field label="Maximum marks"><input className="input" inputMode="numeric" value={form.maxMarks} onChange={(e) => set('maxMarks')(e.target.value.replace(/\D/g, ''))} /></Field>
          <Field label="Instructions" required error={errors.description} className="sm:col-span-2"><textarea rows={4} className={cn('input resize-none', errors.description && 'input-error')} value={form.description} onChange={set('description')} placeholder="What should students submit?" /></Field>
        </form>
      </Modal>

      <Modal open={!!grading} onClose={() => setGrading(null)} title="Grade submission" subtitle={grading && `${grading.title} · Aarav Sharma`} icon={Star} footer={<><Button variant="outline" onClick={() => setGrading(null)}>Cancel</Button><Button onClick={saveGrade}>Publish grade</Button></>}>
        {grading && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-2xl bg-surface p-4">
              <FileText className="size-8 text-royal-600" />
              <div className="min-w-0"><p className="truncate font-semibold text-navy-900">{grading.file}</p><p className="text-xs text-slate-500">Submitted {formatDate(grading.submittedOn)}</p></div>
            </div>
            <Field label={`Marks (out of ${grading.maxMarks})`}><input className="input" inputMode="numeric" value={grade.marks} onChange={(e) => setGrade((g) => ({ ...g, marks: e.target.value.replace(/\D/g, '') }))} /></Field>
            <Field label="Feedback"><textarea rows={3} className="input resize-none" value={grade.feedback} onChange={(e) => setGrade((g) => ({ ...g, feedback: e.target.value }))} placeholder="What went well, what to improve" /></Field>
          </div>
        )}
      </Modal>

      <ConfirmDialog open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={() => { setAssignments((as) => as.filter((a) => a.id !== toDelete.id)); toast('Assignment deleted.', 'info'); setToDelete(null) }} title="Delete assignment?" message={`“${toDelete?.title}” and its submissions will be removed.`} />
    </>
  )
}

export default function Assignments() {
  return useIsAdmin() ? <AdminAssignments /> : <StudentAssignments />
}
