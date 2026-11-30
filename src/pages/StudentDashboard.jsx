import { ArrowRight, BookOpen, CalendarClock, CalendarDays, ClipboardCheck, FileText, Megaphone, Radio, Trophy, Video } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { AreaTrend, BarCompare, CHART_COLORS } from '../components/Charts'
import DashboardCard from '../components/DashboardCard'
import { Avatar, Badge, Button, ProgressBar, SectionCard, Skeleton } from '../components/ui'
import { useApp } from '../context/AppContext'
import { formatDate, scoreTrend, studentCourses, subjectStyle, weeklyStudy } from '../data/mockData'
import { classStatus, cn, daysUntil, formatTime, sortByTime, todayName, useFakeLoading, useNow, withDemoToday } from '../lib/utils'

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-48" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-36" />)}
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        <Skeleton className="h-80 xl:col-span-2" />
        <Skeleton className="h-80" />
      </div>
    </div>
  )
}

export default function StudentDashboard() {
  const { profile, timetable, assignments, tests, announcements, toast } = useApp()
  const loading = useFakeLoading(600)
  const now = useNow()
  const navigate = useNavigate()

  if (loading) return <DashboardSkeleton />

  const week = withDemoToday(timetable, now)
  const today = todayName(now)
  const todays = week.filter((c) => c.day === today).sort(sortByTime).map((c) => ({ ...c, status: classStatus(c, now) }))
  const live = todays.find((c) => c.status === 'live')
  const nextUp = todays.find((c) => c.status === 'upcoming')
  const upcomingCount = week.filter((c) => classStatus(c, now) !== 'completed').length
  const pending = assignments.filter((a) => a.status === 'pending')
  const completedTests = tests.filter((t) => t.status === 'completed')
  const upcomingTests = tests.filter((t) => t.status !== 'completed').slice(0, 3)
  const overall = Math.round(studentCourses.reduce((s, c) => s + c.progress, 0) / studentCourses.length)

  return (
    <div className="space-y-6">
      {/* welcome */}
      <section className="relative overflow-hidden rounded-3xl bg-navy-900 p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -top-24 right-0 size-80 rounded-full bg-royal-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 size-64 rounded-full bg-gold-500/15 blur-3xl" />
        <div className="relative grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="flex items-start gap-4">
            <Avatar name={profile.name} src={profile.photo} size={64} className="ring-4 ring-white/10 rounded-full" />
            <div>
              <p className="text-sm text-gold-300">{formatDate(now, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
              <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">Welcome back, {profile.name.split(' ')[0]}</h1>
              <p className="mt-1 text-sm text-slate-300">
                {profile.program} · {profile.batch} · <span className="whitespace-nowrap">ID {profile.id}</span>
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold">Attendance {profile.attendance}%</span>
                <span className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold">Batch rank #{profile.rank} of {profile.batchSize}</span>
                <span className="rounded-lg bg-gold-500/20 px-3 py-1.5 text-xs font-semibold text-gold-300">Overall progress {overall}%</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
            {live ? (
              <>
                <p className="flex items-center gap-2 text-xs font-bold text-rose-300">
                  <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-rose-400" /><span className="relative size-2 rounded-full bg-rose-400" /></span>
                  LIVE NOW · ends {formatTime(live.end)}
                </p>
                <p className="mt-2 text-lg font-bold">{live.subject}: {live.topic}</p>
                <p className="text-sm text-slate-400">{live.teacher} · {live.room}</p>
                <Button variant="gold" size="sm" icon={Video} className="mt-3" onClick={() => toast(`Joining ${live.subject} live class…`, 'info', 'Connecting')}>
                  Join live class
                </Button>
              </>
            ) : nextUp ? (
              <>
                <p className="text-xs font-bold text-gold-300">UP NEXT · {formatTime(nextUp.start)}</p>
                <p className="mt-2 text-lg font-bold">{nextUp.subject}: {nextUp.topic}</p>
                <p className="text-sm text-slate-400">{nextUp.teacher}</p>
              </>
            ) : (
              <>
                <p className="text-xs font-bold text-gold-300">CLASSES DONE FOR TODAY</p>
                <p className="mt-2 text-lg font-bold">Time for revision & DPPs</p>
                <Link to="/student/timetable" className="mt-2 inline-flex items-center gap-1 text-sm text-royal-200 hover:text-white">View tomorrow’s schedule <ArrowRight className="size-4" /></Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard icon={BookOpen} label="Enrolled courses" value={studentCourses.length} hint="JEE Warrior programme" tone="blue" to="/student/courses" />
        <DashboardCard icon={CalendarDays} label="Upcoming classes" value={upcomingCount} hint={`${todays.filter((c) => c.status !== 'completed').length} left today`} tone="teal" to="/student/timetable" style={{ animationDelay: '60ms' }} />
        <DashboardCard icon={FileText} label="Pending assignments" value={pending.length} hint={pending[0] ? `Next due ${formatDate(pending.map((p) => p.deadline).sort()[0], { day: 'numeric', month: 'short' })}` : 'All caught up'} tone="gold" to="/student/assignments" style={{ animationDelay: '120ms' }} />
        <DashboardCard icon={ClipboardCheck} label="Completed tests" value={completedTests.length} hint="Avg accuracy 81%" tone="violet" trend={6} to="/student/tests" style={{ animationDelay: '180ms' }} />
      </div>

      {/* charts */}
      <div className="grid gap-6 xl:grid-cols-3">
        <SectionCard title="Learning progress" className="xl:col-span-2" action={<Badge tone="blue">Last 5 mocks · %</Badge>}>
          <AreaTrend
            data={scoreTrend}
            xKey="test"
            unit="%"
            series={[
              { key: 'Physics', color: subjectStyle.Physics.color },
              { key: 'Chemistry', color: subjectStyle.Chemistry.color },
              { key: 'Mathematics', color: subjectStyle.Mathematics.color },
            ]}
          />
          <div className="mt-3 flex flex-wrap gap-4 text-sm">
            {['Physics', 'Chemistry', 'Mathematics'].map((s) => (
              <span key={s} className="flex items-center gap-2 text-slate-600"><span className="size-2.5 rounded-full" style={{ background: subjectStyle[s].color }} />{s}</span>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Course completion" action={<Link to="/student/courses" className="text-sm font-semibold text-royal-600 hover:text-royal-700">View all</Link>}>
          <div className="space-y-5">
            {studentCourses.map((c) => (
              <div key={c.id}>
                <div className="mb-2 flex items-center justify-between gap-3 text-sm">
                  <span className="truncate font-semibold text-navy-900">{c.title}</span>
                  <span className="font-bold text-navy-900 tabular-nums">{c.progress}%</span>
                </div>
                <ProgressBar value={c.progress} color={subjectStyle[c.subject].color} />
                <p className="mt-1.5 text-xs text-slate-500">{c.done} of {c.total} lessons</p>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* today's schedule */}
        <SectionCard title={`Today · ${today}`} action={<Link to="/student/timetable" className="text-sm font-semibold text-royal-600 hover:text-royal-700">Full timetable</Link>}>
          <ol className="relative space-y-4 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-slate-200">
            {todays.map((c) => (
              <li key={c.id} className="relative pl-6">
                <span className={cn('absolute top-1.5 left-0 size-[11px] rounded-full ring-4 ring-white', c.status === 'live' ? 'bg-rose-500' : c.status === 'completed' ? 'bg-slate-300' : 'bg-royal-500')} />
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className={cn('text-sm font-bold', c.status === 'completed' ? 'text-slate-400' : 'text-navy-900')}>{c.subject} · {c.topic}</p>
                    <p className="text-xs text-slate-500">{formatTime(c.start)} – {formatTime(c.end)} · {c.teacher}</p>
                  </div>
                  {c.status === 'live' && <Badge tone="red" dot>Live</Badge>}
                  {c.status === 'completed' && <Badge>Done</Badge>}
                </div>
              </li>
            ))}
          </ol>
        </SectionCard>

        {/* study hours */}
        <SectionCard title="Study hours this week" action={<span className="text-sm font-bold text-navy-900">{weeklyStudy.reduce((s, d) => s + d.hours, 0).toFixed(1)} h</span>}>
          <BarCompare data={weeklyStudy} xKey="day" unit=" h" series={[{ key: 'hours', name: 'Hours', color: CHART_COLORS[0] }]} height={230} />
        </SectionCard>

        {/* upcoming tests + pending */}
        <SectionCard title="Coming up">
          <ul className="space-y-3">
            {upcomingTests.map((t) => {
              const d = daysUntil(t.date, now)
              return (
                <li key={t.id} className="flex items-center gap-3 rounded-2xl bg-surface p-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600"><Trophy className="size-5" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-navy-900">{t.title}</p>
                    <p className="text-xs text-slate-500">{t.status === 'available' ? 'Available now' : d === 1 ? 'Tomorrow' : `In ${d} days`} · {t.duration} min</p>
                  </div>
                  {t.status === 'available' && <Button size="sm" onClick={() => navigate('/student/tests')}>Start</Button>}
                </li>
              )
            })}
            {pending.slice(0, 2).map((a) => {
              const d = daysUntil(a.deadline, now)
              return (
                <li key={a.id} className="flex items-center gap-3 rounded-2xl bg-surface p-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-600"><CalendarClock className="size-5" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-navy-900">{a.title}</p>
                    <p className={cn('text-xs', d <= 1 ? 'font-semibold text-rose-600' : 'text-slate-500')}>{d < 0 ? 'Overdue' : d === 0 ? 'Due today' : d === 1 ? 'Due tomorrow' : `Due in ${d} days`}</p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => navigate('/student/assignments')}>Upload</Button>
                </li>
              )
            })}
          </ul>
        </SectionCard>
      </div>

      {/* announcements */}
      <SectionCard title="Recent announcements" action={<Link to="/student/announcements" className="text-sm font-semibold text-royal-600 hover:text-royal-700">See all</Link>} bodyClass="p-2 sm:p-3">
        <ul className="divide-y divide-slate-100">
          {announcements.slice(0, 4).map((a) => (
            <li key={a.id}>
              <Link to="/student/announcements" className="flex items-start gap-4 rounded-xl p-3 transition hover:bg-slate-50">
                <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-xl', a.read ? 'bg-slate-100 text-slate-500' : 'bg-royal-50 text-royal-600')}>
                  {a.category === 'Exam' ? <Radio className="size-5" /> : <Megaphone className="size-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className={cn('text-[15px]', a.read ? 'font-medium text-slate-700' : 'font-bold text-navy-900')}>{a.title}</p>
                  <p className="mt-0.5 line-clamp-1 text-sm text-slate-500">{a.body}</p>
                </div>
                <div className="hidden shrink-0 flex-col items-end gap-1 sm:flex">
                  <Badge tone={a.category === 'Important' ? 'red' : a.category === 'Exam' ? 'purple' : a.category === 'Holiday' ? 'green' : 'blue'}>{a.category}</Badge>
                  <span className="text-xs text-slate-400">{formatDate(a.date, { day: 'numeric', month: 'short' })}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </SectionCard>
    </div>
  )
}
