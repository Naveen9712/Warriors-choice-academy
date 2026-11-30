import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import * as data from '../data/mockData'

const AppContext = createContext(null)

const SESSION_KEY = 'wca_session'

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeSession(user, remember) {
  try {
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
    if (user) (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, JSON.stringify(user))
  } catch {
    /* storage unavailable — session lives in memory only */
  }
}

export function AppProvider({ children }) {
  // ── Auth ──
  const [user, setUser] = useState(readSession)

  // ── Collections (all mock, all in memory) ──
  const [profile, setProfile] = useState(data.currentStudent)
  const [students, setStudents] = useState(data.students)
  const [teachers, setTeachers] = useState(data.teachers)
  const [courses, setCourses] = useState(data.courses)
  const [timetable, setTimetable] = useState(data.timetable)
  const [materials, setMaterials] = useState(data.materials)
  const [tests, setTests] = useState(data.tests)
  const [assignments, setAssignments] = useState(data.assignments)
  const [announcements, setAnnouncements] = useState(data.announcements)
  const [messages, setMessages] = useState(() => ({ ...data.chatMessages, ...data.adminChatMessages }))
  const [instalments, setInstalments] = useState(data.feeInstalments)
  const [payments, setPayments] = useState(data.feePayments)
  const [feeLedger, setFeeLedger] = useState(data.feeLedger)
  const [recentPayments, setRecentPayments] = useState(data.recentPayments)
  const [testResults, setTestResults] = useState({})

  // ── Toasts ──
  const [toasts, setToasts] = useState([])
  const toastId = useRef(0)
  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), [])
  const toast = useCallback(
    (message, type = 'success', title) => {
      const id = ++toastId.current
      setToasts((t) => [...t.slice(-3), { id, message, type, title }])
      setTimeout(() => dismissToast(id), 3800)
    },
    [dismissToast],
  )

  const login = useCallback((role, { remember = false, identifier } = {}) => {
    const next =
      role === 'admin'
        ? { role: 'admin', name: 'Lakshmi Prasad', title: 'Academy Director', email: identifier || 'admin@warriorschoiceacademy.in' }
        : { role: 'student', name: data.currentStudent.name, title: data.currentStudent.batch, email: identifier || data.currentStudent.email }
    setUser(next)
    writeSession(next, remember)
    return next
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    writeSession(null)
  }, [])

  const unreadCount = announcements.filter((a) => !a.read).length

  const value = useMemo(
    () => ({
      user, login, logout,
      profile, setProfile,
      students, setStudents,
      teachers, setTeachers,
      courses, setCourses,
      timetable, setTimetable,
      materials, setMaterials,
      tests, setTests,
      assignments, setAssignments,
      announcements, setAnnouncements, unreadCount,
      messages, setMessages,
      instalments, setInstalments,
      payments, setPayments,
      feeLedger, setFeeLedger,
      recentPayments, setRecentPayments,
      testResults, setTestResults,
      toasts, toast, dismissToast,
    }),
    [user, login, logout, profile, students, teachers, courses, timetable, materials, tests, assignments, announcements, unreadCount, messages, instalments, payments, feeLedger, recentPayments, testResults, toasts, toast, dismissToast],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
