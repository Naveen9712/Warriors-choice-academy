import { BookOpen, CalendarDays, ClipboardCheck, FileText, FolderOpen, LayoutDashboard, Megaphone, MessageSquare, User, Wallet } from 'lucide-react'
import { useApp } from '../context/AppContext'
import DashboardLayout from './DashboardLayout'

export default function StudentLayout() {
  const { unreadCount, assignments, profile } = useApp()
  const pending = assignments.filter((a) => a.status === 'pending').length
  const items = [
    { to: '/student', label: 'Dashboard', icon: LayoutDashboard, end: true, keywords: ['home', 'overview'] },
    { to: '/student/courses', label: 'My Courses', icon: BookOpen, keywords: ['subjects', 'progress'] },
    { to: '/student/timetable', label: 'Time Table', icon: CalendarDays, keywords: ['schedule', 'classes', 'live'] },
    { to: '/student/materials', label: 'Study Materials', icon: FolderOpen, keywords: ['notes', 'pdf', 'videos', 'papers'] },
    { to: '/student/tests', label: 'Online Tests', icon: ClipboardCheck, keywords: ['exam', 'mock', 'quiz'] },
    { to: '/student/assignments', label: 'Assignments', icon: FileText, badge: pending, keywords: ['homework', 'upload', 'submit'] },
    { to: '/student/chat', label: 'Live Chat', icon: MessageSquare, keywords: ['message', 'teacher', 'doubt'] },
    { to: '/student/announcements', label: 'Announcements', icon: Megaphone, badge: unreadCount, keywords: ['notice', 'news', 'holiday'] },
    { to: '/student/fees', label: 'My Fees', icon: Wallet, keywords: ['payment', 'receipt'] },
    { to: '/student/profile', label: 'My Profile', icon: User, keywords: ['account', 'edit'] },
  ]
  return <DashboardLayout role="student" base="/student" items={items} roleLabel={profile.batch} avatarSrc={profile.photo} displayName={profile.name} />
}
