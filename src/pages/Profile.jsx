import { useRef, useState } from 'react'
import { Award, BookOpen, Calendar, Camera, GraduationCap, Hash, KeyRound, Mail, MapPin, Pencil, Phone, School, ShieldCheck, Trash2, User, Users } from 'lucide-react'
import Modal from '../components/Modal'
import { Avatar, Badge, Button, Field, ProgressBar, SectionCard, Select } from '../components/ui'
import { useApp } from '../context/AppContext'
import { formatDate, studentCourses, subjectStyle } from '../data/mockData'
import { cn, isEmail, isPhone } from '../lib/utils'

function Info({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-surface p-3.5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-royal-600 shadow-sm"><Icon className="size-4" /></span>
      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="font-semibold break-words text-navy-900">{value}</p>
      </div>
    </div>
  )
}

export default function Profile() {
  const { profile, setProfile, toast } = useApp()
  const fileRef = useRef(null)
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(profile)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [pwOpen, setPwOpen] = useState(false)
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [pwErr, setPwErr] = useState({})

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }))

  const onPhoto = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    if (!f.type.startsWith('image/')) return toast('Choose a JPG or PNG image.', 'error')
    if (f.size > 5 * 1024 * 1024) return toast('Photo must be under 5 MB.', 'error')
    const reader = new FileReader()
    reader.onload = () => {
      setProfile((p) => ({ ...p, photo: reader.result }))
      toast('Profile photo updated.', 'success')
    }
    reader.readAsDataURL(f)
    e.target.value = ''
  }

  const save = (e) => {
    e?.preventDefault()
    const err = {}
    if (form.name.trim().length < 3) err.name = 'Enter your full name.'
    if (!isEmail(form.email)) err.email = 'Enter a valid email address.'
    if (!isPhone(form.phone)) err.phone = 'Enter a valid 10-digit mobile number.'
    if (!isPhone(form.guardianPhone)) err.guardianPhone = 'Enter a valid 10-digit mobile number.'
    if (form.address.trim().length < 10) err.address = 'Enter your full address.'
    setErrors(err)
    if (Object.keys(err).length) return
    setSaving(true)
    setTimeout(() => {
      setProfile(form)
      setSaving(false)
      setEditing(false)
      toast('Your profile has been updated.', 'success', 'Saved')
    }, 700)
  }

  const changePw = (e) => {
    e?.preventDefault()
    const err = {}
    if (!pw.current) err.current = 'Enter your current password.'
    if (pw.next.length < 8) err.next = 'Use at least 8 characters.'
    else if (!/\d/.test(pw.next) || !/[A-Za-z]/.test(pw.next)) err.next = 'Include both letters and numbers.'
    if (pw.confirm !== pw.next) err.confirm = 'Passwords don’t match.'
    setPwErr(err)
    if (Object.keys(err).length) return
    setPwOpen(false)
    setPw({ current: '', next: '', confirm: '' })
    toast('Password changed. Use it next time you sign in.', 'success', 'Password updated')
  }

  return (
    <div className="space-y-6">
      {/* header */}
      <section className="card overflow-hidden">
        <div className="relative h-32 bg-navy-900 sm:h-40">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_120%_at_85%_0%,rgba(47,102,240,0.55),transparent_60%),radial-gradient(ellipse_40%_100%_at_10%_100%,rgba(212,165,55,0.25),transparent_60%)]" />
          <p className="absolute right-5 bottom-4 hidden font-display text-sm tracking-[0.2em] text-gold-300/80 sm:block">MANY ARE CALLED… FEW CHOSEN.</p>
        </div>
        <div className="flex flex-col gap-5 px-5 pb-6 sm:flex-row sm:items-end sm:px-8">
          <div className="relative -mt-14 w-fit">
            <div className="rounded-full bg-white p-1.5 shadow-lift"><Avatar name={profile.name} src={profile.photo} size={112} /></div>
            <button onClick={() => fileRef.current?.click()} className="absolute right-1 bottom-1 flex size-9 cursor-pointer items-center justify-center rounded-full bg-royal-600 text-white shadow-lift ring-4 ring-white transition hover:bg-royal-700" aria-label="Change profile photo">
              <Camera className="size-4" />
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPhoto} />
          </div>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-extrabold text-navy-900">{profile.name}</h1>
            <p className="text-sm text-slate-500">Student ID <span className="font-mono font-semibold text-navy-800">{profile.id}</span> · Roll no. {profile.rollNo}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Badge tone="navy">{profile.batch}</Badge>
              <Badge tone="gold">{profile.className}</Badge>
              <Badge tone="green" dot>Active</Badge>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {profile.photo && <Button variant="ghost" size="sm" icon={Trash2} onClick={() => { setProfile((p) => ({ ...p, photo: null })); toast('Photo removed.', 'info') }}>Remove photo</Button>}
            <Button variant="outline" icon={KeyRound} onClick={() => { setPwErr({}); setPwOpen(true) }}>Change password</Button>
            <Button icon={Pencil} onClick={() => { setForm(profile); setErrors({}); setEditing(true) }}>Edit profile</Button>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          <SectionCard title="Personal information">
            <div className="grid gap-3 sm:grid-cols-2">
              <Info icon={User} label="Full name" value={profile.name} />
              <Info icon={Mail} label="Email" value={profile.email} />
              <Info icon={Phone} label="Mobile number" value={profile.phone} />
              <Info icon={Calendar} label="Date of birth" value={formatDate(profile.dob, { day: 'numeric', month: 'long', year: 'numeric' })} />
              <Info icon={Users} label="Parent / guardian" value={`${profile.guardian} · ${profile.guardianPhone}`} />
              <Info icon={User} label="Gender" value={profile.gender} />
              <div className="sm:col-span-2"><Info icon={MapPin} label="Address" value={profile.address} /></div>
            </div>
          </SectionCard>

          <SectionCard title="Academic information">
            <div className="grid gap-3 sm:grid-cols-2">
              <Info icon={GraduationCap} label="Programme" value={profile.program} />
              <Info icon={BookOpen} label="Class & stream" value={profile.className} />
              <Info icon={School} label="School / college" value={profile.school} />
              <Info icon={Hash} label="Batch" value={profile.batch} />
              <Info icon={Calendar} label="Joined on" value={formatDate(profile.joined, { day: 'numeric', month: 'long', year: 'numeric' })} />
              <Info icon={Award} label="Current batch rank" value={`#${profile.rank} of ${profile.batchSize}`} />
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Attendance">
            <div className="flex items-end justify-between">
              <p className="text-4xl font-extrabold text-navy-900">{profile.attendance}%</p>
              <Badge tone="green">Above 85% requirement</Badge>
            </div>
            <ProgressBar value={profile.attendance} color="#059669" className="mt-3" height={10} />
            <p className="mt-2 text-xs text-slate-500">164 of 178 classes attended this term</p>
          </SectionCard>

          <SectionCard title="Enrolled courses">
            <ul className="space-y-4">
              {studentCourses.map((c) => (
                <li key={c.id}>
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-navy-900">{c.title}</span>
                    <span className="text-sm font-bold text-navy-900">{c.progress}%</span>
                  </div>
                  <ProgressBar value={c.progress} color={subjectStyle[c.subject].color} />
                  <p className="mt-1 text-xs text-slate-500">{c.teacher}</p>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Account security">
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3"><ShieldCheck className="size-5 text-emerald-600" /><span className="flex-1 text-navy-800">Two-step verification via SMS</span><Badge tone="green">On</Badge></li>
              <li className="flex items-center gap-3"><KeyRound className="size-5 text-slate-400" /><span className="flex-1 text-navy-800">Password last changed</span><span className="text-slate-500">42 days ago</span></li>
            </ul>
          </SectionCard>
        </div>
      </div>

      {/* edit modal */}
      <Modal open={editing} onClose={() => setEditing(false)} title="Edit profile" subtitle="Academic details are managed by the academy office." icon={Pencil} size="lg"
        footer={<><Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button><Button loading={saving} onClick={save}>Save changes</Button></>}>
        <form onSubmit={save} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Full name" required error={errors.name}><input className={cn('input', errors.name && 'input-error')} value={form.name} onChange={set('name')} /></Field>
          <Field label="Email" required error={errors.email}><input className={cn('input', errors.email && 'input-error')} value={form.email} onChange={set('email')} inputMode="email" /></Field>
          <Field label="Mobile number" required error={errors.phone}><input className={cn('input', errors.phone && 'input-error')} value={form.phone} onChange={set('phone')} inputMode="tel" /></Field>
          <Field label="Date of birth"><input type="date" className="input" value={form.dob} onChange={set('dob')} /></Field>
          <Field label="Gender"><Select value={form.gender} onChange={set('gender')} options={['Male', 'Female', 'Prefer not to say']} /></Field>
          <Field label="Parent / guardian name"><input className="input" value={form.guardian} onChange={set('guardian')} /></Field>
          <Field label="Guardian mobile" required error={errors.guardianPhone} className="sm:col-span-2"><input className={cn('input', errors.guardianPhone && 'input-error')} value={form.guardianPhone} onChange={set('guardianPhone')} inputMode="tel" /></Field>
          <Field label="Address" required error={errors.address} className="sm:col-span-2"><textarea rows={3} className={cn('input resize-none', errors.address && 'input-error')} value={form.address} onChange={set('address')} /></Field>
        </form>
      </Modal>

      <Modal open={pwOpen} onClose={() => setPwOpen(false)} title="Change password" icon={KeyRound} size="sm" footer={<><Button variant="outline" onClick={() => setPwOpen(false)}>Cancel</Button><Button onClick={changePw}>Update password</Button></>}>
        <form onSubmit={changePw} className="space-y-4" noValidate>
          {[['current', 'Current password'], ['next', 'New password'], ['confirm', 'Confirm new password']].map(([k, l]) => (
            <Field key={k} label={l} error={pwErr[k]}>
              <input type="password" className={cn('input', pwErr[k] && 'input-error')} value={pw[k]} onChange={(e) => setPw((p) => ({ ...p, [k]: e.target.value }))} />
            </Field>
          ))}
        </form>
      </Modal>
    </div>
  )
}
