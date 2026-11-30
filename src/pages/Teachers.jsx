import { useEffect, useMemo, useState } from 'react'
import { BookOpen, Briefcase, GraduationCap, Mail, MessageSquare, Pencil, Phone, Plus, Star, Trash2, Users } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import Modal, { ConfirmDialog } from '../components/Modal'
import { Avatar, Badge, Button, EmptyState, Field, PageHeader, SearchInput, Select, statusTone, Tabs } from '../components/ui'
import { useApp } from '../context/AppContext'
import { SUBJECTS, subjectStyle } from '../data/mockData'
import { cn, isEmail, isPhone, uid } from '../lib/utils'

const empty = { name: '', subject: 'Physics', qualification: '', experience: '', email: '', phone: '', status: 'Active' }

export default function Teachers() {
  const { teachers, setTeachers, toast } = useApp()
  const location = useLocation()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [subject, setSubject] = useState('All')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [toDelete, setToDelete] = useState(null)

  const openForm = (t) => {
    setEditing(t || 'new')
    setForm(t ? { ...t, experience: String(t.experience) } : empty)
    setErrors({})
  }

  useEffect(() => {
    if (location.state?.add) {
      openForm()
      navigate(location.pathname, { replace: true, state: null })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const list = useMemo(
    () => teachers.filter((t) => (subject === 'All' || t.subject === subject) && [t.name, t.qualification, t.email].some((x) => x.toLowerCase().includes(q.toLowerCase()))),
    [teachers, subject, q],
  )
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }))

  const save = (e) => {
    e?.preventDefault()
    const err = {}
    if (form.name.trim().length < 3) err.name = 'Enter the teacher’s full name.'
    if (form.qualification.trim().length < 3) err.qualification = 'Enter the highest qualification.'
    if (!(Number(form.experience) >= 0) || form.experience === '') err.experience = 'Enter years of experience.'
    if (!isEmail(form.email)) err.email = 'Enter a valid email address.'
    if (!isPhone(form.phone)) err.phone = 'Enter a valid 10-digit mobile number.'
    setErrors(err)
    if (Object.keys(err).length) return
    if (editing === 'new') {
      setTeachers((ts) => [{ ...form, id: uid('T'), experience: Number(form.experience), classes: 0, students: 0, rating: 0, online: false }, ...ts])
      toast(`${form.name} added to ${form.subject} faculty.`, 'success', 'Teacher added')
    } else {
      setTeachers((ts) => ts.map((t) => (t.id === form.id ? { ...form, experience: Number(form.experience) } : t)))
      toast('Teacher profile updated.', 'success')
    }
    setEditing(null)
  }

  return (
    <>
      <PageHeader title="Teachers" subtitle={`${teachers.length} core faculty · ${teachers.filter((t) => t.online).length} online now`} actions={<Button icon={Plus} onClick={() => openForm()}>Add teacher</Button>} />

      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs value={subject} onChange={setSubject} tabs={[{ value: 'All', label: 'All', count: teachers.length }, ...SUBJECTS.map((s) => ({ value: s, label: s, count: teachers.filter((t) => t.subject === s).length }))]} />
        <SearchInput value={q} onChange={setQ} placeholder="Search faculty…" className="lg:w-72" />
      </div>

      {list.length ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((t) => {
            const st = subjectStyle[t.subject]
            return (
              <article key={t.id} className="card flex flex-col p-5 transition hover:shadow-lift">
                <div className="flex items-start gap-4">
                  <Avatar name={t.name} size={56} online={t.online} />
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-bold text-navy-900">{t.name}</h3>
                    <p className="truncate text-sm text-slate-500">{t.qualification}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <span className={cn('rounded-md px-2 py-0.5 text-xs font-semibold', st.bg, st.text)}>{t.subject}</span>
                      <Badge tone={statusTone[t.status]}>{t.status}</Badge>
                    </div>
                  </div>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                  {[[Briefcase, `${t.experience} yrs`, 'experience'], [Users, t.students, 'students'], [Star, t.rating ? t.rating.toFixed(1) : '—', 'rating']].map(([Icon, v, l]) => (
                    <div key={l} className="rounded-xl bg-surface px-2 py-2.5">
                      <Icon className="mx-auto size-4 text-royal-600" />
                      <p className="mt-1 text-sm font-bold text-navy-900">{v}</p>
                      <p className="text-[11px] text-slate-500">{l}</p>
                    </div>
                  ))}
                </div>
                <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                  <li className="flex items-center gap-2 truncate"><Mail className="size-4 shrink-0 text-slate-400" />{t.email}</li>
                  <li className="flex items-center gap-2"><Phone className="size-4 shrink-0 text-slate-400" />{t.phone}</li>
                  <li className="flex items-center gap-2"><BookOpen className="size-4 shrink-0 text-slate-400" />{t.classes} classes / week</li>
                </ul>
                <div className="mt-auto flex gap-2 pt-5">
                  <Button size="sm" variant="outline" icon={MessageSquare} className="flex-1" onClick={() => navigate('/admin/chat')}>Message</Button>
                  <Button size="sm" variant="outline" icon={Pencil} onClick={() => openForm(t)} aria-label={`Edit ${t.name}`} />
                  <Button size="sm" variant="danger-soft" icon={Trash2} onClick={() => setToDelete(t)} aria-label={`Remove ${t.name}`} />
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <EmptyState icon={GraduationCap} title="No teachers found" message="Try a different subject or search." action={<Button icon={Plus} onClick={() => openForm()}>Add teacher</Button>} />
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing === 'new' ? 'Add teacher' : 'Edit teacher'} icon={GraduationCap} size="lg"
        footer={<><Button variant="outline" onClick={() => setEditing(null)}>Cancel</Button><Button onClick={save}>{editing === 'new' ? 'Add teacher' : 'Save changes'}</Button></>}>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Full name" required error={errors.name} className="sm:col-span-2"><input className={cn('input', errors.name && 'input-error')} value={form.name} onChange={set('name')} placeholder="e.g. Dr. Meenakshi Rao" /></Field>
          <Field label="Subject"><Select value={form.subject} onChange={set('subject')} options={SUBJECTS} /></Field>
          <Field label="Experience (years)" required error={errors.experience}><input className={cn('input', errors.experience && 'input-error')} inputMode="numeric" value={form.experience} onChange={(e) => set('experience')(e.target.value.replace(/\D/g, ''))} /></Field>
          <Field label="Qualification" required error={errors.qualification} className="sm:col-span-2"><input className={cn('input', errors.qualification && 'input-error')} value={form.qualification} onChange={set('qualification')} placeholder="e.g. M.Sc. Physics, IIT Bombay" /></Field>
          <Field label="Email" required error={errors.email}><input className={cn('input', errors.email && 'input-error')} value={form.email} onChange={set('email')} inputMode="email" /></Field>
          <Field label="Mobile" required error={errors.phone}><input className={cn('input', errors.phone && 'input-error')} value={form.phone} onChange={set('phone')} inputMode="tel" /></Field>
          <Field label="Status"><Select value={form.status} onChange={set('status')} options={['Active', 'On Leave', 'Inactive']} /></Field>
        </form>
      </Modal>

      <ConfirmDialog open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={() => { setTeachers((ts) => ts.filter((t) => t.id !== toDelete.id)); toast(`${toDelete.name} removed from faculty.`, 'info'); setToDelete(null) }} title="Remove this teacher?" message={`${toDelete?.name} will be removed from faculty listings. Their past classes stay in reports.`} confirmLabel="Remove" />
    </>
  )
}
