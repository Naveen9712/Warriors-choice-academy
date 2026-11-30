import { useMemo, useState } from 'react'
import { BellOff, BookOpen, CheckCheck, ChevronDown, ClipboardCheck, Mail, MailOpen, Megaphone, PartyPopper, Pin, PinOff, Plus, Send, ShieldAlert, Trash2 } from 'lucide-react'
import Modal, { ConfirmDialog } from '../components/Modal'
import { Badge, Button, EmptyState, Field, PageHeader, SearchInput, Select, Tabs } from '../components/ui'
import { useApp } from '../context/AppContext'
import { formatDate } from '../data/mockData'
import { cn, uid, useIsAdmin } from '../lib/utils'

const cat = {
  Academy: { icon: Megaphone, tone: 'blue', cls: 'bg-royal-50 text-royal-600', label: 'Academy' },
  Course: { icon: BookOpen, tone: 'gold', cls: 'bg-gold-50 text-gold-600', label: 'New course' },
  Exam: { icon: ClipboardCheck, tone: 'purple', cls: 'bg-violet-50 text-violet-600', label: 'Examination' },
  Holiday: { icon: PartyPopper, tone: 'green', cls: 'bg-emerald-50 text-emerald-600', label: 'Holiday' },
  Important: { icon: ShieldAlert, tone: 'red', cls: 'bg-rose-50 text-rose-600', label: 'Important' },
}

export default function Announcements() {
  const { announcements, setAnnouncements, toast } = useApp()
  const isAdmin = useIsAdmin()
  const [filter, setFilter] = useState('All')
  const [onlyUnread, setOnlyUnread] = useState(false)
  const [q, setQ] = useState('')
  const [expanded, setExpanded] = useState(null)
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ title: '', category: 'Academy', body: '', audience: 'All students', pinned: false })
  const [errors, setErrors] = useState({})
  const [toDelete, setToDelete] = useState(null)

  const unread = announcements.filter((a) => !a.read).length
  const list = useMemo(
    () =>
      announcements
        .filter((a) => (filter === 'All' || a.category === filter) && (!onlyUnread || !a.read) && (a.title + a.body).toLowerCase().includes(q.toLowerCase()))
        .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.date.localeCompare(a.date)),
    [announcements, filter, onlyUnread, q],
  )

  const update = (id, patch) => setAnnouncements((as) => as.map((a) => (a.id === id ? { ...a, ...patch } : a)))
  const toggle = (a) => {
    setExpanded((e) => (e === a.id ? null : a.id))
    if (!a.read) update(a.id, { read: true })
  }

  const publish = (e) => {
    e?.preventDefault()
    const err = {}
    if (form.title.trim().length < 6) err.title = 'Write a clear headline (6+ characters).'
    if (form.body.trim().length < 15) err.body = 'Add a few details (15+ characters).'
    setErrors(err)
    if (Object.keys(err).length) return
    setAnnouncements((as) => [{ ...form, id: uid('N'), date: new Date().toISOString().slice(0, 10), author: 'Admin Office', read: false }, ...as])
    toast(`Sent to ${form.audience.toLowerCase()}.`, 'success', 'Announcement published')
    setOpen(false)
    setForm({ title: '', category: 'Academy', body: '', audience: 'All students', pinned: false })
  }

  return (
    <>
      <PageHeader
        title="Announcements"
        subtitle={isAdmin ? 'Publish notices to students, parents and faculty.' : `${unread ? `${unread} unread notice${unread > 1 ? 's' : ''}` : 'You’re all caught up'} from the academy.`}
        actions={
          isAdmin ? (
            <Button icon={Plus} onClick={() => { setErrors({}); setOpen(true) }}>Publish announcement</Button>
          ) : (
            <Button variant="outline" icon={CheckCheck} disabled={!unread} onClick={() => { setAnnouncements((as) => as.map((a) => ({ ...a, read: true }))); toast('All announcements marked as read.', 'success') }}>Mark all as read</Button>
          )
        }
      />

      <div className="mb-5 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <Tabs
          value={filter}
          onChange={setFilter}
          tabs={[{ value: 'All', label: 'All', count: announcements.length }, ...Object.keys(cat).map((c) => ({ value: c, label: cat[c].label, count: announcements.filter((a) => a.category === c).length }))]}
        />
        <div className="flex items-center gap-3">
          {!isAdmin && (
            <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm font-medium text-slate-600 select-none">
              <input type="checkbox" checked={onlyUnread} onChange={(e) => setOnlyUnread(e.target.checked)} className="size-4 accent-royal-600" /> Unread only
            </label>
          )}
          <SearchInput value={q} onChange={setQ} placeholder="Search notices…" className="flex-1 xl:w-64" />
        </div>
      </div>

      {list.length ? (
        <ul className="space-y-3">
          {list.map((a) => {
            const c = cat[a.category]
            const isOpen = expanded === a.id
            return (
              <li key={a.id} className={cn('card overflow-hidden transition', !a.read && !isAdmin && 'border-l-4 border-l-royal-500')}>
                <button onClick={() => toggle(a)} className="flex w-full cursor-pointer items-start gap-4 p-4 text-left sm:p-5" aria-expanded={isOpen}>
                  <span className={cn('flex size-11 shrink-0 items-center justify-center rounded-xl', c.cls)}><c.icon className="size-5" /></span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      {a.pinned && <Pin className="size-3.5 text-gold-600" />}
                      <span className={cn('text-[15px] sm:text-base', a.read || isAdmin ? 'font-semibold text-navy-800' : 'font-bold text-navy-900')}>{a.title}</span>
                      {!a.read && !isAdmin && <Badge tone="blue">New</Badge>}
                    </span>
                    <span className={cn('mt-1 block text-sm text-slate-500', !isOpen && 'line-clamp-1')}>{a.body}</span>
                    <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                      <Badge tone={c.tone}>{c.label}</Badge>
                      <span>{formatDate(a.date, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      <span>· {a.author}</span>
                      {a.audience && <span>· {a.audience}</span>}
                    </span>
                  </span>
                  <ChevronDown className={cn('mt-1 size-5 shrink-0 text-slate-400 transition-transform', isOpen && 'rotate-180')} />
                </button>
                {isOpen && (
                  <div className="flex flex-wrap gap-2 border-t border-slate-100 bg-slate-50/60 px-4 py-3 sm:px-5">
                    {isAdmin ? (
                      <>
                        <Button size="sm" variant="outline" icon={a.pinned ? PinOff : Pin} onClick={() => { update(a.id, { pinned: !a.pinned }); toast(a.pinned ? 'Unpinned.' : 'Pinned to the top.', 'info') }}>{a.pinned ? 'Unpin' : 'Pin'}</Button>
                        <Button size="sm" variant="outline" icon={Send} onClick={() => toast('Re-sent as push notification and SMS.', 'success')}>Resend</Button>
                        <Button size="sm" variant="danger-soft" icon={Trash2} onClick={() => setToDelete(a)}>Delete</Button>
                      </>
                    ) : (
                      <Button size="sm" variant="ghost" icon={a.read ? Mail : MailOpen} onClick={() => update(a.id, { read: !a.read })}>Mark as {a.read ? 'unread' : 'read'}</Button>
                    )}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      ) : (
        <EmptyState icon={BellOff} title="No announcements here" message={onlyUnread ? 'You’ve read everything. Untick “Unread only” to see older notices.' : 'Try a different category or search.'} />
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Publish announcement" icon={Megaphone} size="lg" footer={<><Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button><Button icon={Send} onClick={publish}>Publish</Button></>}>
        <form onSubmit={publish} className="grid gap-4 sm:grid-cols-2" noValidate>
          <Field label="Headline" required error={errors.title} className="sm:col-span-2"><input className={cn('input', errors.title && 'input-error')} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Scholarship test on 20 December" /></Field>
          <Field label="Category"><Select value={form.category} onChange={(v) => setForm({ ...form, category: v })} options={Object.keys(cat).map((k) => ({ value: k, label: cat[k].label }))} /></Field>
          <Field label="Audience"><Select value={form.audience} onChange={(v) => setForm({ ...form, audience: v })} options={['All students', 'JEE batches', 'NEET batches', 'Foundation batches', 'Parents', 'Faculty']} /></Field>
          <Field label="Details" required error={errors.body} className="sm:col-span-2"><textarea rows={5} className={cn('input resize-none', errors.body && 'input-error')} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="What, when, where — and what students need to do." /></Field>
          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-navy-900 sm:col-span-2">
            <input type="checkbox" checked={form.pinned} onChange={(e) => setForm({ ...form, pinned: e.target.checked })} className="size-4 accent-royal-600" /> Pin to the top of the feed
          </label>
        </form>
      </Modal>

      <ConfirmDialog open={!!toDelete} onClose={() => setToDelete(null)} onConfirm={() => { setAnnouncements((as) => as.filter((a) => a.id !== toDelete.id)); toast('Announcement deleted.', 'info'); setToDelete(null) }} title="Delete announcement?" message={`“${toDelete?.title}” will be removed for everyone.`} />
    </>
  )
}
