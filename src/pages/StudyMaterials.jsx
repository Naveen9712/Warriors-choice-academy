import { useMemo, useRef, useState } from 'react'
import { Atom, Calculator, Check, Dna, Download, FileQuestion, FileText, FlaskConical, FolderOpen, Layers, Loader2, Pause, Play, PlayCircle, Trash2, Upload, UploadCloud, Video, X } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import Modal, { ConfirmDialog } from '../components/Modal'
import { Badge, Button, EmptyState, Field, PageHeader, ProgressBar, SearchInput, Select, SkeletonGrid, Tabs } from '../components/ui'
import { useApp } from '../context/AppContext'
import { formatDate, SUBJECTS, subjectStyle } from '../data/mockData'
import { cn, uid, useFakeLoading, useIsAdmin } from '../lib/utils'

const subjectIcon = { Physics: Atom, Chemistry: FlaskConical, Mathematics: Calculator, Biology: Dna }
const typeMeta = {
  'PDF Notes': { icon: FileText, tone: 'blue', cls: 'bg-royal-50 text-royal-600' },
  'Question Paper': { icon: FileQuestion, tone: 'purple', cls: 'bg-violet-50 text-violet-600' },
  'Video Lesson': { icon: Video, tone: 'red', cls: 'bg-rose-50 text-rose-600' },
}

function VideoPlayer({ item, onClose }) {
  const [playing, setPlaying] = useState(true)
  return (
    <Modal open={!!item} onClose={onClose} title={item?.title} subtitle={item && `${item.subject} · ${item.uploadedBy} · ${item.size}`} icon={PlayCircle} size="xl">
      {item && (
        <div>
          <div className="relative aspect-video overflow-hidden rounded-2xl bg-navy-950">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(47,102,240,0.45),transparent_60%),radial-gradient(ellipse_at_80%_80%,rgba(212,165,55,0.25),transparent_55%)]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
              <p className="font-display text-xs tracking-[0.3em] text-gold-300">WARRIOR’S CHOICE ACADEMY</p>
              <p className="mt-3 max-w-lg text-xl font-bold sm:text-2xl">{item.title}</p>
              <button onClick={() => setPlaying((p) => !p)} className="mt-6 flex size-16 cursor-pointer items-center justify-center rounded-full bg-white/15 backdrop-blur transition hover:scale-105 hover:bg-white/25" aria-label={playing ? 'Pause' : 'Play'}>
                {playing ? <Pause className="size-7" /> : <Play className="ml-1 size-7" />}
              </button>
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <div className="h-1 overflow-hidden rounded-full bg-white/25">
                <div className={cn('h-full w-1/3 rounded-full bg-gold-400', playing && 'animate-pulse')} />
              </div>
              <div className="mt-2 flex justify-between text-xs text-white/80">
                <span>{playing ? 'Playing preview' : 'Paused'}</span>
                <span>{item.size}</span>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-500">File: <span className="font-mono text-navy-800">{item.file}</span> — streaming is simulated in this prototype.</p>
        </div>
      )}
    </Modal>
  )
}

export default function StudyMaterials() {
  const { materials, setMaterials, toast } = useApp()
  const isAdmin = useIsAdmin()
  const loading = useFakeLoading(500)
  const location = useLocation()
  const [q, setQ] = useState('')
  const [subject, setSubject] = useState(location.state?.subject && SUBJECTS.includes(location.state.subject) ? location.state.subject : 'All')
  const [type, setType] = useState('All')
  const [downloading, setDownloading] = useState({})
  const [video, setVideo] = useState(null)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [toDelete, setToDelete] = useState(null)

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    return materials.filter(
      (m) =>
        (subject === 'All' || m.subject === subject) &&
        (type === 'All' || m.type === type) &&
        (!term || [m.title, m.file, m.chapter, m.uploadedBy].some((x) => x.toLowerCase().includes(term))),
    )
  }, [materials, subject, type, q])

  const recent = [...materials].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4)

  const download = (m) => {
    if (m.type === 'Video Lesson') return setVideo(m)
    setDownloading((d) => ({ ...d, [m.id]: 'loading' }))
    setTimeout(() => {
      setDownloading((d) => ({ ...d, [m.id]: 'done' }))
      setMaterials((ms) => ms.map((x) => (x.id === m.id ? { ...x, downloads: x.downloads + 1 } : x)))
      toast(`${m.file} (${m.size}) downloaded.`, 'success', 'Download complete')
      setTimeout(() => setDownloading((d) => ({ ...d, [m.id]: undefined })), 2000)
    }, 1200)
  }

  return (
    <>
      <PageHeader
        title="Study Materials"
        subtitle={isAdmin ? 'Upload and organise notes, question papers and video lessons for every batch.' : 'Notes, previous-year papers and recorded lessons — organised by subject.'}
        actions={isAdmin && <Button icon={Upload} onClick={() => setUploadOpen(true)}>Upload material</Button>}
      />

      {/* subject categories */}
      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {SUBJECTS.map((s) => {
          const Icon = subjectIcon[s]
          const st = subjectStyle[s]
          const active = subject === s
          return (
            <button
              key={s}
              onClick={() => setSubject(active ? 'All' : s)}
              className={cn('card flex cursor-pointer items-center gap-3 p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lift', active && 'ring-2 ring-offset-2', active && st.ring)}
              style={active ? { '--tw-ring-color': st.color } : undefined}
              aria-pressed={active}
            >
              <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-xl', st.bg, st.text)}><Icon className="size-5" /></span>
              <span className="min-w-0">
                <span className="block font-bold text-navy-900">{s}</span>
                <span className="text-xs text-slate-500">{materials.filter((m) => m.subject === s).length} resources</span>
              </span>
              {active && <Check className="ml-auto size-4 shrink-0" style={{ color: st.color }} />}
            </button>
          )
        })}
      </div>

      {/* recently uploaded */}
      {!loading && (
        <section className="mb-8">
          <h2 className="mb-3 text-sm font-bold text-navy-900">Recently uploaded</h2>
          <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:px-0 xl:grid-cols-4">
            {recent.map((m) => {
              const meta = typeMeta[m.type]
              return (
                <button key={m.id} onClick={() => download(m)} className="card flex w-64 shrink-0 cursor-pointer snap-start items-center gap-3 p-3 text-left transition hover:shadow-lift sm:w-auto">
                  <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-xl', meta.cls)}><meta.icon className="size-5" /></span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold text-navy-900">{m.title}</span>
                    <span className="text-xs text-slate-500">{formatDate(m.date, { day: 'numeric', month: 'short' })} · {m.subject}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      )}

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs
          tabs={[
            { value: 'All', label: 'All', count: materials.length },
            { value: 'PDF Notes', label: 'PDF notes', count: materials.filter((m) => m.type === 'PDF Notes').length },
            { value: 'Question Paper', label: 'Question papers', count: materials.filter((m) => m.type === 'Question Paper').length },
            { value: 'Video Lesson', label: 'Video lessons', count: materials.filter((m) => m.type === 'Video Lesson').length },
          ]}
          value={type}
          onChange={setType}
        />
        <div className="flex gap-2">
          <Select value={subject} onChange={setSubject} options={['All', ...SUBJECTS].map((s) => ({ value: s, label: s === 'All' ? 'All subjects' : s }))} className="w-40" aria-label="Filter by subject" />
          <SearchInput value={q} onChange={setQ} placeholder="Search files, chapters…" className="flex-1 lg:w-72" />
        </div>
      </div>

      {loading ? (
        <SkeletonGrid count={6} className="h-44" />
      ) : filtered.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((m) => {
            const meta = typeMeta[m.type]
            const st = subjectStyle[m.subject]
            const state = downloading[m.id]
            return (
              <article key={m.id} className="card group flex flex-col p-5 transition hover:shadow-lift">
                <div className="flex items-start gap-3">
                  <span className={cn('flex size-12 shrink-0 items-center justify-center rounded-2xl', meta.cls)}><meta.icon className="size-6" /></span>
                  <div className="min-w-0 flex-1">
                    <h3 className="line-clamp-2 text-[15px] leading-snug font-bold text-navy-900">{m.title}</h3>
                    <p className="mt-1 truncate font-mono text-xs text-slate-500" title={m.file}>{m.file}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  <span className={cn('rounded-md px-2 py-0.5 text-xs font-semibold', st.bg, st.text)}>{m.subject}</span>
                  <Badge tone={meta.tone}>{m.type}</Badge>
                  <Badge>{m.chapter}</Badge>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span>{m.uploadedBy}</span>
                  <span>{formatDate(m.date, { day: 'numeric', month: 'short' })} · {m.size}</span>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <Button
                    size="sm"
                    variant={state === 'done' ? 'outline' : m.type === 'Video Lesson' ? 'navy' : 'primary'}
                    className="flex-1"
                    disabled={state === 'loading'}
                    onClick={() => download(m)}
                    icon={state === 'loading' ? Loader2 : state === 'done' ? Check : m.type === 'Video Lesson' ? PlayCircle : Download}
                  >
                    {state === 'loading' ? 'Downloading…' : state === 'done' ? 'Downloaded' : m.type === 'Video Lesson' ? 'Watch lesson' : 'Download'}
                  </Button>
                  <span className="flex items-center gap-1 px-2 text-xs text-slate-400" title="Downloads"><Download className="size-3.5" />{m.downloads}</span>
                  {isAdmin && <Button size="sm" variant="danger-soft" icon={Trash2} onClick={() => setToDelete(m)} aria-label="Delete material" />}
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <EmptyState
          icon={FolderOpen}
          title="No materials match your filters"
          message="Try another subject, file type or search term."
          action={<Button variant="outline" onClick={() => { setQ(''); setSubject('All'); setType('All') }}>Clear filters</Button>}
        />
      )}

      <VideoPlayer item={video} onClose={() => setVideo(null)} />
      <UploadMaterial open={uploadOpen} onClose={() => setUploadOpen(false)} onAdd={(m) => setMaterials((ms) => [m, ...ms])} />
      <ConfirmDialog
        open={!!toDelete}
        onClose={() => setToDelete(null)}
        onConfirm={() => {
          setMaterials((ms) => ms.filter((m) => m.id !== toDelete.id))
          toast(`${toDelete.file} deleted.`, 'info')
          setToDelete(null)
        }}
        title="Delete this file?"
        message={`“${toDelete?.title}” will no longer be visible to students.`}
      />
    </>
  )
}

// ── Admin upload (simulated) ─────────────────────────────────
function UploadMaterial({ open, onClose, onAdd }) {
  const { toast } = useApp()
  const inputRef = useRef(null)
  const [form, setForm] = useState({ title: '', subject: 'Physics', type: 'PDF Notes', chapter: '' })
  const [file, setFile] = useState(null)
  const [drag, setDrag] = useState(false)
  const [progress, setProgress] = useState(null)
  const [errors, setErrors] = useState({})
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v?.target ? v.target.value : v }))

  const reset = () => {
    setForm({ title: '', subject: 'Physics', type: 'PDF Notes', chapter: '' })
    setFile(null)
    setProgress(null)
    setErrors({})
  }
  const close = () => {
    if (progress !== null && progress < 100) return
    reset()
    onClose()
  }
  const pick = (f) => {
    if (!f) return
    if (f.size > 200 * 1024 * 1024) return toast('Files must be under 200 MB.', 'error')
    setFile(f)
    setForm((x) => ({ ...x, title: x.title || f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' '), type: f.type.startsWith('video') ? 'Video Lesson' : x.type }))
  }
  const submit = () => {
    const err = {}
    if (!file) err.file = 'Choose a file to upload.'
    if (form.title.trim().length < 4) err.title = 'Enter a descriptive title.'
    setErrors(err)
    if (Object.keys(err).length) return
    let p = 0
    setProgress(0)
    const t = setInterval(() => {
      p = Math.min(100, p + 8 + Math.random() * 14)
      setProgress(Math.round(p))
      if (p >= 100) {
        clearInterval(t)
        const sizeMb = (file.size / 1024 / 1024).toFixed(1)
        onAdd({ id: uid('M'), title: form.title.trim(), subject: form.subject, type: form.type, file: file.name, size: form.type === 'Video Lesson' ? '— min' : `${sizeMb} MB`, chapter: form.chapter || 'General', uploadedBy: 'Admin Office', date: new Date().toISOString().slice(0, 10), downloads: 0 })
        toast(`${file.name} is now available to students.`, 'success', 'Upload complete')
        setTimeout(() => {
          reset()
          onClose()
        }, 400)
      }
    }, 180)
  }

  const uploading = progress !== null
  return (
    <Modal open={open} onClose={close} title="Upload study material" subtitle="PDF, DOCX, PPTX or MP4 · up to 200 MB" icon={UploadCloud} size="lg"
      footer={<><Button variant="outline" onClick={close} disabled={uploading}>Cancel</Button><Button icon={Upload} loading={uploading} onClick={submit}>{uploading ? `Uploading ${progress}%` : 'Upload & publish'}</Button></>}>
      <div className="space-y-4">
        <div
          onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files?.[0]) }}
          onClick={() => !uploading && inputRef.current?.click()}
          className={cn('flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition', drag ? 'border-royal-500 bg-royal-50' : errors.file ? 'border-rose-300 bg-rose-50/40' : 'border-slate-200 hover:border-royal-300 hover:bg-slate-50')}
        >
          <input ref={inputRef} type="file" className="hidden" accept=".pdf,.doc,.docx,.ppt,.pptx,.mp4,.mov" onChange={(e) => pick(e.target.files?.[0])} />
          {file ? (
            <div className="flex w-full max-w-sm items-center gap-3 rounded-xl bg-white p-3 text-left shadow-card">
              <FileText className="size-8 shrink-0 text-royal-600" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-navy-900">{file.name}</p>
                <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              {!uploading && <button onClick={(e) => { e.stopPropagation(); setFile(null) }} className="cursor-pointer rounded-lg p-1.5 text-slate-400 hover:bg-slate-100" aria-label="Remove file"><X className="size-4" /></button>}
            </div>
          ) : (
            <>
              <UploadCloud className="size-10 text-royal-500" />
              <p className="mt-3 font-semibold text-navy-900">Drag & drop a file, or <span className="text-royal-600">browse</span></p>
              <p className="mt-1 text-xs text-slate-500">The file stays in your browser — uploads are simulated.</p>
            </>
          )}
        </div>
        {errors.file && <p className="-mt-2 text-xs font-medium text-rose-600">{errors.file}</p>}
        {uploading && <ProgressBar value={progress} />}
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Title" required error={errors.title} className="sm:col-span-2"><input className={cn('input', errors.title && 'input-error')} value={form.title} onChange={set('title')} placeholder="e.g. Thermodynamics — Revision Notes" /></Field>
          <Field label="Subject"><Select value={form.subject} onChange={set('subject')} options={SUBJECTS} /></Field>
          <Field label="Type"><Select value={form.type} onChange={set('type')} options={Object.keys(typeMeta)} /></Field>
          <Field label="Chapter / tag" className="sm:col-span-2"><input className="input" value={form.chapter} onChange={set('chapter')} placeholder="e.g. Thermodynamics" /></Field>
        </div>
        <p className="flex items-center gap-2 text-xs text-slate-500"><Layers className="size-3.5" /> Visible to all batches studying {form.subject}.</p>
      </div>
    </Modal>
  )
}
