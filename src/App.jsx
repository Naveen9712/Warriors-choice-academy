import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Toaster from './components/Toaster'
import AdminLayout from './layouts/AdminLayout'
import StudentLayout from './layouts/StudentLayout'
import Home from './pages/Home'
import Login from './pages/Login'
import NotFound from './pages/NotFound'

const AdminDashboard = lazy(() => import('./pages/AdminDashboard'))
const Announcements = lazy(() => import('./pages/Announcements'))
const Assignments = lazy(() => import('./pages/Assignments'))
const Courses = lazy(() => import('./pages/Courses'))
const FeeManagement = lazy(() => import('./pages/FeeManagement'))
const Fees = lazy(() => import('./pages/Fees'))
const LiveChat = lazy(() => import('./pages/LiveChat'))
const OnlineTests = lazy(() => import('./pages/OnlineTests'))
const Profile = lazy(() => import('./pages/Profile'))
const Reports = lazy(() => import('./pages/Reports'))
const Settings = lazy(() => import('./pages/Settings'))
const StudentDashboard = lazy(() => import('./pages/StudentDashboard'))
const Students = lazy(() => import('./pages/Students'))
const StudyMaterials = lazy(() => import('./pages/StudyMaterials'))
const Teachers = lazy(() => import('./pages/Teachers'))
const TestAttempt = lazy(() => import('./pages/TestAttempt'))
const TimeTable = lazy(() => import('./pages/TimeTable'))

// Portal pages are code-split so the public site loads fast.
function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <span className="size-10 animate-spin rounded-full border-4 border-royal-100 border-t-royal-600" aria-label="Loading" />
    </div>
  )
}

export default function App() {
  return (
    <>
      <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />

        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="courses" element={<Courses />} />
          <Route path="timetable" element={<TimeTable />} />
          <Route path="materials" element={<StudyMaterials />} />
          <Route path="tests" element={<OnlineTests />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="chat" element={<LiveChat />} />
          <Route path="announcements" element={<Announcements />} />
          <Route path="fees" element={<Fees />} />
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<NotFound inPortal />} />
        </Route>
        {/* the exam runs full-screen, outside the sidebar layout */}
        <Route path="/student/tests/:testId" element={<TestAttempt />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="students" element={<Students />} />
          <Route path="teachers" element={<Teachers />} />
          <Route path="courses" element={<Courses />} />
          <Route path="timetable" element={<TimeTable />} />
          <Route path="materials" element={<StudyMaterials />} />
          <Route path="tests" element={<OnlineTests />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="chat" element={<LiveChat />} />
          <Route path="announcements" element={<Announcements />} />
          <Route path="fees" element={<FeeManagement />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<NotFound inPortal />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
      </Suspense>
      <Toaster />
    </>
  )
}
