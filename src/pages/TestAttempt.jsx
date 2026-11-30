import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Bookmark, CheckCircle2, ChevronLeft, ChevronRight, Clock, Eraser, Grid3x3, MinusCircle, RotateCcw, Send, Target, Timer, Trophy, X, XCircle } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { RadialProgress } from '../components/Charts'
import Logo from '../components/Logo'
import Modal from '../components/Modal'
import { Badge, Button, ProgressBar, Tabs } from '../components/ui'
import { useApp } from '../context/AppContext'
import { questionBank, subjectStyle } from '../data/mockData'
import { cn } from '../lib/utils'

const LETTERS = ['A', 'B', 'C', 'D']
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

// ── Results ──────────────────────────────────────────────────
function Results({ test, result, onRetake }) {
  const [filter, setFilter] = useState('all')
  const pct = Math.max(0, Math.round((result.score / result.max) * 100))
  const shown = result.review.filter((r) => filter === 'all' || r.state === filter)
  const verdict = pct >= 80 ? 'Outstanding — warrior form!' : pct >= 60 ? 'Strong attempt. Keep sharpening.' : pct >= 40 ? 'Good start. Review the misses below.' : 'Every mock is practice. Study the solutions.'

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <section className="relative overflow-hidden rounded-3xl bg-navy-900 p-6 text-white sm:p-8">
        <div className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-royal-500/30 blur-3xl" />
        <div className="relative flex flex-col items-center gap-6 sm:flex-row">
          <div className="rounded-full bg-white p-2"><RadialProgress value={pct} size={150} color={pct >= 60 ? '#059669' : '#d4a537'} label="score" /></div>
          <div className="text-center sm:text-left">
            <Badge tone="gold">Test submitted{result.auto ? ' · time up' : ''}</Badge>
            <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">{test.title}</h1>
            <p className="mt-1 text-slate-300">{verdict}</p>
            <p className="mt-4 text-4xl font-extrabold tabular-nums">{result.score}<span className="text-lg text-slate-400"> / {result.max}</span></p>
          </div>
        </div>
      </section>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {[
          [CheckCircle2, 'Correct', result.correct, 'text-emerald-600 bg-emerald-50'],
          [XCircle, 'Incorrect', result.incorrect, 'text-rose-600 bg-rose-50'],
          [MinusCircle, 'Unattempted', result.skipped, 'text-slate-500 bg-slate-100'],
          [Target, 'Accuracy', `${result.accuracy}%`, 'text-royal-600 bg-royal-50'],
          [Clock, 'Time taken', fmt(result.timeTaken), 'text-gold-600 bg-gold-50'],
        ].map(([Icon, l, v, cls]) => (
          <div key={l} className="card flex items-center gap-3 p-4">
            <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-xl', cls)}><Icon className="size-5" /></span>
            <div><p className="text-xl font-extrabold text-navy-900 tabular-nums">{v}</p><p className="text-xs text-slate-500">{l}</p></div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_2fr]">
        <section className="card p-5">
          <h2 className="font-bold text-navy-900">Subject-wise</h2>
          <div className="mt-4 space-y-4">
            {result.subjects.map((s) => (
              <div key={s.subject}>
                <div className="mb-1.5 flex justify-between text-sm"><span className="font-semibold text-navy-900">{s.subject}</span><span className="text-slate-500 tabular-nums">{s.score} / {s.max}</span></div>
                <ProgressBar value={Math.max(0, (s.score / s.max) * 100)} color={subjectStyle[s.subject]?.color} />
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-gold-50 p-4">
            <p className="flex items-center gap-2 text-sm font-bold text-gold-700"><Trophy className="size-4" /> Estimated batch rank</p>
            <p className="mt-1 text-2xl font-extrabold text-navy-900">#{result.rank} <span className="text-sm font-medium text-slate-500">of 120</span></p>
          </div>
          <div className="mt-5 flex flex-col gap-2">
            <Link to="/student/tests"><Button className="w-full" icon={ArrowLeft}>Back to tests</Button></Link>
            <Button variant="outline" icon={RotateCcw} onClick={onRetake}>Retake (practice)</Button>
          </div>
        </section>

        <section className="card p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-bold text-navy-900">Answer review</h2>
            <Tabs value={filter} onChange={setFilter} tabs={[{ value: 'all', label: 'All', count: result.review.length }, { value: 'correct', label: 'Correct', count: result.correct }, { value: 'incorrect', label: 'Wrong', count: result.incorrect }, { value: 'skipped', label: 'Skipped', count: result.skipped }]} />
          </div>
          <ol className="mt-4 space-y-3">
            {shown.map((r) => (
              <li key={r.q.id} className={cn('rounded-2xl border p-4', r.state === 'correct' ? 'border-emerald-200 bg-emerald-50/40' : r.state === 'incorrect' ? 'border-rose-200 bg-rose-50/40' : 'border-slate-200')}>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[15px] font-semibold text-navy-900"><span className="text-slate-400">Q{r.n}.</span> {r.q.text}</p>
                  <Badge tone={r.state === 'correct' ? 'green' : r.state === 'incorrect' ? 'red' : 'slate'}>{r.state === 'correct' ? '+4' : r.state === 'incorrect' ? '−1' : '0'}</Badge>
                </div>
                <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                  {r.q.options.map((o, i) => (
                    <p key={o} className={cn('rounded-lg px-3 py-1.5 text-sm', i === r.q.answer ? 'bg-emerald-100 font-semibold text-emerald-800' : i === r.chosen ? 'bg-rose-100 text-rose-800 line-through' : 'text-slate-600')}>
                      {LETTERS[i]}. {o}
                    </p>
                  ))}
                </div>
                <p className="mt-3 text-sm text-slate-600"><span className="font-semibold text-navy-900">Solution: </span>{r.q.explanation}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  )
}

// ── Attempt ──────────────────────────────────────────────────
export default function TestAttempt() {
  const { testId } = useParams()
  const { user, tests, setTests, testResults, setTestResults, toast } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const test = tests.find((t) => t.id === testId)
  const questions = useMemo(() => (test?.questionIds || []).map((id) => questionBank.find((q) => q.id === id)).filter(Boolean), [test])
  const totalSeconds = (test?.duration || 10) * 60

  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [marked, setMarked] = useState(() => new Set())
  const [visited, setVisited] = useState(() => new Set([0]))
  const [remaining, setRemaining] = useState(totalSeconds)
  const [confirm, setConfirm] = useState(false)
  const [palette, setPalette] = useState(false)
  const [result, setResult] = useState(location.state?.review ? testResults[testId] || null : null)
  const [attempt, setAttempt] = useState(0)

  const stateRef = useRef({ answers, remaining })
  stateRef.current = { answers, remaining }

  const submit = useCallback(
    (auto = false) => {
      const { answers: ans, remaining: rem } = stateRef.current
      let correct = 0
      let incorrect = 0
      const subjects = {}
      const review = questions.map((q, i) => {
        const chosen = ans[q.id]
        const state = chosen === undefined ? 'skipped' : chosen === q.answer ? 'correct' : 'incorrect'
        if (state === 'correct') correct++
        if (state === 'incorrect') incorrect++
        subjects[q.subject] ??= { subject: q.subject, score: 0, max: 0 }
        subjects[q.subject].max += 4
        subjects[q.subject].score += state === 'correct' ? 4 : state === 'incorrect' ? -1 : 0
        return { q, n: i + 1, chosen, state }
      })
      const max = questions.length * 4
      const score = correct * 4 - incorrect
      const attempted = correct + incorrect
      const pct = Math.max(0, score / max)
      const res = {
        score, max, correct, incorrect, skipped: questions.length - attempted, review,
        accuracy: attempted ? Math.round((correct / attempted) * 100) : 0,
        timeTaken: totalSeconds - rem, subjects: Object.values(subjects),
        rank: Math.max(1, Math.round(120 * (1 - pct) * 0.55) + 1), auto,
      }
      setResult(res)
      setConfirm(false)
      setTestResults((r) => ({ ...r, [testId]: res }))
      setTests((ts) => ts.map((t) => (t.id === testId ? { ...t, status: 'completed', score: Math.max(0, score), accuracy: res.accuracy, rank: res.rank, date: new Date().toISOString().slice(0, 10) } : t)))
      toast(auto ? 'Time’s up — your answers were submitted automatically.' : `You scored ${score} / ${max}.`, auto ? 'warning' : 'success', 'Test submitted')
      window.scrollTo({ top: 0 })
    },
    [questions, totalSeconds, testId, setTestResults, setTests, toast],
  )

  useEffect(() => {
    if (result || !questions.length) return
    const t = setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1))
    }, 1000)
    return () => clearInterval(t)
  }, [result, questions.length, attempt])

  // auto-submit when the timer reaches zero
  useEffect(() => {
    if (remaining === 0 && !result && questions.length) submit(true)
  }, [remaining, result, questions.length, submit])

  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'student') return <Navigate to="/admin/tests" replace />

  if (!test || (!questions.length && !result)) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-surface p-6 text-center">
        <Logo size={56} showText={false} />
        <h1 className="mt-4 text-xl font-bold text-navy-900">This test isn’t available to attempt</h1>
        <p className="mt-1 text-slate-500">It may not have opened yet, or the link is incorrect.</p>
        <Button className="mt-6" icon={ArrowLeft} onClick={() => navigate('/student/tests')}>Back to tests</Button>
      </div>
    )
  }

  if (result) {
    return (
      <div className="min-h-dvh bg-surface">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
            <Logo size={34} compact />
            <Link to="/student/tests" className="text-sm font-semibold text-royal-600 hover:text-royal-700">Exit results</Link>
          </div>
        </header>
        <Results
          test={test}
          result={result}
          onRetake={() => {
            setResult(null)
            setAnswers({})
            setMarked(new Set())
            setVisited(new Set([0]))
            setCurrent(0)
            setRemaining(totalSeconds)
            setAttempt((a) => a + 1)
          }}
        />
      </div>
    )
  }

  const q = questions[current]
  const answeredCount = Object.keys(answers).length
  const low = remaining <= 60
  const go = (i) => {
    setCurrent(i)
    setVisited((v) => new Set(v).add(i))
    setPalette(false)
  }
  const toggleMark = () => {
    setMarked((m) => {
      const n = new Set(m)
      if (n.has(q.id)) n.delete(q.id)
      else n.add(q.id)
      return n
    })
  }
  const next = () => (current < questions.length - 1 ? go(current + 1) : setConfirm(true))

  const paletteState = (qq, i) => {
    if (marked.has(qq.id)) return answers[qq.id] !== undefined ? 'bg-violet-600 text-white ring-2 ring-emerald-400' : 'bg-violet-600 text-white'
    if (answers[qq.id] !== undefined) return 'bg-emerald-500 text-white'
    if (visited.has(i)) return 'bg-rose-500 text-white'
    return 'bg-slate-100 text-slate-600'
  }

  const Palette = (
    <div>
      <div className="grid grid-cols-6 gap-2">
        {questions.map((qq, i) => (
          <button key={qq.id} onClick={() => go(i)} className={cn('flex aspect-square cursor-pointer items-center justify-center rounded-xl text-sm font-bold transition hover:scale-105', paletteState(qq, i), current === i && 'outline-2 outline-offset-2 outline-navy-900')} aria-label={`Question ${i + 1}`}>
            {i + 1}
          </button>
        ))}
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-2 text-xs text-slate-600">
        {[['bg-emerald-500', 'Answered', answeredCount], ['bg-rose-500', 'Not answered', [...visited].filter((i) => answers[questions[i].id] === undefined).length], ['bg-slate-200', 'Not visited', questions.length - visited.size], ['bg-violet-600', 'Marked', marked.size]].map(([c, l, n]) => (
          <li key={l} className="flex items-center gap-2"><span className={cn('size-3 rounded', c)} />{l} <span className="ml-auto font-bold text-navy-900">{n}</span></li>
        ))}
      </ul>
    </div>
  )

  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <header className="sticky top-0 z-30 bg-navy-900 text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <Logo size={34} tone="light" showText={false} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold sm:text-[15px]">{test.title}</p>
            <p className="text-xs text-slate-400">{questions.length} questions · {test.marking || '+4 / −1'}</p>
          </div>
          <div className={cn('flex items-center gap-2 rounded-xl px-3 py-2 font-mono text-[15px] font-bold tabular-nums', low ? 'animate-pulse bg-rose-500 text-white' : 'bg-white/10 text-gold-300')} role="timer" aria-live="off">
            <Timer className="size-4" /> {fmt(remaining)}
          </div>
          <Button variant="gold" size="sm" icon={Send} onClick={() => setConfirm(true)} className="hidden sm:inline-flex">Submit test</Button>
        </div>
        <div className="h-1 bg-white/10"><div className="h-full bg-gold-400 transition-[width] duration-1000" style={{ width: `${(remaining / totalSeconds) * 100}%` }} /></div>
      </header>

      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_320px]">
        <main className="card flex flex-col p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <p className="text-sm font-bold text-navy-900">Question {current + 1} <span className="font-medium text-slate-400">of {questions.length}</span></p>
            <div className="flex items-center gap-2">
              <span className={cn('rounded-md px-2 py-0.5 text-xs font-semibold', subjectStyle[q.subject].bg, subjectStyle[q.subject].text)}>{q.subject}</span>
              <Badge tone="green">+4</Badge>
              <Badge tone="red">−1</Badge>
            </div>
          </div>

          <p key={q.id} className="animate-fade-up mt-6 text-lg leading-relaxed font-semibold text-navy-900 sm:text-xl">{q.text}</p>

          <div className="mt-6 space-y-3" role="radiogroup" aria-label="Options">
            {q.options.map((o, i) => {
              const chosen = answers[q.id] === i
              return (
                <button
                  key={o}
                  role="radio"
                  aria-checked={chosen}
                  onClick={() => setAnswers((a) => ({ ...a, [q.id]: i }))}
                  className={cn('flex min-h-14 w-full cursor-pointer items-center gap-4 rounded-2xl border-2 px-4 py-3 text-left transition', chosen ? 'border-royal-500 bg-royal-50' : 'border-slate-200 hover:border-royal-200 hover:bg-slate-50')}
                >
                  <span className={cn('flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition', chosen ? 'bg-royal-600 text-white' : 'bg-slate-100 text-slate-600')}>{LETTERS[i]}</span>
                  <span className="text-[16px] text-navy-900">{o}</span>
                  {chosen && <CheckCircle2 className="ml-auto size-5 shrink-0 text-royal-600" />}
                </button>
              )
            })}
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between lg:mt-auto">
            <div className="flex gap-2">
              <Button variant="outline" icon={ChevronLeft} disabled={current === 0} onClick={() => go(current - 1)}>Previous</Button>
              <Button variant="ghost" icon={Eraser} disabled={answers[q.id] === undefined} onClick={() => setAnswers((a) => { const n = { ...a }; delete n[q.id]; return n })}>Clear</Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" icon={Bookmark} className={cn(marked.has(q.id) && 'border-violet-300 bg-violet-50 text-violet-700')} onClick={() => { toggleMark(); if (!marked.has(q.id)) next() }}>
                {marked.has(q.id) ? 'Unmark' : 'Mark & next'}
              </Button>
              <Button iconRight={ChevronRight} onClick={next} className="flex-1 sm:flex-none">{current === questions.length - 1 ? 'Save & finish' : 'Save & next'}</Button>
            </div>
          </div>
        </main>

        <aside className="hidden lg:block">
          <div className="card sticky top-24 p-5">
            <p className="mb-4 font-bold text-navy-900">Question palette</p>
            {Palette}
            <Button variant="gold" icon={Send} className="mt-6 w-full" onClick={() => setConfirm(true)}>Submit test</Button>
          </div>
        </aside>
      </div>

      {/* mobile bottom bar */}
      <div className="sticky bottom-0 z-20 flex gap-2 border-t border-slate-200 bg-white p-3 lg:hidden">
        <Button variant="outline" icon={Grid3x3} className="flex-1" onClick={() => setPalette(true)}>Questions ({answeredCount}/{questions.length})</Button>
        <Button variant="gold" icon={Send} className="flex-1" onClick={() => setConfirm(true)}>Submit</Button>
      </div>

      {palette && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="animate-fade-in absolute inset-0 bg-navy-950/50" onClick={() => setPalette(false)} />
          <div className="animate-scale-in absolute inset-x-0 bottom-0 rounded-t-3xl bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-bold text-navy-900">Question palette</p>
              <button onClick={() => setPalette(false)} className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-slate-100" aria-label="Close palette"><X className="size-5" /></button>
            </div>
            {Palette}
          </div>
        </div>
      )}

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        title="Submit your test?"
        subtitle={`${fmt(remaining)} remaining`}
        icon={Send}
        size="sm"
        footer={<><Button variant="outline" onClick={() => setConfirm(false)}>Keep working</Button><Button variant="gold" icon={Send} onClick={() => submit(false)}>Submit now</Button></>}
      >
        <div className="grid grid-cols-3 gap-2 text-center">
          {[['Answered', answeredCount, 'text-emerald-600'], ['Unanswered', questions.length - answeredCount, 'text-rose-600'], ['Marked', marked.size, 'text-violet-600']].map(([l, v, c]) => (
            <div key={l} className="rounded-xl bg-surface p-3"><p className={cn('text-2xl font-extrabold', c)}>{v}</p><p className="text-xs text-slate-500">{l}</p></div>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-500">You won’t be able to change answers after submitting.</p>
      </Modal>
    </div>
  )
}
