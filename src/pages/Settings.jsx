import { useState } from 'react'
import { Bell, Building2, CreditCard, Palette, Save, ShieldCheck, UserCog } from 'lucide-react'
import Logo from '../components/Logo'
import { Badge, Button, Field, PageHeader, SectionCard, Select } from '../components/ui'
import { useApp } from '../context/AppContext'
import { academy } from '../data/mockData'
import { cn, isEmail, isPhone } from '../lib/utils'

const sections = [
  { id: 'academy', label: 'Academy profile', icon: Building2 },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'payments', label: 'Fees & payments', icon: CreditCard },
  { id: 'roles', label: 'Roles & access', icon: UserCog },
  { id: 'branding', label: 'Branding', icon: Palette },
]

function Toggle({ checked, onChange, label, hint }) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 py-3">
      <span>
        <span className="block text-sm font-semibold text-navy-900">{label}</span>
        {hint && <span className="block text-xs text-slate-500">{hint}</span>}
      </span>
      <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={cn('relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition', checked ? 'bg-royal-600' : 'bg-slate-300')}>
        <span className={cn('absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform', checked && 'translate-x-5')} />
      </button>
    </label>
  )
}

export default function Settings() {
  const { toast } = useApp()
  const [active, setActive] = useState('academy')
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState({})
  const [profile, setProfile] = useState({ name: academy.name, email: academy.email, phone: academy.phone, address: academy.address, hours: academy.hours, session: '2026–27' })
  const [notif, setNotif] = useState({ sms: true, email: true, push: true, parents: true, lowAttendance: true, feeReminders: true })
  const [pay, setPay] = useState({ upi: true, card: true, netbanking: true, cash: true, lateFee: '500', grace: '7', instalments: '5' })
  const roles = [
    { role: 'Director', users: 1, access: 'Full access' },
    { role: 'Academic coordinator', users: 3, access: 'Courses, timetable, tests, announcements' },
    { role: 'Accounts', users: 2, access: 'Fee management, reports' },
    { role: 'Faculty', users: 45, access: 'Classes, materials, assignments, chat' },
  ]

  const save = () => {
    if (active === 'academy') {
      const err = {}
      if (profile.name.trim().length < 3) err.name = 'Enter the academy name.'
      if (!isEmail(profile.email)) err.email = 'Enter a valid email.'
      if (!isPhone(profile.phone)) err.phone = 'Enter a valid phone number.'
      setErrors(err)
      if (Object.keys(err).length) return toast('Please fix the highlighted fields.', 'error')
    }
    setSaving(true)
    setTimeout(() => {
      setSaving(false)
      toast(`${sections.find((s) => s.id === active).label} settings saved.`, 'success', 'Settings updated')
    }, 700)
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Configure the academy profile, notifications, payments and access." actions={active !== 'roles' && active !== 'branding' && <Button icon={Save} loading={saving} onClick={save}>Save changes</Button>} />
      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <nav className="no-scrollbar -mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:px-0" aria-label="Settings sections">
          {sections.map((s) => (
            <button key={s.id} onClick={() => setActive(s.id)} className={cn('flex h-11 shrink-0 cursor-pointer items-center gap-3 rounded-xl px-3.5 text-sm font-semibold transition', active === s.id ? 'bg-white text-navy-900 shadow-card' : 'text-slate-500 hover:bg-white/70 hover:text-navy-900')}>
              <s.icon className={cn('size-4', active === s.id ? 'text-royal-600' : '')} /> {s.label}
            </button>
          ))}
        </nav>

        <div key={active} className="animate-fade-up">
          {active === 'academy' && (
            <SectionCard title="Academy profile">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Academy name" error={errors.name} className="sm:col-span-2"><input className={cn('input', errors.name && 'input-error')} value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></Field>
                <Field label="Contact email" error={errors.email}><input className={cn('input', errors.email && 'input-error')} value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} /></Field>
                <Field label="Phone" error={errors.phone}><input className={cn('input', errors.phone && 'input-error')} value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></Field>
                <Field label="Address" className="sm:col-span-2"><textarea rows={2} className="input resize-none" value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} /></Field>
                <Field label="Office hours"><input className="input" value={profile.hours} onChange={(e) => setProfile({ ...profile, hours: e.target.value })} /></Field>
                <Field label="Academic session"><Select value={profile.session} onChange={(v) => setProfile({ ...profile, session: v })} options={['2025–26', '2026–27', '2027–28']} /></Field>
              </div>
            </SectionCard>
          )}

          {active === 'notifications' && (
            <SectionCard title="Notifications">
              <div className="divide-y divide-slate-100">
                <Toggle checked={notif.sms} onChange={(v) => setNotif({ ...notif, sms: v })} label="SMS alerts" hint="Class changes, results and fee reminders" />
                <Toggle checked={notif.email} onChange={(v) => setNotif({ ...notif, email: v })} label="Email digests" hint="Weekly progress summary to students" />
                <Toggle checked={notif.push} onChange={(v) => setNotif({ ...notif, push: v })} label="App push notifications" hint="Announcements and live-class alerts" />
                <Toggle checked={notif.parents} onChange={(v) => setNotif({ ...notif, parents: v })} label="Copy parents on reports" hint="Monthly attendance and mock scores" />
                <Toggle checked={notif.lowAttendance} onChange={(v) => setNotif({ ...notif, lowAttendance: v })} label="Low-attendance warnings" hint="Alert when attendance drops below 85%" />
                <Toggle checked={notif.feeReminders} onChange={(v) => setNotif({ ...notif, feeReminders: v })} label="Automatic fee reminders" hint="7 days and 1 day before each due date" />
              </div>
            </SectionCard>
          )}

          {active === 'payments' && (
            <SectionCard title="Fees & payments">
              <p className="mb-1 text-sm font-semibold text-navy-900">Accepted payment modes</p>
              <div className="divide-y divide-slate-100">
                <Toggle checked={pay.upi} onChange={(v) => setPay({ ...pay, upi: v })} label="UPI" />
                <Toggle checked={pay.card} onChange={(v) => setPay({ ...pay, card: v })} label="Debit / credit cards" />
                <Toggle checked={pay.netbanking} onChange={(v) => setPay({ ...pay, netbanking: v })} label="Net banking" />
                <Toggle checked={pay.cash} onChange={(v) => setPay({ ...pay, cash: v })} label="Cash / cheque at office" />
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <Field label="Late fee (₹)"><input className="input" inputMode="numeric" value={pay.lateFee} onChange={(e) => setPay({ ...pay, lateFee: e.target.value.replace(/\D/g, '') })} /></Field>
                <Field label="Grace period (days)"><input className="input" inputMode="numeric" value={pay.grace} onChange={(e) => setPay({ ...pay, grace: e.target.value.replace(/\D/g, '') })} /></Field>
                <Field label="Max instalments"><Select value={pay.instalments} onChange={(v) => setPay({ ...pay, instalments: v })} options={['1', '2', '3', '4', '5', '6']} /></Field>
              </div>
            </SectionCard>
          )}

          {active === 'roles' && (
            <SectionCard title="Roles & access" action={<Button size="sm" variant="outline" onClick={() => toast('Invitation link copied for a new staff member.', 'success')}>Invite staff</Button>}>
              <ul className="divide-y divide-slate-100">
                {roles.map((r) => (
                  <li key={r.role} className="flex flex-wrap items-center gap-3 py-3.5">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-royal-50 text-royal-600"><ShieldCheck className="size-5" /></span>
                    <div className="min-w-0 flex-1"><p className="font-semibold text-navy-900">{r.role}</p><p className="text-xs text-slate-500">{r.access}</p></div>
                    <Badge>{r.users} user{r.users > 1 ? 's' : ''}</Badge>
                    <Button size="sm" variant="ghost" onClick={() => toast(`Permissions for ${r.role} opened for review.`, 'info')}>Manage</Button>
                  </li>
                ))}
              </ul>
            </SectionCard>
          )}

          {active === 'branding' && (
            <SectionCard title="Branding">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="rounded-2xl bg-navy-900 p-6"><Logo tone="light" size={56} /></div>
                <div className="rounded-2xl border border-slate-200 p-6"><Logo size={56} /></div>
              </div>
              <p className="mt-6 mb-3 text-sm font-semibold text-navy-900">Brand colours</p>
              <div className="flex flex-wrap gap-3">
                {[['Navy', '#0A1630'], ['Royal blue', '#1F4FD6'], ['Gold', '#D4A537'], ['Surface', '#F4F6FB']].map(([n, c]) => (
                  <div key={n} className="flex items-center gap-3 rounded-xl border border-slate-200 p-2 pr-4">
                    <span className="size-10 rounded-lg ring-1 ring-black/5" style={{ background: c }} />
                    <span><span className="block text-sm font-semibold text-navy-900">{n}</span><span className="font-mono text-xs text-slate-500">{c}</span></span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-slate-500">Tagline: <span className="font-display font-semibold tracking-wider text-navy-900">{academy.tagline}</span></p>
            </SectionCard>
          )}
        </div>
      </div>
    </>
  )
}
