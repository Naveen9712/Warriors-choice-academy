import { useMemo, useState } from 'react'
import { BellRing, CalendarDays, Clock, MapPin, Plus, Radio, Trash2, User, Video } from 'lucide-react'
import Modal, { ConfirmDialog } from '../components/Modal'
import { Badge, Button, Field, PageHeader, Select, Tabs } from '../components/ui'
import { useApp } from '../context/AppContext'
import { DAYS, SUBJECTS, subjectStyle } from '../data/mockData'
import { classStatus, cn, formatTime, sortByTime, todayName, uid, useIsAdmin, useNow, withDemoToday } from '../lib/utils'

const statusBadge = {
  live: <Badge tone="red" dot>Live now</Badge>,
  completed: <Badge tone="slate">Completed</Badge>,
  upcoming: <Badge tone="blue">Upcoming</Badge>,
}

function ClassBlock({ c, onClick, compact }) {
  const s = subjectStyle[c.subject] || subjectStyle.General
  return (
    <button
      onClick={() => onClick(c)}
      className={cn(
        'group relative w-full cursor-pointer overflow-hidden rounded-xl border border-l-4 bg-white p-3 text-left transition hover:-translate-y-0.5 hover:shadow-card',
        c.status === 'live' ? 'border-rose-200 ring-2 ring-rose-100' : 'border-slate-200/80',
        c.status === 'completed' && 'opacity-60',
      )}
      style={{ borderLeftColor: s.color }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold whitespace-nowrap text-slate-500">{formatTime(c.start)}</span>
        {c.status === 'live' && (
          <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-rose-400" /><span className="relative size-2 rounded-full bg-rose-500" /></span>
        )}
      </div>
      <p className="mt-1 text-[13px] leading-tight font-bold text-navy-900">{c.subject === 'General' ? c.topic.split(' — ')[0] : c.subject}</p>
      {!compact && <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">{c.subject === 'General' ? c.room : c.topic}</p>}
      <p className="mt-1.5 truncate text-[11px] text-slate-400">{c.teacher}</p>
    </button>
  )
}

export default function TimeTable() {
  const { timetable, setTimetable, teachers, toast } = useApp()
  const isAdmin = useIsAdmin()
  const now = useNow()
  const today = todayName(now)
  const [day, setDay] = useState(today)
  const [subject, setSubject] = useState('All')
  const [selected, setSelected] = useState(null)
  const [adding, setAdding] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  const [form, setForm] = useState({ day: today, subject: 'Physics', topic: '', teacher: teachers[0].name, start: '18:00', end: '19:30', room: 'Hall A · Live' })
  const [errors, setErrors] = useState({})

  const week = useMemo(
    () => withDemoToday(timetable, now).map((c) => ({ ...c, status: classStatus(c, now) })).filter((c) => subject === 'All' || c.subject === subject),
    [timetable, now, subject],
  )
  const byDay = (d) => week.filter((c) => c.day === d).sort(sortByTime)
  const live = week.find((c) => c.status === 'live')
  const next = byDay(today).find((c) => c.status === 'upcoming') || week.find((c) => c.status === 'upcoming')
  const weekDates = useMemo(() => {
    const monday = new Date(now)
    monday.setDate(now.getDate() - ((now.getDay() + 6) % 7))
    return DAYS.map((_, i) => {
      const d = new Date(monday)
      d.setDate(monday.getDate() + i)
      return d
    })
  }, [now])

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }))
  const addClass = (e) => {
    e.preventDefault()
    const err = {}
    if (form.topic.trim().length < 3) err.topic = 'Enter the topic for this class.'
    if (form.end <= form.start) err.end = 'End time must be after the start time.'
    setErrors(err)
    if (Object.keys(err).length) return
    setTimetable((t) => [...t, { ...form, id: uid('TT'), custom: true }])
    toast(`${form.subject} class added on ${form.day} at ${formatTime(form.start)}.`, 'success', 'Class scheduled')
    setAdding(false)
    setForm((f) => ({ ...f, topic: '' }))
  }

  return (
    <>
      <PageHeader
        title="Time Table"
        subtitle={isAdmin ? 'Plan the weekly schedule across batches and faculty.' : 'Your weekly class schedule for Warrior A. Live classes can be joined from here.'}
        actions={
          <>
            <Select value={subject} onChange={setSubject} options={['All', ...SUBJECTS.filter((s) => s !== 'Biology'), 'General'].map((s) => ({ value: s, label: s === 'All' ? 'All subjects' : s === 'General' ? 'Tests & mentoring' : s }))} className="w-48" aria-label="Filter by subject" />
            {isAdmin && <Button icon={Plus} onClick={() => setAdding(true)}>Add class</Button>}
          </>
        }
      />

      {/* live + next */}
      <div className="mb-6 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2">
        <div className={cn('flex items-center gap-4 rounded-2xl p-5', live ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white' : 'card')}>
          <span className={cn('flex size-12 shrink-0 items-center justify-center rounded-xl', live ? 'bg-white/20' : 'bg-slate-100 text-slate-500')}><Radio className="size-6" /></span>
          <div className="min-w-0 flex-1">
            <p className={cn('text-xs font-bold', live ? 'text-rose-100' : 'text-slate-500')}>{live ? `LIVE NOW · until ${formatTime(live.end)}` : 'NO LIVE CLASS RIGHT NOW'}</p>
            <p className={cn('truncate text-[17px] font-bold', !live && 'text-navy-900')}>{live ? `${live.subject} · ${live.topic}` : 'Check the next class below'}</p>
            {live && <p className="text-sm text-rose-100">{live.teacher}</p>}
          </div>
          {live && <Button variant="outline" size="sm" icon={Video} className="border-white/40 bg-white text-rose-600 hover:bg-rose-50" onClick={() => toast(`Joining ${live.subject} live class…`, 'info', 'Connecting')}>Join</Button>}
        </div>
        <div className="card flex items-center gap-4 p-5">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal-600"><Clock className="size-6" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-500">UP NEXT · {next ? `${next.day === today ? 'Today' : next.day}, ${formatTime(next.start)}` : '—'}</p>
            <p className="truncate text-[17px] font-bold text-navy-900">{next ? `${next.subject} · ${next.topic}` : 'No more classes this week'}</p>
            {next && <p className="text-sm text-slate-500">{next.teacher} · {next.room}</p>}
          </div>
          {next && !isAdmin && <Button variant="outline" size="sm" icon={BellRing} onClick={() => toast(`We’ll remind you 10 minutes before ${next.subject}.`, 'success', 'Reminder set')}>Remind</Button>}
        </div>
      </div>

      {/* desktop week grid */}
      <div className="card hidden overflow-hidden xl:block">
        <div className="grid grid-cols-7 divide-x divide-slate-100">
          {DAYS.map((d, i) => {
            const isToday = d === today
            const classes = byDay(d)
            return (
              <div key={d} className={cn('flex min-h-[460px] flex-col', isToday && 'bg-royal-50/40')}>
                <div className={cn('border-b border-slate-100 px-3 py-3 text-center', isToday && 'bg-navy-900 text-white')}>
                  <p className={cn('text-xs font-semibold', isToday ? 'text-gold-300' : 'text-slate-500')}>{d.slice(0, 3).toUpperCase()}</p>
                  <p className="text-xl font-extrabold">{weekDates[i].getDate()}</p>
                </div>
                <div className="flex-1 space-y-2 p-2">
                  {classes.length ? classes.map((c) => <ClassBlock key={c.id} c={c} onClick={setSelected} />) : <p className="pt-6 text-center text-xs text-slate-400">No classes</p>}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* tablet & mobile: day tabs + list */}
      <div className="xl:hidden">
        <Tabs
          tabs={DAYS.map((d, i) => ({ value: d, label: `${d.slice(0, 3)} ${weekDates[i].getDate()}`, count: byDay(d).length }))}
          value={day}
          onChange={setDay}
          className="mb-4"
        />
        <div className="space-y-3">
          {byDay(day).length ? (
            byDay(day).map((c) => {
              const s = subjectStyle[c.subject] || subjectStyle.General
              return (
                <button key={c.id} onClick={() => setSelected(c)} className={cn('card flex w-full cursor-pointer items-stretch gap-4 p-4 text-left transition hover:shadow-lift', c.status === 'completed' && 'opacity-70')}>
                  <div className="w-16 shrink-0 text-right sm:w-20">
                    <p className="text-sm font-extrabold whitespace-nowrap text-navy-900">{formatTime(c.start)}</p>
                    <p className="text-xs whitespace-nowrap text-slate-400">{formatTime(c.end)}</p>
                  </div>
                  <span className="w-1 shrink-0 rounded-full" style={{ background: s.color }} />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold text-navy-900">{c.subject === 'General' ? 'Tests & mentoring' : c.subject}</p>
                      {statusBadge[c.status]}
                    </div>
                    <p className="text-sm text-navy-800">{c.topic}</p>
                    <p className="mt-1 text-xs text-slate-500">{c.teacher} · {c.room}</p>
                  </div>
                </button>
              )
            })
          ) : (
            <div className="card p-10 text-center text-sm text-slate-500">No classes scheduled for {day}.</div>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-4 text-xs text-slate-500">
        {['Physics', 'Chemistry', 'Mathematics', 'General'].map((s) => (
          <span key={s} className="flex items-center gap-1.5"><span className="size-2.5 rounded-sm" style={{ background: subjectStyle[s].color }} />{s === 'General' ? 'Tests & mentoring' : s}</span>
        ))}
      </div>

      {/* class detail */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected?.subject === 'General' ? selected?.topic : `${selected?.subject} · ${selected?.topic}`}
        icon={CalendarDays}
        size="sm"
        footer={
          selected && (
            <>
              {isAdmin ? (
                <Button variant="danger-soft" icon={Trash2} onClick={() => { setToDelete(selected); setSelected(null) }}>Remove class</Button>
              ) : selected.status === 'live' ? (
                <Button variant="danger" icon={Video} onClick={() => { toast('Joining the live class…', 'info', 'Connecting'); setSelected(null) }}>Join live class</Button>
              ) : selected.status === 'upcoming' ? (
                <Button icon={BellRing} onClick={() => { toast('Reminder set for 10 minutes before class.', 'success'); setSelected(null) }}>Set reminder</Button>
              ) : (
                <Button variant="outline" icon={Video} onClick={() => { toast('Recording will be available in Study Materials.', 'info'); setSelected(null) }}>Watch recording</Button>
              )}
            </>
          )
        }
      >
        {selected && (
          <dl className="space-y-3 text-sm">
            <div className="flex items-center gap-3"><dt className="sr-only">Status</dt>{statusBadge[selected.status]}</div>
            <div className="flex items-center gap-3"><Clock className="size-4 text-slate-400" /><dd>{selected.day}, {formatTime(selected.start)} – {formatTime(selected.end)}</dd></div>
            <div className="flex items-center gap-3"><User className="size-4 text-slate-400" /><dd>{selected.teacher}</dd></div>
            <div className="flex items-center gap-3"><MapPin className="size-4 text-slate-400" /><dd>{selected.room}</dd></div>
          </dl>
        )}
      </Modal>

      {/* admin: add class */}
      <Modal open={adding} onClose={() => setAdding(false)} title="Schedule a class" icon={Plus} footer={<><Button variant="outline" onClick={() => setAdding(false)}>Cancel</Button><Button onClick={addClass}>Add to timetable</Button></>}>
        <form onSubmit={addClass} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Day"><Select value={form.day} onChange={set('day')} options={DAYS} /></Field>
          <Field label="Subject"><Select value={form.subject} onChange={set('subject')} options={[...SUBJECTS, 'General']} /></Field>
          <Field label="Topic" required error={errors.topic} className="sm:col-span-2"><input className={cn('input', errors.topic && 'input-error')} value={form.topic} onChange={set('topic')} placeholder="e.g. Rotational Dynamics" /></Field>
          <Field label="Teacher" className="sm:col-span-2"><Select value={form.teacher} onChange={set('teacher')} options={teachers.map((t) => t.name)} /></Field>
          <Field label="Start time"><input type="time" className="input" value={form.start} onChange={set('start')} /></Field>
          <Field label="End time" error={errors.end}><input type="time" className={cn('input', errors.end && 'input-error')} value={form.end} onChange={set('end')} /></Field>
          <Field label="Room / mode" className="sm:col-span-2"><Select value={form.room} onChange={set('room')} options={['Hall A · Live', 'Hall B · Live', 'Hall C · Live', 'Online · Live', 'Exam Hall · CBT']} /></Field>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          setTimetable((t) => t.filter((c) => c.id !== toDelete.id))
          toast('Class removed from the timetable.', 'info')
          setToDelete(null)
        }}
        title="Remove this class?"
        message={`${toDelete?.subject} · ${toDelete?.topic} on ${toDelete?.day} will be removed for all students.`}
        confirmLabel="Remove"
      />
    </>
  )
}
