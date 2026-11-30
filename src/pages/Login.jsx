import { useState } from 'react'
import { ArrowLeft, Eye, EyeOff, GraduationCap, KeyRound, Lock, Mail, PlayCircle, ShieldCheck, Sparkles } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Logo, { logoSrc } from '../components/Logo'
import Modal from '../components/Modal'
import { Button, Field } from '../components/ui'
import { useApp } from '../context/AppContext'
import { academy } from '../data/mockData'
import { cn, isEmail, isPhone } from '../lib/utils'

const DEMO = {
  student: { id: 'aarav.sharma@student.wca.in', password: 'warrior@123', alt: ['9000014201', '+91 90000 14201'] },
  admin: { id: 'admin@warriorschoiceacademy.in', password: 'admin@123', alt: [] },
}

export default function Login() {
  const { user, login, toast } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [role, setRole] = useState('student')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [remember, setRemember] = useState(true)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(null)
  const [forgotOpen, setForgotOpen] = useState(false)
  const [resetId, setResetId] = useState('')
  const [resetSent, setResetSent] = useState(false)

  if (user && !loading) return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />

  const finish = (asRole, id) => {
    const u = login(asRole, { remember, identifier: id })
    toast(`Welcome back, ${u.name.split(' ')[0]}!`, 'success', 'Signed in')
    const from = location.state?.from
    navigate(from && from.startsWith(`/${asRole}`) ? from : `/${asRole}`, { replace: true })
  }

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    const id = identifier.trim()
    if (!id) err.identifier = 'Enter your email or mobile number.'
    else if (!isEmail(id) && !isPhone(id)) err.identifier = 'That doesn’t look like a valid email or 10-digit mobile number.'
    if (!password) err.password = 'Enter your password.'
    else if (password.length < 6) err.password = 'Password must be at least 6 characters.'
    setErrors(err)
    if (Object.keys(err).length) return

    setLoading('form')
    setTimeout(() => {
      const demo = DEMO[role]
      const idOk = id.toLowerCase() === demo.id || demo.alt.includes(id.replace(/\s/g, '')) || demo.alt.includes(id)
      if (!idOk || password !== demo.password) {
        setLoading(null)
        setErrors({ password: 'Incorrect credentials. Use the demo details shown below.' })
        toast('Those credentials don’t match a demo account.', 'error', 'Sign-in failed')
        return
      }
      finish(role, id)
    }, 900)
  }

  const demoLogin = (asRole) => {
    setRole(asRole)
    setIdentifier(DEMO[asRole].id)
    setPassword(DEMO[asRole].password)
    setErrors({})
    setLoading(asRole)
    setTimeout(() => finish(asRole, DEMO[asRole].id), 800)
  }

  const sendReset = (e) => {
    e.preventDefault()
    if (!isEmail(resetId) && !isPhone(resetId)) return toast('Enter a registered email or mobile number.', 'error')
    setResetSent(true)
    toast('Password reset instructions are on their way.', 'success', 'Check your inbox')
  }

  return (
    <div className="grid min-h-dvh bg-white lg:grid-cols-[1.05fr_1fr]">
      {/* brand panel */}
      <aside className="relative hidden overflow-hidden bg-navy-950 p-12 text-white lg:flex lg:flex-col">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(47,102,240,0.35),transparent_65%),radial-gradient(ellipse_40%_30%_at_80%_95%,rgba(212,165,55,0.18),transparent_60%)]" />
        <Link to="/" className="relative">
          <Logo tone="light" size={48} />
        </Link>
        <div className="relative my-auto flex flex-col items-center text-center">
          <img src={logoSrc} alt="" className="animate-float w-64 drop-shadow-[0_25px_45px_rgba(212,165,55,0.35)] xl:w-72" />
          <p className="mt-8 font-display text-2xl tracking-[0.12em] text-gold-300">{academy.tagline}</p>
          <p className="mt-4 max-w-md text-[16px] leading-relaxed text-slate-300">Your classes, tests, notes, mentors and fees — one secure portal for every Warrior’s Choice student.</p>
        </div>
        <div className="relative grid grid-cols-3 gap-3 text-sm">
          {[[ShieldCheck, 'Secure sign-in'], [GraduationCap, 'Student & admin'], [Sparkles, 'Live updates']].map(([Icon, t]) => (
            <div key={t} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-slate-300">
              <Icon className="size-4 text-gold-400" /> {t}
            </div>
          ))}
        </div>
      </aside>

      {/* form */}
      <main className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-navy-900">
            <ArrowLeft className="size-4" /> Back to website
          </Link>
          <Logo size={36} className="lg:hidden" showText={false} />
        </div>

        <div className="mx-auto my-auto w-full max-w-md py-10">
          <div className="mb-8 lg:hidden">
            <Logo size={52} />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-navy-900">Sign in to your portal</h1>
          <p className="mt-2 text-[15px] text-slate-500">Welcome back, warrior. Let’s pick up where you left off.</p>

          <div className="mt-7 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1" role="tablist">
            {[['student', 'Student login'], ['admin', 'Admin login']].map(([r, label]) => (
              <button
                key={r}
                role="tab"
                aria-selected={role === r}
                onClick={() => {
                  setRole(r)
                  setErrors({})
                }}
                className={cn('h-10 cursor-pointer rounded-lg text-sm font-semibold transition', role === r ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-500 hover:text-navy-900')}
              >
                {label}
              </button>
            ))}
          </div>

          <form onSubmit={submit} noValidate className="mt-6 space-y-4">
            <Field label="Email or mobile number" error={errors.identifier}>
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  className={cn('input h-12 pl-10', errors.identifier && 'input-error')}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={role === 'admin' ? 'admin@warriorschoiceacademy.in' : 'you@student.wca.in or 98480 12345'}
                  autoComplete="username"
                />
              </div>
            </Field>
            <Field label="Password" error={errors.password}>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-slate-400" />
                <input
                  type={show ? 'text' : 'password'}
                  className={cn('input h-12 pr-11 pl-10', errors.password && 'input-error')}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShow((s) => !s)} className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded-lg p-2 text-slate-400 hover:text-navy-900" aria-label={show ? 'Hide password' : 'Show password'}>
                  {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </Field>

            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-600 select-none">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-4 cursor-pointer rounded accent-royal-600" />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => {
                  setResetId(identifier)
                  setResetSent(false)
                  setForgotOpen(true)
                }}
                className="cursor-pointer text-sm font-semibold text-royal-600 hover:text-royal-700"
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" size="lg" className="w-full" loading={loading === 'form'}>
              Login
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3 text-xs font-medium text-slate-400">
            <span className="h-px flex-1 bg-slate-200" /> or explore instantly <span className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="gold" icon={PlayCircle} loading={loading === 'student'} disabled={!!loading} onClick={() => demoLogin('student')}>
              Demo student
            </Button>
            <Button variant="navy" icon={ShieldCheck} loading={loading === 'admin'} disabled={!!loading} onClick={() => demoLogin('admin')}>
              Demo admin
            </Button>
          </div>

          <div className="mt-6 rounded-2xl border border-dashed border-royal-200 bg-royal-50/50 p-4 text-sm">
            <p className="flex items-center gap-2 font-semibold text-navy-900">
              <KeyRound className="size-4 text-royal-600" /> Demo credentials
            </p>
            <p className="mt-2 text-slate-600">
              Student: <span className="font-mono text-[13px] text-navy-900">{DEMO.student.id}</span> / <span className="font-mono text-[13px] text-navy-900">{DEMO.student.password}</span>
            </p>
            <p className="mt-1 text-slate-600">
              Admin: <span className="font-mono text-[13px] break-all text-navy-900">{DEMO.admin.id}</span> / <span className="font-mono text-[13px] text-navy-900">{DEMO.admin.password}</span>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-slate-400">© {new Date().getFullYear()} Warrior’s Choice Academy · Prototype</p>
      </main>

      <Modal open={forgotOpen} onClose={() => setForgotOpen(false)} title="Reset your password" subtitle="We’ll send a reset link to your registered email or mobile." icon={KeyRound} size="sm">
        {resetSent ? (
          <div className="py-2 text-center">
            <p className="text-[15px] text-slate-600">
              If <span className="font-semibold text-navy-900">{resetId}</span> is registered, you’ll receive a reset link in a few minutes.
            </p>
            <Button className="mt-5" onClick={() => setForgotOpen(false)}>Back to login</Button>
          </div>
        ) : (
          <form onSubmit={sendReset} className="space-y-4">
            <Field label="Email or mobile number">
              <input className="input h-12" value={resetId} onChange={(e) => setResetId(e.target.value)} placeholder="you@student.wca.in" />
            </Field>
            <Button type="submit" className="w-full" size="lg">Send reset link</Button>
          </form>
        )}
      </Modal>
    </div>
  )
}
