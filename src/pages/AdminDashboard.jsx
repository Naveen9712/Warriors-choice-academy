import { BookOpen, CalendarDays, ClipboardCheck, GraduationCap, IndianRupee, Megaphone, Upload, UserPlus, Users, Wallet } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { BarCompare, Donut } from '../components/Charts'
import DashboardCard from '../components/DashboardCard'
import { Avatar, Badge, SectionCard, Skeleton, statusTone } from '../components/ui'
import { useApp } from '../context/AppContext'
import { enrollmentTrend, formatDate, formatINR, revenueByCourse, subjectStyle } from '../data/mockData'
import { classStatus, cn, formatClock, formatTime, sortByTime, todayName, useFakeLoading, useNow, withDemoToday } from '../lib/utils'

const quick = [
  { icon: UserPlus, label: 'Add student', to: '/admin/students', state: { add: true } },
  { icon: GraduationCap, label: 'Add teacher', to: '/admin/teachers', state: { add: true } },
  { icon: Upload, label: 'Upload material', to: '/admin/materials' },
  { icon: ClipboardCheck, label: 'Create exam', to: '/admin/tests' },
  { icon: Megaphone, label: 'Announce', to: '/admin/announcements' },
  { icon: Wallet, label: 'Record payment', to: '/admin/fees' },
]

export default function AdminDashboard() {
  const { students, teachers, courses, recentPayments, timetable, feeLedger } = useApp()
  const loading = useFakeLoading(600)
  const now = useNow()
  const navigate = useNavigate()

  if (loading)
    return (
      <div className="space-y-6">
        <Skeleton className="h-24" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-36" />)}</div>
        <div className="grid gap-6 xl:grid-cols-3"><Skeleton className="h-80 xl:col-span-2" /><Skeleton className="h-80" /></div>
      </div>
    )

  const revenue = feeLedger.reduce((s, f) => s + f.paid, 0) + 8_240_000
  const outstanding = feeLedger.reduce((s, f) => s + (f.total - f.paid), 0)
  const recentRegs = [...students].sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 5)
  const today = todayName(now)
  const upcoming = withDemoToday(timetable, now)
    .filter((c) => c.day === today)
    .sort(sortByTime)
    .map((c) => ({ ...c, status: classStatus(c, now) }))
    .filter((c) => c.status !== 'completed')

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-royal-600">{formatDate(now, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-navy-900 sm:text-[28px]">Academy overview</h1>
          <p className="mt-1 text-[15px] text-slate-500">Enrolments are up 46% on October, driven by the new crash course.</p>
        </div>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0">
          {quick.map((q) => (
            <button key={q.label} onClick={() => navigate(q.to, { state: q.state })} className="flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-navy-800 shadow-sm transition hover:border-royal-200 hover:bg-royal-50">
              <q.icon className="size-4 text-royal-600" /> {q.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard icon={Users} label="Total students" value={(1641 + students.length).toLocaleString('en-IN')} hint={`${students.filter((s) => s.status === 'Active').length} of the listed records active`} trend={12} tone="blue" to="/admin/students" />
        <DashboardCard icon={GraduationCap} label="Total teachers" value={teachers.length + 38} hint={`${teachers.filter((t) => t.status === 'Active').length} core faculty listed`} tone="teal" to="/admin/teachers" style={{ animationDelay: '60ms' }} />
        <DashboardCard icon={BookOpen} label="Total courses" value={courses.length} hint={`${courses.filter((c) => c.status === 'Active').length} active · ${courses.filter((c) => c.status === 'Draft').length} draft`} tone="violet" to="/admin/courses" style={{ animationDelay: '120ms' }} />
        <DashboardCard icon={IndianRupee} label="Revenue (FY 2026–27)" value={`₹${(revenue / 100000).toFixed(1)}L`} hint={`${formatINR(outstanding)} outstanding`} trend={18} tone="gold" to="/admin/fees" style={{ animationDelay: '180ms' }} />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <SectionCard title="Student enrolments" className="xl:col-span-2" action={<Badge tone="blue">Last 6 months</Badge>}>
          <BarCompare data={enrollmentTrend} xKey="month" series={[{ key: 'students', name: 'New students', color: '#2f66f0' }]} height={280} />
        </SectionCard>
        <SectionCard title="Revenue by programme" action={<span className="text-xs text-slate-500">₹ lakh</span>}>
          <Donut data={revenueByCourse} unit="L" centerValue={`₹${revenueByCourse.reduce((s, r) => s + r.value, 0).toFixed(0)}L`} centerLabel="this year" height={200} />
          <ul className="mt-4 space-y-2 text-sm">
            {revenueByCourse.map((r, i) => (
              <li key={r.name} className="flex items-center gap-2">
                <span className="size-2.5 rounded-full" style={{ background: ['#2f66f0', '#d4a537', '#0f9f8f', '#7c5cff', '#e0577a'][i] }} />
                <span className="flex-1 text-slate-600">{r.name}</span>
                <span className="font-semibold text-navy-900 tabular-nums">₹{r.value}L</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <SectionCard title="Recent registrations" action={<Link to="/admin/students" className="text-sm font-semibold text-royal-600">View all</Link>} bodyClass="px-3 pb-3 pt-2">
          <ul>
            {recentRegs.map((s) => (
              <li key={s.id} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-slate-50">
                <Avatar name={s.name} size={38} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-navy-900">{s.name}</p>
                  <p className="truncate text-xs text-slate-500">{s.course.split(' — ')[0]}</p>
                </div>
                <div className="text-right">
                  <Badge tone={statusTone[s.status]}>{s.status}</Badge>
                  <p className="mt-1 text-[11px] text-slate-400">{formatDate(s.joined, { day: 'numeric', month: 'short' })}</p>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Recent payments" action={<Link to="/admin/fees" className="text-sm font-semibold text-royal-600">Ledger</Link>} bodyClass="px-3 pb-3 pt-2">
          <ul>
            {recentPayments.slice(0, 5).map((p) => (
              <li key={p.id} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-slate-50">
                <span className="flex size-[38px] shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><IndianRupee className="size-4" /></span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-navy-900">{p.name}</p>
                  <p className="truncate text-xs text-slate-500">{p.mode} · {formatDate(p.date, { day: 'numeric', month: 'short' })}, {formatClock(p.date)}</p>
                </div>
                <p className="text-sm font-bold text-emerald-700 tabular-nums">+{formatINR(p.amount)}</p>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Upcoming classes today" action={<Link to="/admin/timetable" className="text-sm font-semibold text-royal-600">Timetable</Link>}>
          {upcoming.length ? (
            <ul className="space-y-3">
              {upcoming.map((c) => (
                <li key={c.id} className="flex items-center gap-3">
                  <span className="w-1 self-stretch rounded-full" style={{ background: (subjectStyle[c.subject] || subjectStyle.General).color }} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-navy-900">{c.subject} · {c.topic}</p>
                    <p className="text-xs text-slate-500">{formatTime(c.start)} · {c.teacher} · {c.room}</p>
                  </div>
                  {c.status === 'live' ? <Badge tone="red" dot>Live</Badge> : <Badge tone="blue">Next</Badge>}
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-col items-center py-8 text-center text-sm text-slate-500"><CalendarDays className="mb-2 size-8 text-slate-300" />All of today’s classes are done.</div>
          )}
          <div className={cn('mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-center')}>
            {[['92%', 'attendance'], ['14', 'classes today'], ['3', 'halls in use']].map(([v, l]) => (
              <div key={l}><p className="text-lg font-extrabold text-navy-900">{v}</p><p className="text-[11px] text-slate-500">{l}</p></div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
