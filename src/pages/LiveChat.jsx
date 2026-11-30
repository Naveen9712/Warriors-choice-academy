import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, Check, CheckCheck, Info, MessageSquare, Paperclip, Send, Smile, Users } from 'lucide-react'
import Modal from '../components/Modal'
import { Avatar, Badge, EmptyState, SearchInput, Tabs } from '../components/ui'
import { useApp } from '../context/AppContext'
import { adminChatContacts, autoReplies, chatContacts } from '../data/mockData'
import { cn, formatClock, useIsAdmin } from '../lib/utils'

const dayLabel = (iso) => {
  const d = new Date(iso)
  const t = new Date()
  const y = new Date()
  y.setDate(t.getDate() - 1)
  if (d.toDateString() === t.toDateString()) return 'Today'
  if (d.toDateString() === y.toDateString()) return 'Yesterday'
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })
}

const QUICK = ['Thank you!', 'Can we discuss in the doubt session?', 'I’ve uploaded my work.', 'Noted 👍']

export default function LiveChat() {
  const { messages, setMessages } = useApp()
  const isAdmin = useIsAdmin()
  const contacts = isAdmin ? adminChatContacts : chatContacts
  const key = (id) => (isAdmin ? `admin:${id}` : id)

  const [tab, setTab] = useState('Teacher')
  const [q, setQ] = useState('')
  const [activeId, setActiveId] = useState(null)
  const [desktopDefault] = useState(contacts[0].id)
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(null)
  const [info, setInfo] = useState(false)
  const [unread, setUnread] = useState(() => (isAdmin ? { 'T-07': 1, 'WCA-26-0184': 1 } : { 'T-02': 1, 'S-01': 1, 'S-04': 2 }))
  const endRef = useRef(null)
  const inputRef = useRef(null)
  const timers = useRef([])

  const current = contacts.find((c) => c.id === (activeId || desktopDefault))
  const thread = messages[key(current.id)] || []

  const list = useMemo(() => {
    const term = q.toLowerCase()
    return contacts
      .filter((c) => c.role === tab && c.name.toLowerCase().includes(term))
      .map((c) => {
        const m = messages[key(c.id)] || []
        return { ...c, last: m[m.length - 1] }
      })
      .sort((a, b) => (b.last?.time || '').localeCompare(a.last?.time || ''))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contacts, tab, q, messages])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [thread.length, current.id, typing])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const open = (id) => {
    setActiveId(id)
    setUnread((u) => ({ ...u, [id]: 0 }))
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  const send = (body = text) => {
    const msg = body.trim()
    if (!msg) return
    const k = key(current.id)
    const now = new Date().toISOString()
    setMessages((m) => ({ ...m, [k]: [...(m[k] || []), { id: Date.now(), from: 'me', text: msg, time: now, status: 'sent' }] }))
    setText('')
    if (!current.online) return
    const target = current
    timers.current.push(
      setTimeout(() => setTyping(target.id), 900),
      setTimeout(() => {
        setTyping(null)
        const reply = autoReplies[Math.floor(Math.random() * autoReplies.length)]
        setMessages((m) => ({
          ...m,
          [k]: [...(m[k] || []).map((x) => (x.from === 'me' ? { ...x, status: 'read' } : x)), { id: Date.now() + 1, from: 'them', text: target.group ? `Karthik: ${reply}` : reply, time: new Date().toISOString() }],
        }))
      }, 2600),
    )
  }

  // group thread by day
  const grouped = thread.reduce((acc, m) => {
    const label = dayLabel(m.time)
    const last = acc[acc.length - 1]
    if (last && last.label === label) last.items.push(m)
    else acc.push({ label, items: [m] })
    return acc
  }, [])

  return (
    <div className="card flex h-[calc(100dvh-150px)] min-h-[520px] overflow-hidden lg:h-[calc(100dvh-136px)]">
      {/* contacts */}
      <aside className={cn('flex w-full flex-col border-r border-slate-100 md:w-[320px] md:shrink-0', activeId ? 'hidden md:flex' : 'flex')}>
        <div className="space-y-3 border-b border-slate-100 p-4">
          <h1 className="text-lg font-bold text-navy-900">Live Chat</h1>
          <Tabs value={tab} onChange={setTab} tabs={[{ value: 'Teacher', label: 'Teachers', count: contacts.filter((c) => c.role === 'Teacher').length }, { value: 'Student', label: 'Students', count: contacts.filter((c) => c.role === 'Student').length }]} />
          <SearchInput value={q} onChange={setQ} placeholder="Search people…" />
        </div>
        <ul className="scrollbar-thin flex-1 overflow-y-auto p-2">
          {list.length ? (
            list.map((c) => {
              const active = c.id === current.id
              return (
                <li key={c.id}>
                  <button onClick={() => open(c.id)} className={cn('flex w-full cursor-pointer items-center gap-3 rounded-2xl p-3 text-left transition', active ? 'bg-royal-50' : 'hover:bg-slate-50')}>
                    {c.group ? (
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-gold-400"><Users className="size-5" /></span>
                    ) : (
                      <Avatar name={c.name} size={44} online={c.online} />
                    )}
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-bold text-navy-900">{c.name}</span>
                        {c.last && <span className="shrink-0 text-[11px] text-slate-400">{formatClock(c.last.time)}</span>}
                      </span>
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs text-slate-500">{typing === c.id ? <span className="text-emerald-600">typing…</span> : c.last ? `${c.last.from === 'me' ? 'You: ' : ''}${c.last.text}` : c.subtitle}</span>
                        {unread[c.id] > 0 && !active && <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-royal-600 text-[10px] font-bold text-white">{unread[c.id]}</span>}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })
          ) : (
            <p className="p-6 text-center text-sm text-slate-500">No one matches “{q}”.</p>
          )}
        </ul>
      </aside>

      {/* conversation */}
      <section className={cn('min-w-0 flex-1 flex-col bg-surface/60', activeId ? 'flex' : 'hidden md:flex')}>
        <header className="flex items-center gap-3 border-b border-slate-100 bg-white px-4 py-3">
          <button onClick={() => setActiveId(null)} className="-ml-1 cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden" aria-label="Back to contacts"><ArrowLeft className="size-5" /></button>
          {current.group ? (
            <span className="flex size-10 items-center justify-center rounded-full bg-navy-900 text-gold-400"><Users className="size-5" /></span>
          ) : (
            <Avatar name={current.name} size={40} online={current.online} />
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate font-bold text-navy-900">{current.name}</p>
            <p className={cn('text-xs', typing === current.id ? 'text-emerald-600' : current.online ? 'text-emerald-600' : 'text-slate-400')}>
              {typing === current.id ? 'typing…' : current.online ? (current.group ? `${current.subtitle} · 12 online` : 'Online') : current.lastSeen || 'Offline'}
            </p>
          </div>
          <Badge tone={current.role === 'Teacher' ? 'blue' : 'gold'} className="hidden sm:inline-flex">{current.subtitle}</Badge>
          <button onClick={() => setInfo(true)} className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Contact info"><Info className="size-5" /></button>
        </header>

        <div className="scrollbar-thin flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6">
          {grouped.length ? (
            grouped.map((g) => (
              <div key={g.label} className="space-y-2">
                <p className="mx-auto w-fit rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-slate-500 shadow-sm">{g.label}</p>
                {g.items.map((m) => (
                  <div key={m.id} className={cn('flex animate-fade-up', m.from === 'me' ? 'justify-end' : 'justify-start')}>
                    <div className={cn('max-w-[82%] rounded-2xl px-4 py-2.5 shadow-sm sm:max-w-[70%]', m.from === 'me' ? 'rounded-br-md bg-royal-600 text-white' : 'rounded-bl-md bg-white text-navy-900')}>
                      <p className="text-[15px] leading-relaxed break-words whitespace-pre-wrap">{m.text}</p>
                      <p className={cn('mt-1 flex items-center justify-end gap-1 text-[11px]', m.from === 'me' ? 'text-royal-100' : 'text-slate-400')}>
                        {formatClock(m.time)}
                        {m.from === 'me' && (m.status === 'sent' ? <Check className="size-3.5" /> : <CheckCheck className="size-3.5 text-gold-300" />)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ))
          ) : (
            <EmptyState icon={MessageSquare} title={`Say hello to ${current.name.split(' ')[0]}`} message="Messages you send appear here instantly." className="border-none bg-transparent" />
          )}
          {typing === current.id && (
            <div className="flex">
              <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm">
                {[0, 1, 2].map((i) => <span key={i} className="size-2 animate-bounce rounded-full bg-slate-300" style={{ animationDelay: `${i * 120}ms` }} />)}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="border-t border-slate-100 bg-white p-3">
          <div className="no-scrollbar mb-2 flex gap-2 overflow-x-auto">
            {QUICK.map((qq) => (
              <button key={qq} onClick={() => send(qq)} className="shrink-0 cursor-pointer rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:border-royal-200 hover:bg-royal-50 hover:text-royal-700">{qq}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send() }} className="flex items-end gap-2">
            <button type="button" onClick={() => setText((t) => t + '🙂')} className="hidden size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-navy-900 sm:flex" aria-label="Add emoji"><Smile className="size-5" /></button>
            <button type="button" onClick={() => send('📎 Shared: practice_sheet_photo.jpg')} className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-navy-900" aria-label="Attach file"><Paperclip className="size-5" /></button>
            <textarea
              ref={inputRef}
              rows={1}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  send()
                }
              }}
              placeholder={`Message ${current.name.split(' ')[0]}…`}
              className="input max-h-32 min-h-11 flex-1 resize-none py-2.5"
              aria-label="Type a message"
            />
            <button type="submit" disabled={!text.trim()} className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-royal-600 text-white transition hover:bg-royal-700 disabled:cursor-not-allowed disabled:opacity-40" aria-label="Send message">
              <Send className="size-5" />
            </button>
          </form>
          {!current.online && <p className="mt-2 text-xs text-slate-400">{current.name.split(' ')[0]} is offline — they’ll see your message when they’re back.</p>}
        </div>
      </section>

      <Modal open={info} onClose={() => setInfo(false)} title={current.name} subtitle={`${current.role} · ${current.subtitle}`} size="sm">
        <div className="flex flex-col items-center py-2 text-center">
          <Avatar name={current.name} size={80} online={current.online} />
          <p className="mt-3 text-sm text-slate-600">{current.online ? 'Available now' : current.lastSeen || 'Offline'}</p>
          <p className="mt-1 text-sm text-slate-500">{thread.length} messages in this conversation</p>
        </div>
      </Modal>
    </div>
  )
}
