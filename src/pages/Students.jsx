import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Download, Eye, Mail, MapPin, Pencil, Phone, Trash2, UserPlus, Users } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import Modal, { ConfirmDialog } from '../components/Modal'
import { Avatar, Badge, Button, EmptyState, Field, PageHeader, ProgressBar, ResponsiveTable, SearchInput, Select, Skeleton, statusTone } from '../components/ui'
import { useApp } from '../context/AppContext'
import { formatDate } from '../data/mockData'
import { cn, isEmail, isPhone, useFakeLoading } from '../lib/utils'

const PAGE = 8
const empty = { name: '', email: '', phone: '', course: '', batch: '', city: 'Hyderabad', status: 'Active' }

export default function Students() {
  const { students, setStudents, courses, setFeeLedger, toast } = useApp()
  const loading = useFakeLoading(450)
  const location = useLocation()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [course, setCourse] = useState('All')
  const [status, setStatus] = useState('All')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [viewing, setViewing] = useState(null)
  const [toDelete, setToDelete] = useState(null)

  const openForm = (s) => {
    setEditing(s || 'new')
    setForm(s ? { ...s } : { ...empty, course: courses[0].title, batch: 'Warrior A' })
    setErrors({})
  }

  // open "Add student" when arriving from the dashboard quick action
  useEffect(() => {
    if (location.state?.add) {
      openForm()
      navigate(location.pathname, { replace: true, state: null })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase()
    return students.filter((s) => (course === 'All' || s.course === course) && (status === 'All' || s.status === status) && (!t || [s.name, s.id, s.email, s.phone, s.city].some((x) => x.toLowerCase().includes(t))))
  }, [students, q, course, status])
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE))
  const current = Math.min(page, pages)
  const rows = filtered.slice((current - 1) * PAGE, current * PAGE)

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }))

  const save = (e) => {
    e?.preventDefault()
    const err = {}
    if (form.name.trim().length < 3) err.name = 'Enter the student’s full name.'
    if (!isEmail(form.email)) err.email = 'Enter a valid email address.'
    else if (students.some((s) => s.email.toLowerCase() === form.email.trim().toLowerCase() && s.id !== form.id)) err.email = 'This email is already registered.'
    if (!isPhone(form.phone)) err.phone = 'Enter a valid 10-digit Indian mobile number.'
    if (form.batch.trim().length < 2) err.batch = 'Enter a batch name.'
    setErrors(err)
    if (Object.keys(err).length) return
    if (editing === 'new') {
      const nextNo = Math.max(...students.map((s) => Number(s.id.split('-').pop()))) + 1
      const id = `WCA-26-${String(nextNo).padStart(4, '0')}`
      const record = { ...form, id, name: form.name.trim(), email: form.email.trim(), joined: new Date().toISOString().slice(0, 10), progress: 0 }
      setStudents((ss) => [record, ...ss])
      const fee = courses.find((c) => c.title === form.course)?.price || 0
      setFeeLedger((l) => [{ studentId: id, name: record.name, course: record.course, total: fee, paid: 0, due: new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10) }, ...l])
      toast(`${record.name} enrolled with ID ${id}. Login details sent by SMS.`, 'success', 'Student added')
      setQ('')
      setPage(1)
    } else {
      setStudents((ss) => ss.map((s) => (s.id === form.id ? { ...form } : s)))
      toast(`${form.name}’s record updated.`, 'success')
    }
    setEditing(null)
  }

  const exportCsv = () => {
    const header = ['ID', 'Name', 'Email', 'Phone', 'Course', 'Batch', 'Joined', 'Status']
    const lines = [header, ...filtered.map((s) => [s.id, s.name, s.email, s.phone, s.course, s.batch, s.joined, s.status])].map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(','))
    try {
      const url = URL.createObjectURL(new Blob([lines.join('\n')], { type: 'text/csv' }))
      const a = Object.assign(document.createElement('a'), { href: url, download: 'wca-students.csv' })
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      toast(`${filtered.length} students exported to wca-students.csv.`, 'success', 'Export ready')
    } catch {
      toast('Export was blocked by the browser.', 'error')
    }
  }

  const columns = [
    { key: 'name', label: 'Student', hideOnMobile: true, render: (s) => <div className="flex items-center gap-3"><Avatar name={s.name} size={36} /><div className="min-w-0"><p className="font-semibold text-navy-900">{s.name}</p><p className="text-xs text-slate-500">{s.id}</p></div></div> },
    { key: 'contact', label: 'Contact', render: (s) => <div className="min-w-0"><p className="truncate">{s.email}</p><p className="text-xs text-slate-500">{s.phone}</p></div> },
    { key: 'course', label: 'Course', render: (s) => <div><p className="max-w-[220px] truncate">{s.course.split(' — ')[0]}</p><p className="text-xs text-slate-500">{s.batch}</p></div> },
    { key: 'joined', label: 'Joined', render: (s) => <span className="whitespace-nowrap">{formatDate(s.joined)}</span> },
    { key: 'progress', label: 'Progress', hideOnMobile: true, render: (s) => <div className="flex w-24 items-center gap-2"><ProgressBar value={s.progress} height={6} /><span className="text-xs tabular-nums">{s.progress}%</span></div> },
    { key: 'status', label: 'Status', render: (s) => <Badge tone={statusTone[s.status]} dot>{s.status}</Badge> },
    {
      key: 'actions', label: '', align: 'right', render: (s) => (
        <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
          <Button size="sm" variant="ghost" icon={Eye} onClick={() => setViewing(s)} aria-label={`View ${s.name}`} />
          <Button size="sm" variant="ghost" icon={Pencil} onClick={() => openForm(s)} aria-label={`Edit ${s.name}`} />
          <Button size="sm" variant="ghost" icon={Trash2} className="text-rose-600 hover:bg-rose-50 hover:text-rose-700" onClick={() => setToDelete(s)} aria-label={`Delete ${s.name}`} />
        </div>
      ),
    },
  ]

  return (
    <>
      <PageHeader
        title="Students"
        subtitle={`${students.length} student records · ${students.filter((s) => s.status === 'Active').length} active`}
        actions={<><Button variant="outline" icon={Download} onClick={exportCsv}>Export CSV</Button><Button icon={UserPlus} onClick={() => openForm()}>Add student</Button></>}
      />

      <div className="mb-5 flex flex-col gap-3 lg:flex-row">
        <SearchInput value={q} onChange={(v) => { setQ(v); setPage(1) }} placeholder="Search name, ID, phone, city…" className="flex-1" />
        <Select value={course} onChange={(v) => { setCourse(v); setPage(1) }} options={[{ value: 'All', label: 'All courses' }, ...courses.map((c) => ({ value: c.title, label: c.title.split(' — ')[0] }))]} className="lg:w-64" aria-label="Filter by course" />
        <Select value={status} onChange={(v) => { setStatus(v); setPage(1) }} options={['All', 'Active', 'On Hold', 'Inactive'].map((s) => ({ value: s, label: s === 'All' ? 'All statuses' : s }))} className="lg:w-44" aria-label="Filter by status" />
      </div>

      {loading ? (
        <div className="space-y-2">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-16" />)}</div>
      ) : (
        <ResponsiveTable
          columns={columns}
          rows={rows}
          onRowClick={setViewing}
          mobileTitle={(s) => <div className="flex items-center gap-3"><Avatar name={s.name} size={40} /><div><p className="font-bold text-navy-900">{s.name}</p><p className="text-xs text-slate-500">{s.id}</p></div></div>}
          empty={<EmptyState icon={Users} title="No students found" message="Adjust the search or filters, or add a new student." action={<Button icon={UserPlus} onClick={() => openForm()}>Add student</Button>} />}
        />
      )}

      {filtered.length > PAGE && (
        <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
          <p>Showing {(current - 1) * PAGE + 1}–{Math.min(current * PAGE, filtered.length)} of {filtered.length}</p>
          <div className="flex items-center gap-1">
            <Button size="sm" variant="outline" icon={ChevronLeft} disabled={current === 1} onClick={() => setPage(current - 1)} aria-label="Previous page" />
            {Array.from({ length: pages }).map((_, i) => (
              <button key={i} onClick={() => setPage(i + 1)} className={cn('size-9 cursor-pointer rounded-lg text-sm font-semibold', current === i + 1 ? 'bg-navy-900 text-white' : 'hover:bg-slate-100')}>{i + 1}</button>
            ))}
            <Button size="sm" variant="outline" icon={ChevronRight} disabled={current === pages} onClick={() => setPage(current + 1)} aria-label="Next page" />
          </div>
        </div>
      )}

      {/* add / edit */}
      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing === 'new' ? 'Add student' : `Edit ${form.name}`} subtitle={editing === 'new' ? 'A student ID and portal login are created automatically.' : form.id} icon={UserPlus} size="lg"
        footer={<><Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save}>{editing === 'new' ? 'Add student' : 'Save changes'}</Button></>}>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Full name" required error={errors.name} className="sm:col-span-2"><input className={cn('input', errors.name && 'input-error')} value={form.name} onChange={set('name')} placeholder="e.g. Kavya Reddy" /></Field>
          <Field label="Email" required error={errors.email}><input className={cn('input', errors.email && 'input-error')} value={form.email} onChange={set('email')} placeholder="kavya@email.com" inputMode="email" /></Field>
          <Field label="Mobile" required error={errors.phone}><input className={cn('input', errors.phone && 'input-error')} value={form.phone} onChange={set('phone')} placeholder="+91 98480 12345" inputMode="tel" /></Field>
          <Field label="Course" className="sm:col-span-2"><Select value={form.course} onChange={set('course')} options={courses.map((c) => c.title)} /></Field>
          <Field label="Batch" required error={errors.batch}><input className={cn('input', errors.batch && 'input-error')} value={form.batch} onChange={set('batch')} placeholder="Warrior A" /></Field>
          <Field label="City"><input className="input" value={form.city} onChange={set('city')} /></Field>
          <Field label="Status"><Select value={form.status} onChange={set('status')} options={['Active', 'On Hold', 'Inactive']} /></Field>
        </form>
      </Modal>

      {/* view */}
      <Modal open={!!viewing} onClose={() => setViewing(null)} title={viewing?.name} subtitle={viewing?.id} size="md"
        footer={viewing && <><Button variant="outline" icon={Mail} onClick={() => { toast(`Email drafted to ${viewing.email}.`, 'info'); setViewing(null) }}>Message</Button><Button icon={Pencil} onClick={() => { const s = viewing; setViewing(null); openForm(s) }}>Edit</Button></>}>
        {viewing && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar name={viewing.name} size={64} />
              <div>
                <Badge tone={statusTone[viewing.status]} dot>{viewing.status}</Badge>
                <p className="mt-1 font-semibold text-navy-900">{viewing.course}</p>
                <p className="text-sm text-slate-500">{viewing.batch} · joined {formatDate(viewing.joined)}</p>
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-3"><Mail className="size-4 text-slate-400" />{viewing.email}</li>
              <li className="flex items-center gap-3"><Phone className="size-4 text-slate-400" />{viewing.phone}</li>
              <li className="flex items-center gap-3"><MapPin className="size-4 text-slate-400" />{viewing.city}</li>
            </ul>
            <div>
              <div className="mb-1.5 flex justify-between text-sm"><span className="text-slate-500">Syllabus progress</span><span className="font-semibold text-navy-900">{viewing.progress}%</span></div>
              <ProgressBar value={viewing.progress} />
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          setStudents((ss) => ss.filter((s) => s.id !== toDelete.id))
          toast(`${toDelete.name} removed from student records.`, 'info', 'Student deleted')
          setToDelete(null)
        }}
        title="Delete student record?"
        message={`${toDelete?.name} (${toDelete?.id}) will be removed and their portal access revoked.`}
      />
    </>
  )
}
