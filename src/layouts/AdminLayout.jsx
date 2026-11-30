import { BarChart3, BookOpen, CalendarDays, ClipboardCheck, FileText, FolderOpen, GraduationCap, LayoutDashboard, Megaphone, MessageSquare, Settings, Users, Wallet } from 'lucide-react'
import DashboardLayout from './DashboardLayout'

const items = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true, keywords: ['home', 'overview'] },
  { to: '/admin/students', label: 'Students', icon: Users, keywords: ['add student', 'enrol'] },
  { to: '/admin/teachers', label: 'Teachers', icon: GraduationCap, keywords: ['faculty', 'staff'] },
  { to: '/admin/courses', label: 'Courses', icon: BookOpen, keywords: ['batch', 'programme'] },
  { to: '/admin/timetable', label: 'Time Table', icon: CalendarDays, keywords: ['schedule', 'classes'] },
  { to: '/admin/materials', label: 'Study Materials', icon: FolderOpen, keywords: ['upload', 'notes'] },
  { to: '/admin/tests', label: 'Online Tests', icon: ClipboardCheck, keywords: ['exam', 'create'] },
  { to: '/admin/assignments', label: 'Assignments', icon: FileText, keywords: ['homework'] },
  { to: '/admin/chat', label: 'Live Chat', icon: MessageSquare, keywords: ['message'] },
  { to: '/admin/announcements', label: 'Announcements', icon: Megaphone, keywords: ['publish', 'notice'] },
  { to: '/admin/fees', label: 'Fee Management', icon: Wallet, keywords: ['payments', 'dues'] },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3, keywords: ['analytics', 'export'] },
  { to: '/admin/settings', label: 'Settings', icon: Settings, keywords: ['preferences', 'academy'] },
]

export default function AdminLayout() {
  return <DashboardLayout role="admin" base="/admin" items={items} roleLabel="Academy Director · Admin" />
}
