// ─────────────────────────────────────────────────────────────
// Warrior's Choice Academy — mock data for the frontend prototype.
// Everything here is sample content; swap for API responses later.
// ─────────────────────────────────────────────────────────────

export const academy = {
  name: "Warrior's Choice Academy",
  short: 'WCA',
  tagline: 'MANY ARE CALLED... FEW CHOSEN.',
  email: 'admissions@warriorschoiceacademy.in',
  phone: '+91 98480 22145',
  whatsapp: '+91 98480 22146',
  address: 'Plot 42, Knowledge Park Road, Madhapur, Hyderabad, Telangana 500081',
  hours: 'Mon – Sat, 7:00 AM – 8:00 PM',
}

export const SUBJECTS = ['Physics', 'Chemistry', 'Mathematics', 'Biology']

export const subjectStyle = {
  Physics: { color: '#2f66f0', bg: 'bg-royal-50', text: 'text-royal-600', ring: 'ring-royal-100' },
  Chemistry: { color: '#0f9f8f', bg: 'bg-teal-50', text: 'text-teal-700', ring: 'ring-teal-100' },
  Mathematics: { color: '#d4a537', bg: 'bg-gold-50', text: 'text-gold-700', ring: 'ring-gold-100' },
  Biology: { color: '#16a34a', bg: 'bg-emerald-50', text: 'text-emerald-700', ring: 'ring-emerald-100' },
  General: { color: '#64748b', bg: 'bg-slate-100', text: 'text-slate-600', ring: 'ring-slate-200' },
}

export const formatINR = (n) => '₹' + Number(n || 0).toLocaleString('en-IN')
export const formatDate = (d, opts = { day: '2-digit', month: 'short', year: 'numeric' }) =>
  new Date(d).toLocaleDateString('en-IN', opts)

// ── Public course catalogue ──────────────────────────────────
export const courses = [
  {
    id: 'C-101', title: 'JEE Main + Advanced — Warrior Batch', category: 'JEE', duration: '2 Years', mode: 'Classroom + Live',
    level: 'Class 11 – 12', price: 145000, students: 412, lessons: 640, teacher: 'Dr. Ramesh Iyer',
    subjects: ['Physics', 'Chemistry', 'Mathematics'], status: 'Active', startDate: '2026-04-06',
    summary: 'Concept-first integrated programme with weekly JEE-pattern tests and personal mentoring.',
    highlights: ['640+ live & recorded lectures', '48 full-length mock tests', 'Weekly doubt clinics'],
  },
  {
    id: 'C-102', title: 'NEET UG — Achiever Batch', category: 'NEET', duration: '2 Years', mode: 'Classroom + Live',
    level: 'Class 11 – 12', price: 135000, students: 386, lessons: 600, teacher: 'Dr. Ananya Rao',
    subjects: ['Physics', 'Chemistry', 'Biology'], status: 'Active', startDate: '2026-04-13',
    summary: 'NCERT-anchored preparation with line-by-line Biology coverage and OMR practice.',
    highlights: ['NCERT line-by-line Biology', '40 NEET-pattern mocks', 'Monthly parent reviews'],
  },
  {
    id: 'C-103', title: 'JEE Main Crash Course 2027', category: 'JEE', duration: '4 Months', mode: 'Live Online',
    level: 'Class 12 / Droppers', price: 35000, students: 228, lessons: 180, teacher: 'Mr. Suresh Babu',
    subjects: ['Physics', 'Chemistry', 'Mathematics'], status: 'Active', startDate: '2026-12-07',
    summary: 'High-yield revision of the full syllabus with PYQ drills and time-bound practice.',
    highlights: ['10 years of PYQs solved', 'Daily practice sheets', 'Speed & accuracy drills'],
  },
  {
    id: 'C-104', title: 'NEET Repeaters — Phoenix Batch', category: 'NEET', duration: '1 Year', mode: 'Classroom',
    level: 'Droppers', price: 95000, students: 174, lessons: 420, teacher: 'Prof. Kavitha Nair',
    subjects: ['Physics', 'Chemistry', 'Biology'], status: 'Active', startDate: '2026-06-01',
    summary: 'A disciplined one-year rebuild for repeaters, with residential-style study hours.',
    highlights: ['8-hour supervised study', 'Error-log mentoring', 'Bi-weekly grand tests'],
  },
  {
    id: 'C-105', title: 'Young Warriors Foundation', category: 'Foundation', duration: '1 Year', mode: 'Classroom + Live',
    level: 'Class 9 – 10', price: 60000, students: 265, lessons: 300, teacher: 'Ms. Priya Menon',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'], status: 'Active', startDate: '2026-05-04',
    summary: 'Builds the reasoning and problem-solving base for Olympiads, NTSE and early JEE/NEET.',
    highlights: ['Olympiad-level problem sets', 'Board exam support', 'Mental-ability training'],
  },
  {
    id: 'C-106', title: 'TS / AP EAPCET Fast Track', category: 'State Exams', duration: '3 Months', mode: 'Live Online',
    level: 'Class 12', price: 28000, students: 190, lessons: 150, teacher: 'Mr. Vikram Singh',
    subjects: ['Physics', 'Chemistry', 'Mathematics'], status: 'Draft', startDate: '2027-02-01',
    summary: 'State-exam focused revision with bilingual notes and fast-paced chapter tests.',
    highlights: ['English & Telugu notes', '20 EAPCET mocks', 'Shortcut techniques'],
  },
]

// ── Teachers ─────────────────────────────────────────────────
export const teachers = [
  { id: 'T-01', name: 'Dr. Ramesh Iyer', subject: 'Physics', qualification: 'Ph.D. Physics, IISc', experience: 18, email: 'ramesh.iyer@wca.in', phone: '+91 98481 10021', classes: 14, students: 412, rating: 4.9, online: true, status: 'Active' },
  { id: 'T-02', name: 'Prof. Kavitha Nair', subject: 'Chemistry', qualification: 'M.Sc. Chemistry, University of Hyderabad', experience: 15, email: 'kavitha.nair@wca.in', phone: '+91 98481 10022', classes: 12, students: 398, rating: 4.8, online: true, status: 'Active' },
  { id: 'T-03', name: 'Mr. Suresh Babu', subject: 'Mathematics', qualification: 'M.Tech., IIT Madras', experience: 12, email: 'suresh.babu@wca.in', phone: '+91 98481 10023', classes: 15, students: 420, rating: 4.9, online: false, status: 'Active' },
  { id: 'T-04', name: 'Dr. Ananya Rao', subject: 'Biology', qualification: 'Ph.D. Life Sciences, JNU', experience: 11, email: 'ananya.rao@wca.in', phone: '+91 98481 10024', classes: 13, students: 386, rating: 4.7, online: true, status: 'Active' },
  { id: 'T-05', name: 'Mr. Vikram Singh', subject: 'Physics', qualification: 'B.Tech., NIT Warangal', experience: 8, email: 'vikram.singh@wca.in', phone: '+91 98481 10025', classes: 10, students: 240, rating: 4.6, online: false, status: 'Active' },
  { id: 'T-06', name: 'Ms. Priya Menon', subject: 'Chemistry', qualification: 'M.Sc. Organic Chemistry, BHU', experience: 9, email: 'priya.menon@wca.in', phone: '+91 98481 10026', classes: 11, students: 275, rating: 4.7, online: true, status: 'Active' },
  { id: 'T-07', name: 'Mr. Kiran Kumar', subject: 'Mathematics', qualification: 'M.Sc. Mathematics, Osmania University', experience: 7, email: 'kiran.kumar@wca.in', phone: '+91 98481 10027', classes: 9, students: 210, rating: 4.5, online: false, status: 'On Leave' },
]

// ── Students (admin view) ────────────────────────────────────
export const students = [
  { id: 'WCA-26-0142', name: 'Aarav Sharma', email: 'aarav.sharma@student.wca.in', phone: '+91 90000 14201', course: 'JEE Main + Advanced — Warrior Batch', batch: 'Warrior A', joined: '2025-04-12', status: 'Active', city: 'Hyderabad', progress: 68 },
  { id: 'WCA-26-0187', name: 'Sneha Reddy', email: 'sneha.reddy@student.wca.in', phone: '+91 90000 18702', course: 'NEET UG — Achiever Batch', batch: 'Achiever B', joined: '2026-11-27', status: 'Active', city: 'Secunderabad', progress: 12 },
  { id: 'WCA-26-0186', name: 'Mohammed Faizan', email: 'faizan.m@student.wca.in', phone: '+91 90000 18603', course: 'JEE Main Crash Course 2027', batch: 'Crash Dec', joined: '2026-11-26', status: 'Active', city: 'Hyderabad', progress: 4 },
  { id: 'WCA-26-0185', name: 'Ishita Verma', email: 'ishita.verma@student.wca.in', phone: '+91 90000 18504', course: 'Young Warriors Foundation', batch: 'Foundation 9', joined: '2026-11-24', status: 'Active', city: 'Kukatpally', progress: 9 },
  { id: 'WCA-26-0184', name: 'Rohan Gupta', email: 'rohan.gupta@student.wca.in', phone: '+91 90000 18405', course: 'JEE Main + Advanced — Warrior Batch', batch: 'Warrior B', joined: '2026-11-21', status: 'On Hold', city: 'Gachibowli', progress: 15 },
  { id: 'WCA-26-0183', name: 'Ananya Krishnan', email: 'ananya.k@student.wca.in', phone: '+91 90000 18306', course: 'NEET Repeaters — Phoenix Batch', batch: 'Phoenix 1', joined: '2026-11-18', status: 'Active', city: 'Miyapur', progress: 41 },
  { id: 'WCA-26-0176', name: 'Karthik Nair', email: 'karthik.nair@student.wca.in', phone: '+91 90000 17607', course: 'JEE Main + Advanced — Warrior Batch', batch: 'Warrior A', joined: '2025-04-15', status: 'Active', city: 'Kondapur', progress: 72 },
  { id: 'WCA-26-0171', name: 'Priyanka Das', email: 'priyanka.das@student.wca.in', phone: '+91 90000 17108', course: 'NEET UG — Achiever Batch', batch: 'Achiever A', joined: '2025-04-20', status: 'Active', city: 'Ameerpet', progress: 64 },
  { id: 'WCA-26-0165', name: 'Aditya Rao', email: 'aditya.rao@student.wca.in', phone: '+91 90000 16509', course: 'JEE Main + Advanced — Warrior Batch', batch: 'Warrior A', joined: '2025-04-22', status: 'Active', city: 'Madhapur', progress: 70 },
  { id: 'WCA-26-0158', name: 'Meera Joshi', email: 'meera.joshi@student.wca.in', phone: '+91 90000 15810', course: 'Young Warriors Foundation', batch: 'Foundation 10', joined: '2026-05-04', status: 'Active', city: 'Begumpet', progress: 55 },
  { id: 'WCA-26-0151', name: 'Vivek Chandra', email: 'vivek.chandra@student.wca.in', phone: '+91 90000 15111', course: 'NEET Repeaters — Phoenix Batch', batch: 'Phoenix 2', joined: '2026-06-01', status: 'Inactive', city: 'LB Nagar', progress: 22 },
  { id: 'WCA-26-0149', name: 'Harini Subramanian', email: 'harini.s@student.wca.in', phone: '+91 90000 14912', course: 'NEET UG — Achiever Batch', batch: 'Achiever A', joined: '2025-04-18', status: 'Active', city: 'Hitech City', progress: 66 },
  { id: 'WCA-26-0144', name: 'Siddharth Menon', email: 'siddharth.m@student.wca.in', phone: '+91 90000 14413', course: 'JEE Main + Advanced — Warrior Batch', batch: 'Warrior A', joined: '2025-04-13', status: 'Active', city: 'Banjara Hills', progress: 74 },
  { id: 'WCA-26-0139', name: 'Divya Pillai', email: 'divya.pillai@student.wca.in', phone: '+91 90000 13914', course: 'Young Warriors Foundation', batch: 'Foundation 9', joined: '2026-05-06', status: 'Active', city: 'Manikonda', progress: 48 },
]

// ── Logged-in student ────────────────────────────────────────
export const currentStudent = {
  id: 'WCA-26-0142',
  name: 'Aarav Sharma',
  email: 'aarav.sharma@student.wca.in',
  phone: '+91 90000 14201',
  dob: '2009-03-18',
  gender: 'Male',
  guardian: 'Rajesh Sharma',
  guardianPhone: '+91 98490 55120',
  address: 'Flat 302, Lakeview Residency, Kondapur, Hyderabad 500084',
  program: 'JEE Main + Advanced — Warrior Batch',
  batch: 'Warrior A (2025 – 27)',
  className: 'Class 12 · MPC',
  school: 'Sunrise Junior College, Kondapur',
  rollNo: 'WA-27-018',
  joined: '2025-04-12',
  attendance: 92,
  rank: 14,
  batchSize: 120,
  photo: null,
}

export const studentCourses = [
  { id: 'SC-1', title: 'Physics — JEE Advanced', subject: 'Physics', teacher: 'Dr. Ramesh Iyer', progress: 72, done: 115, total: 160, next: 'Electromagnetic Induction — Part 2', hours: 186 },
  { id: 'SC-2', title: 'Chemistry — JEE Advanced', subject: 'Chemistry', teacher: 'Prof. Kavitha Nair', progress: 64, done: 96, total: 150, next: 'Coordination Compounds — Isomerism', hours: 162 },
  { id: 'SC-3', title: 'Mathematics — JEE Advanced', subject: 'Mathematics', teacher: 'Mr. Suresh Babu', progress: 70, done: 119, total: 170, next: 'Definite Integration — Properties', hours: 198 },
  { id: 'SC-4', title: 'All India Test Series 2027', subject: 'General', teacher: 'Exam Cell', progress: 38, done: 18, total: 48, next: 'Full Mock Test #19 — JEE Main Pattern', hours: 54 },
]

// ── Weekly timetable ─────────────────────────────────────────
export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const timetable = [
  { id: 'TT-01', day: 'Monday', subject: 'Physics', topic: 'Electromagnetic Induction', teacher: 'Dr. Ramesh Iyer', start: '07:00', end: '08:30', room: 'Hall A · Live' },
  { id: 'TT-02', day: 'Monday', subject: 'Mathematics', topic: 'Definite Integration', teacher: 'Mr. Suresh Babu', start: '09:00', end: '10:30', room: 'Hall A · Live' },
  { id: 'TT-03', day: 'Monday', subject: 'Chemistry', topic: 'Coordination Compounds', teacher: 'Prof. Kavitha Nair', start: '16:00', end: '17:30', room: 'Hall B · Live' },
  { id: 'TT-04', day: 'Tuesday', subject: 'Chemistry', topic: 'Chemical Kinetics', teacher: 'Prof. Kavitha Nair', start: '07:00', end: '08:30', room: 'Hall B · Live' },
  { id: 'TT-05', day: 'Tuesday', subject: 'Physics', topic: 'AC Circuits', teacher: 'Mr. Vikram Singh', start: '09:00', end: '10:30', room: 'Hall A · Live' },
  { id: 'TT-06', day: 'Tuesday', subject: 'Mathematics', topic: 'Differential Equations', teacher: 'Mr. Suresh Babu', start: '16:00', end: '17:30', room: 'Hall A · Live' },
  { id: 'TT-07', day: 'Wednesday', subject: 'Mathematics', topic: 'Area Under Curves', teacher: 'Mr. Suresh Babu', start: '07:00', end: '08:30', room: 'Hall A · Live' },
  { id: 'TT-08', day: 'Wednesday', subject: 'Physics', topic: 'Ray Optics', teacher: 'Dr. Ramesh Iyer', start: '09:00', end: '10:30', room: 'Hall A · Live' },
  { id: 'TT-09', day: 'Wednesday', subject: 'Chemistry', topic: 'Aldehydes & Ketones', teacher: 'Ms. Priya Menon', start: '16:00', end: '17:30', room: 'Hall C · Live' },
  { id: 'TT-10', day: 'Thursday', subject: 'Physics', topic: 'Wave Optics', teacher: 'Dr. Ramesh Iyer', start: '07:00', end: '08:30', room: 'Hall A · Live' },
  { id: 'TT-11', day: 'Thursday', subject: 'Chemistry', topic: 'Electrochemistry', teacher: 'Prof. Kavitha Nair', start: '09:00', end: '10:30', room: 'Hall B · Live' },
  { id: 'TT-12', day: 'Thursday', subject: 'Mathematics', topic: 'Vectors & 3D Geometry', teacher: 'Mr. Kiran Kumar', start: '16:00', end: '17:30', room: 'Hall A · Live' },
  { id: 'TT-13', day: 'Friday', subject: 'Mathematics', topic: 'Probability', teacher: 'Mr. Suresh Babu', start: '07:00', end: '08:30', room: 'Hall A · Live' },
  { id: 'TT-14', day: 'Friday', subject: 'Chemistry', topic: 'Amines', teacher: 'Ms. Priya Menon', start: '09:00', end: '10:30', room: 'Hall C · Live' },
  { id: 'TT-15', day: 'Friday', subject: 'Physics', topic: 'Modern Physics — Photoelectric Effect', teacher: 'Dr. Ramesh Iyer', start: '16:00', end: '17:30', room: 'Hall A · Live' },
  { id: 'TT-16', day: 'Saturday', subject: 'Physics', topic: 'Problem Solving Marathon', teacher: 'Mr. Vikram Singh', start: '08:00', end: '10:00', room: 'Hall A · Live' },
  { id: 'TT-17', day: 'Saturday', subject: 'Chemistry', topic: 'Inorganic Revision — p-Block', teacher: 'Prof. Kavitha Nair', start: '11:00', end: '12:30', room: 'Hall B · Live' },
  { id: 'TT-18', day: 'Saturday', subject: 'Mathematics', topic: 'Doubt Clinic', teacher: 'Mr. Suresh Babu', start: '15:00', end: '16:30', room: 'Online · Live' },
  { id: 'TT-19', day: 'Sunday', subject: 'General', topic: 'Full Mock Test — JEE Main Pattern', teacher: 'Exam Cell', start: '09:00', end: '12:00', room: 'Exam Hall · CBT' },
  { id: 'TT-20', day: 'Sunday', subject: 'General', topic: 'Test Analysis & Mentoring', teacher: 'Mentor Team', start: '16:00', end: '17:00', room: 'Online · Live' },
]

// ── Study materials ──────────────────────────────────────────
export const materials = [
  { id: 'M-01', title: 'Electromagnetic Induction — Complete Notes', subject: 'Physics', type: 'PDF Notes', file: 'WCA_Physics_EMI_Notes_v3.pdf', size: '4.2 MB', chapter: 'EMI', uploadedBy: 'Dr. Ramesh Iyer', date: '2026-11-29', downloads: 318 },
  { id: 'M-02', title: 'JEE Main 2026 — Session 1 Question Paper (24 Jan, Shift 1)', subject: 'Mathematics', type: 'Question Paper', file: 'JEE_Main_2026_S1_24Jan_Shift1_Maths.pdf', size: '1.8 MB', chapter: 'PYQ', uploadedBy: 'Exam Cell', date: '2026-11-28', downloads: 502 },
  { id: 'M-03', title: 'Coordination Compounds — Isomerism Explained', subject: 'Chemistry', type: 'Video Lesson', file: 'Chem_Coordination_Isomerism_L14.mp4', size: '48 min', chapter: 'Coordination Compounds', uploadedBy: 'Prof. Kavitha Nair', date: '2026-11-27', downloads: 276 },
  { id: 'M-04', title: 'Human Physiology — Neural Control Notes', subject: 'Biology', type: 'PDF Notes', file: 'WCA_Bio_Neural_Control_Coordination.pdf', size: '6.1 MB', chapter: 'Human Physiology', uploadedBy: 'Dr. Ananya Rao', date: '2026-11-26', downloads: 241 },
  { id: 'M-05', title: 'Definite Integration — 150 Practice Problems', subject: 'Mathematics', type: 'PDF Notes', file: 'WCA_Maths_Definite_Integration_DPP_150.pdf', size: '2.9 MB', chapter: 'Integral Calculus', uploadedBy: 'Mr. Suresh Babu', date: '2026-11-25', downloads: 388 },
  { id: 'M-06', title: 'Ray Optics — Lens Maker & Mirror Formula', subject: 'Physics', type: 'Video Lesson', file: 'Phy_Ray_Optics_Lens_Mirror_L09.mp4', size: '62 min', chapter: 'Optics', uploadedBy: 'Dr. Ramesh Iyer', date: '2026-11-24', downloads: 297 },
  { id: 'M-07', title: 'NEET 2026 — Biology Question Paper with Solutions', subject: 'Biology', type: 'Question Paper', file: 'NEET_UG_2026_Biology_Solved.pdf', size: '3.4 MB', chapter: 'PYQ', uploadedBy: 'Exam Cell', date: '2026-11-22', downloads: 460 },
  { id: 'M-08', title: 'Organic Chemistry — Named Reactions Sheet', subject: 'Chemistry', type: 'PDF Notes', file: 'WCA_Chem_Named_Reactions_Cheatsheet.pdf', size: '1.2 MB', chapter: 'Organic', uploadedBy: 'Ms. Priya Menon', date: '2026-11-20', downloads: 612 },
  { id: 'M-09', title: 'Chemical Kinetics — JEE Advanced PYQs (2015–2026)', subject: 'Chemistry', type: 'Question Paper', file: 'JEE_Adv_Chemical_Kinetics_PYQ_2015_2026.pdf', size: '2.2 MB', chapter: 'Physical Chemistry', uploadedBy: 'Exam Cell', date: '2026-11-18', downloads: 354 },
  { id: 'M-10', title: 'Genetics — Mendelian Inheritance Masterclass', subject: 'Biology', type: 'Video Lesson', file: 'Bio_Genetics_Mendelian_Inheritance_L07.mp4', size: '55 min', chapter: 'Genetics', uploadedBy: 'Dr. Ananya Rao', date: '2026-11-15', downloads: 233 },
  { id: 'M-11', title: 'Modern Physics — Formula Booklet', subject: 'Physics', type: 'PDF Notes', file: 'WCA_Physics_Modern_Physics_Formulae.pdf', size: '0.9 MB', chapter: 'Modern Physics', uploadedBy: 'Mr. Vikram Singh', date: '2026-11-12', downloads: 529 },
  { id: 'M-12', title: 'Probability — Concept Video', subject: 'Mathematics', type: 'Video Lesson', file: 'Maths_Probability_Bayes_Theorem_L11.mp4', size: '41 min', chapter: 'Probability', uploadedBy: 'Mr. Suresh Babu', date: '2026-11-10', downloads: 214 },
  { id: 'M-13', title: 'JEE Advanced 2026 — Paper 1 (Physics)', subject: 'Physics', type: 'Question Paper', file: 'JEE_Advanced_2026_Paper1_Physics.pdf', size: '2.6 MB', chapter: 'PYQ', uploadedBy: 'Exam Cell', date: '2026-11-08', downloads: 441 },
  { id: 'M-14', title: 'Plant Kingdom — Classification Charts', subject: 'Biology', type: 'PDF Notes', file: 'WCA_Bio_Plant_Kingdom_Charts.pdf', size: '5.3 MB', chapter: 'Diversity of Life', uploadedBy: 'Dr. Ananya Rao', date: '2026-11-05', downloads: 198 },
]

// ── Question bank for online tests (JEE / NEET style) ────────
export const questionBank = [
  { id: 'Q1', subject: 'Physics', text: 'A body starts from rest and moves with uniform acceleration of 2 m/s². The distance covered in the 5th second is:', options: ['9 m', '10 m', '25 m', '5 m'], answer: 0, explanation: 'sₙ = u + a(2n − 1)/2 = 0 + 2 × 9 / 2 = 9 m.' },
  { id: 'Q2', subject: 'Physics', text: 'The SI unit of magnetic flux is:', options: ['Tesla', 'Weber', 'Henry', 'Gauss'], answer: 1, explanation: 'Magnetic flux Φ = B·A is measured in weber (Wb) = T·m².' },
  { id: 'Q3', subject: 'Physics', text: 'A convex lens of focal length 20 cm forms a real image at 60 cm. The object distance is:', options: ['15 cm', '30 cm', '40 cm', '60 cm'], answer: 1, explanation: '1/v − 1/u = 1/f → 1/60 − 1/u = 1/20 → u = −30 cm.' },
  { id: 'Q4', subject: 'Physics', text: 'In the photoelectric effect, the maximum kinetic energy of emitted electrons depends on:', options: ['Intensity of light', 'Frequency of light', 'Exposure time', 'Area of the surface'], answer: 1, explanation: 'K_max = hν − φ, so it depends on frequency, not intensity.' },
  { id: 'Q5', subject: 'Chemistry', text: 'The hybridisation of carbon in ethyne (C₂H₂) is:', options: ['sp³', 'sp²', 'sp', 'dsp²'], answer: 2, explanation: 'Each carbon forms a triple bond and one σ bond — linear, sp hybridised.' },
  { id: 'Q6', subject: 'Chemistry', text: 'For a first-order reaction, the half-life is:', options: ['Proportional to initial concentration', 'Inversely proportional to initial concentration', 'Independent of initial concentration', 'Proportional to the square of concentration'], answer: 2, explanation: 't½ = 0.693 / k for first-order kinetics — no concentration term.' },
  { id: 'Q7', subject: 'Chemistry', text: 'Which of the following is the IUPAC name of CH₃CH₂CHO?', options: ['Propanone', 'Propanal', 'Propan-1-ol', 'Ethanal'], answer: 1, explanation: 'Three-carbon aldehyde → propanal.' },
  { id: 'Q8', subject: 'Chemistry', text: 'The coordination number of Fe in [Fe(CN)₆]⁴⁻ is:', options: ['4', '2', '6', '3'], answer: 2, explanation: 'Six monodentate CN⁻ ligands surround Fe → coordination number 6.' },
  { id: 'Q9', subject: 'Mathematics', text: 'The value of ∫₀^π sin x dx is:', options: ['0', '1', '2', 'π'], answer: 2, explanation: '[−cos x]₀^π = −(−1) + 1 = 2.' },
  { id: 'Q10', subject: 'Mathematics', text: 'If two fair dice are thrown, the probability that the sum is 7 is:', options: ['1/12', '1/6', '5/36', '7/36'], answer: 1, explanation: 'Six favourable outcomes out of 36 → 1/6.' },
  { id: 'Q11', subject: 'Mathematics', text: 'The derivative of eˣ · sin x is:', options: ['eˣ cos x', 'eˣ (sin x + cos x)', 'eˣ (sin x − cos x)', 'eˣ sin x'], answer: 1, explanation: 'Product rule: eˣ sin x + eˣ cos x.' },
  { id: 'Q12', subject: 'Mathematics', text: 'The number of ways to arrange the letters of the word "WARRIOR" is:', options: ['5040', '1260', '840', '2520'], answer: 2, explanation: '7! / (3! for R) = 5040 / 6 = 840.' },
  { id: 'Q13', subject: 'Biology', text: 'The functional unit of the kidney is:', options: ['Neuron', 'Nephron', 'Alveolus', 'Villus'], answer: 1, explanation: 'Each kidney has about a million nephrons that filter blood.' },
  { id: 'Q14', subject: 'Biology', text: 'In a monohybrid cross (Tt × Tt), the phenotypic ratio in F₂ is:', options: ['1 : 2 : 1', '3 : 1', '9 : 3 : 3 : 1', '1 : 1'], answer: 1, explanation: 'Three tall (TT, Tt, Tt) to one dwarf (tt).' },
  { id: 'Q15', subject: 'Biology', text: 'Which part of the brain controls balance and posture?', options: ['Cerebrum', 'Medulla oblongata', 'Cerebellum', 'Hypothalamus'], answer: 2, explanation: 'The cerebellum coordinates voluntary movement, balance and posture.' },
]

export const tests = [
  { id: 'TS-301', title: 'JEE Main Mini Mock — PCM', subject: 'General', kind: 'Mini Mock', duration: 20, questionIds: ['Q1', 'Q2', 'Q3', 'Q4', 'Q5', 'Q6', 'Q7', 'Q8', 'Q9', 'Q10', 'Q11', 'Q12'], status: 'available', date: '2026-11-30', marking: '+4 / −1' },
  { id: 'TS-302', title: 'Physics Chapter Test — Optics & Modern Physics', subject: 'Physics', kind: 'Chapter Test', duration: 8, questionIds: ['Q1', 'Q2', 'Q3', 'Q4'], status: 'available', date: '2026-11-30', marking: '+4 / −1' },
  { id: 'TS-303', title: 'Mathematics Speed Drill — Calculus & Probability', subject: 'Mathematics', kind: 'Speed Drill', duration: 6, questionIds: ['Q9', 'Q10', 'Q11', 'Q12'], status: 'available', date: '2026-12-01', marking: '+4 / −1' },
  { id: 'TS-304', title: 'All India Full Mock #19 — JEE Main Pattern', subject: 'General', kind: 'Full Mock', duration: 180, totalQuestions: 75, maxMarks: 300, status: 'upcoming', date: '2026-12-06', marking: '+4 / −1' },
  { id: 'TS-305', title: 'Chemistry Unit Test — Organic Chemistry II', subject: 'Chemistry', kind: 'Unit Test', duration: 60, totalQuestions: 25, maxMarks: 100, status: 'upcoming', date: '2026-12-09', marking: '+4 / −1' },
  { id: 'TS-306', title: 'JEE Advanced Pattern — Paper 1 Practice', subject: 'General', kind: 'Full Mock', duration: 180, totalQuestions: 51, maxMarks: 180, status: 'upcoming', date: '2026-12-13', marking: 'Mixed' },
  { id: 'TS-291', title: 'All India Full Mock #18 — JEE Main Pattern', subject: 'General', kind: 'Full Mock', duration: 180, totalQuestions: 75, maxMarks: 300, status: 'completed', date: '2026-11-29', score: 214, rank: 11, accuracy: 81 },
  { id: 'TS-288', title: 'Physics Unit Test — Electrostatics', subject: 'Physics', kind: 'Unit Test', duration: 60, totalQuestions: 25, maxMarks: 100, status: 'completed', date: '2026-11-22', score: 84, rank: 6, accuracy: 88 },
  { id: 'TS-284', title: 'Mathematics Unit Test — Matrices & Determinants', subject: 'Mathematics', kind: 'Unit Test', duration: 60, totalQuestions: 25, maxMarks: 100, status: 'completed', date: '2026-11-15', score: 76, rank: 19, accuracy: 79 },
  { id: 'TS-279', title: 'Chemistry Unit Test — Chemical Bonding', subject: 'Chemistry', kind: 'Unit Test', duration: 60, totalQuestions: 25, maxMarks: 100, status: 'completed', date: '2026-11-08', score: 71, rank: 24, accuracy: 74 },
]

// ── Assignments ──────────────────────────────────────────────
export const assignments = [
  { id: 'A-501', title: 'EMI — Problem Set 4 (Faraday & Lenz)', subject: 'Physics', teacher: 'Dr. Ramesh Iyer', assigned: '2026-11-27', deadline: '2026-12-02', status: 'pending', maxMarks: 50, description: 'Solve all 20 problems. Show free-body / flux diagrams wherever applicable. Upload a single scanned PDF.' },
  { id: 'A-502', title: 'Definite Integration — DPP 12', subject: 'Mathematics', teacher: 'Mr. Suresh Babu', assigned: '2026-11-28', deadline: '2026-12-01', status: 'pending', maxMarks: 40, description: 'Daily practice problems on properties of definite integrals (King’s rule, periodicity).' },
  { id: 'A-503', title: 'Coordination Compounds — Nomenclature Worksheet', subject: 'Chemistry', teacher: 'Prof. Kavitha Nair', assigned: '2026-11-26', deadline: '2026-12-04', status: 'pending', maxMarks: 30, description: 'Write IUPAC names for 30 complexes and identify the type of isomerism shown by each.' },
  { id: 'A-498', title: 'Ray Optics — Lab Report: Focal Length of Convex Lens', subject: 'Physics', teacher: 'Mr. Vikram Singh', assigned: '2026-11-20', deadline: '2026-11-27', status: 'submitted', maxMarks: 25, submittedOn: '2026-11-26', file: 'Aarav_RayOptics_LabReport.pdf', description: 'Record u–v readings, plot the graph and calculate f with error analysis.' },
  { id: 'A-495', title: 'Chemical Kinetics — Numerical Practice', subject: 'Chemistry', teacher: 'Prof. Kavitha Nair', assigned: '2026-11-16', deadline: '2026-11-21', status: 'completed', maxMarks: 40, marks: 36, submittedOn: '2026-11-20', file: 'Aarav_Kinetics_Numericals.pdf', feedback: 'Excellent use of integrated rate laws. Watch the units in Q14.', description: 'Solve 25 numericals on rate laws and Arrhenius equation.' },
  { id: 'A-490', title: 'Differential Equations — Assignment 3', subject: 'Mathematics', teacher: 'Mr. Suresh Babu', assigned: '2026-11-10', deadline: '2026-11-15', status: 'completed', maxMarks: 50, marks: 44, submittedOn: '2026-11-14', file: 'Aarav_DiffEq_A3.pdf', feedback: 'Clean working. Revise linear DE with integrating factor shortcuts.', description: 'Variable separable, homogeneous and linear differential equations.' },
  { id: 'A-486', title: 'Electrostatics — Concept Map', subject: 'Physics', teacher: 'Dr. Ramesh Iyer', assigned: '2026-11-03', deadline: '2026-11-08', status: 'completed', maxMarks: 20, marks: 18, submittedOn: '2026-11-07', file: 'Aarav_Electrostatics_ConceptMap.pdf', feedback: 'Very clear map. Add capacitor combinations next time.', description: 'Prepare a one-page concept map connecting all electrostatics formulae.' },
]

// ── Chat ─────────────────────────────────────────────────────
export const chatContacts = [
  { id: 'T-01', name: 'Dr. Ramesh Iyer', role: 'Teacher', subtitle: 'Physics', online: true },
  { id: 'T-02', name: 'Prof. Kavitha Nair', role: 'Teacher', subtitle: 'Chemistry', online: true },
  { id: 'T-03', name: 'Mr. Suresh Babu', role: 'Teacher', subtitle: 'Mathematics', online: false, lastSeen: 'last seen 45 min ago' },
  { id: 'T-04', name: 'Dr. Ananya Rao', role: 'Teacher', subtitle: 'Biology', online: true },
  { id: 'S-01', name: 'Karthik Nair', role: 'Student', subtitle: 'Warrior A', online: true },
  { id: 'S-02', name: 'Siddharth Menon', role: 'Student', subtitle: 'Warrior A', online: false, lastSeen: 'last seen 2 h ago' },
  { id: 'S-03', name: 'Aditya Rao', role: 'Student', subtitle: 'Warrior A', online: true },
  { id: 'S-04', name: 'Warrior A — Study Group', role: 'Student', subtitle: '42 members', online: true, group: true },
]

export const chatMessages = {
  'T-01': [
    { id: 1, from: 'them', text: 'Aarav, good attempt in the Electrostatics test. You lost marks mainly in the capacitor questions.', time: '2026-11-30T08:42:00' },
    { id: 2, from: 'me', text: 'Thank you sir. I get confused when dielectrics are partially filled.', time: '2026-11-30T08:45:00' },
    { id: 3, from: 'them', text: 'Treat each region as a separate capacitor — series if slabs are stacked, parallel if side by side. I have uploaded a practice sheet in Study Materials.', time: '2026-11-30T08:47:00' },
    { id: 4, from: 'me', text: 'Got it. I’ll solve it tonight and share my doubts tomorrow.', time: '2026-11-30T08:49:00' },
  ],
  'T-02': [
    { id: 1, from: 'them', text: 'Reminder: Coordination Compounds worksheet is due on 4 Dec.', time: '2026-11-29T17:10:00' },
    { id: 2, from: 'me', text: 'Yes ma’am, working on it. Should we include optical isomers for square planar complexes?', time: '2026-11-29T17:22:00' },
    { id: 3, from: 'them', text: 'Square planar complexes usually don’t show optical isomerism — mention why in one line.', time: '2026-11-29T17:30:00' },
  ],
  'T-03': [
    { id: 1, from: 'me', text: 'Sir, is DPP 12 deadline tomorrow morning or evening?', time: '2026-11-30T07:55:00' },
    { id: 2, from: 'them', text: 'By 9 PM tomorrow. Upload it in Assignments.', time: '2026-11-30T08:05:00' },
  ],
  'T-04': [{ id: 1, from: 'them', text: 'Hi Aarav, the Biology library is open to JEE students too — the Human Physiology notes are useful for KVPY-style questions.', time: '2026-11-28T12:00:00' }],
  'S-01': [
    { id: 1, from: 'them', text: 'Did you finish the EMI problem set?', time: '2026-11-30T19:02:00' },
    { id: 2, from: 'me', text: '14 out of 20. Q17 is tough 😅', time: '2026-11-30T19:05:00' },
    { id: 3, from: 'them', text: 'Use motional EMF with the rod’s velocity component. Let’s discuss after class.', time: '2026-11-30T19:06:00' },
  ],
  'S-02': [{ id: 1, from: 'them', text: 'Sharing my notes for Mock #18 analysis in the group.', time: '2026-11-29T21:14:00' }],
  'S-03': [],
  'S-04': [
    { id: 1, from: 'them', text: 'Karthik: Mock #19 is on 6 Dec. Group revision on Saturday?', time: '2026-11-30T18:30:00', author: 'Karthik' },
    { id: 2, from: 'them', text: 'Harini: +1, library at 5 PM works.', time: '2026-11-30T18:34:00', author: 'Harini' },
  ],
}

// Admin office conversations (keys are prefixed so they don't mix with the student's chats)
export const adminChatContacts = [
  ...teachers.map((t) => ({ id: t.id, name: t.name, role: 'Teacher', subtitle: t.subject, online: t.online, lastSeen: t.online ? undefined : 'last seen today' })),
  ...students.slice(0, 6).map((s, i) => ({ id: s.id, name: s.name, role: 'Student', subtitle: s.batch, online: i % 2 === 0, lastSeen: i % 2 ? 'last seen yesterday' : undefined })),
]

export const adminChatMessages = {
  'admin:T-01': [
    { id: 1, from: 'them', text: 'Mock #18 analysis is ready. Can we share the Physics toppers list on Sunday?', time: '2026-11-30T09:12:00' },
    { id: 2, from: 'me', text: 'Yes, please send it to the exam cell by Saturday evening.', time: '2026-11-30T09:20:00' },
  ],
  'admin:T-07': [{ id: 1, from: 'them', text: 'Applying for leave from 1–3 Dec. Mr. Suresh Babu will cover Vectors.', time: '2026-11-29T15:40:00' }],
  'admin:WCA-26-0184': [
    { id: 1, from: 'me', text: 'Hi Rohan, your account is on hold due to a pending instalment. Please contact the accounts office.', time: '2026-11-28T11:00:00' },
    { id: 2, from: 'them', text: 'Sorry ma’am, my father will visit tomorrow to clear it.', time: '2026-11-28T11:32:00' },
  ],
}

export const autoReplies = [
  'Sure, let’s take this up in tomorrow’s doubt session.',
  'Good question! Revise the concept notes first, then try the DPP again.',
  'Noted 👍 I’ll check and get back to you.',
  'Please share a photo of your working so I can see where it went wrong.',
]

// ── Announcements ────────────────────────────────────────────
export const announcements = [
  { id: 'N-01', title: 'All India Full Mock #19 on Sunday, 6 December', body: 'The JEE Main pattern full mock will be held in the CBT Exam Hall from 9:00 AM to 12:00 PM. Report by 8:30 AM with your ID card. Online students can attempt from the Online Tests section.', category: 'Exam', date: '2026-11-30', author: 'Exam Cell', read: false, pinned: true },
  { id: 'N-02', title: 'Fee instalment 4 due on 15 December', body: 'The fourth instalment for 2025–27 batches is due on 15 December. Pay from My Fees using UPI, card or net banking to avoid a late fee.', category: 'Important', date: '2026-11-29', author: 'Accounts Office', read: false, pinned: true },
  { id: 'N-03', title: 'New batch: JEE Main Crash Course 2027 starts 7 December', body: 'A 4-month high-yield revision programme for Class 12 and droppers. Existing students get priority seats. Enquire at the front office.', category: 'Course', date: '2026-11-28', author: 'Academic Office', read: false },
  { id: 'N-04', title: 'Holiday on 25 December — Christmas', body: 'The academy will remain closed on 25 December. Recorded lectures will be available in Study Materials for that day.', category: 'Holiday', date: '2026-11-27', author: 'Administration', read: true },
  { id: 'N-05', title: 'Mock #18 results published', body: 'Results and detailed solutions for Mock #18 are live. Top 20 rank holders will be felicitated at the Sunday mentoring session.', category: 'Exam', date: '2026-11-29', author: 'Exam Cell', read: true },
  { id: 'N-06', title: 'Parent–teacher meeting on 13 December', body: 'Quarterly progress reviews for Warrior and Achiever batches. Slots will be shared with parents over SMS.', category: 'Academy', date: '2026-11-24', author: 'Administration', read: true },
  { id: 'N-07', title: 'Library timings extended during exam season', body: 'From 1 December the study library will stay open until 10:00 PM on weekdays.', category: 'Academy', date: '2026-11-22', author: 'Administration', read: true },
  { id: 'N-08', title: 'Sankranti break: 13 – 16 January', body: 'Classes will pause for Sankranti. Online tests will remain available during the break.', category: 'Holiday', date: '2026-11-20', author: 'Administration', read: true },
]

// ── Fees (logged-in student) ─────────────────────────────────
export const feeInstalments = [
  { id: 'I-0', label: 'Registration', amount: 10000, due: '2025-04-12', status: 'Paid' },
  { id: 'I-1', label: 'Instalment 1', amount: 35000, due: '2025-05-05', status: 'Paid' },
  { id: 'I-2', label: 'Instalment 2', amount: 30000, due: '2025-11-15', status: 'Paid' },
  { id: 'I-3', label: 'Instalment 3', amount: 30000, due: '2026-05-10', status: 'Paid' },
  { id: 'I-4', label: 'Instalment 4', amount: 40000, due: '2026-12-15', status: 'Due' },
]

export const feePayments = [
  { id: 'P-05', txn: 'TXN2605080931', receipt: 'WCA-RC-2026-0418', date: '2026-05-08', amount: 30000, mode: 'UPI', label: 'Instalment 3', status: 'Success' },
  { id: 'P-04', txn: 'TXN2605071744', receipt: '—', date: '2026-05-07', amount: 30000, mode: 'UPI', label: 'Instalment 3', status: 'Failed' },
  { id: 'P-03', txn: 'TXN2511101205', receipt: 'WCA-RC-2025-1176', date: '2025-11-10', amount: 30000, mode: 'Net Banking', label: 'Instalment 2', status: 'Success' },
  { id: 'P-02', txn: 'TXN2505051032', receipt: 'WCA-RC-2025-0362', date: '2025-05-05', amount: 35000, mode: 'Debit Card', label: 'Instalment 1', status: 'Success' },
  { id: 'P-01', txn: 'TXN2504121118', receipt: 'WCA-RC-2025-0141', date: '2025-04-12', amount: 10000, mode: 'Cash', label: 'Registration', status: 'Success' },
]

// ── Admin: fee ledger per student ────────────────────────────
export const feeLedger = [
  { studentId: 'WCA-26-0142', name: 'Aarav Sharma', course: 'JEE Main + Advanced — Warrior Batch', total: 145000, paid: 105000, due: '2026-12-15' },
  { studentId: 'WCA-26-0187', name: 'Sneha Reddy', course: 'NEET UG — Achiever Batch', total: 135000, paid: 45000, due: '2027-01-10' },
  { studentId: 'WCA-26-0186', name: 'Mohammed Faizan', course: 'JEE Main Crash Course 2027', total: 35000, paid: 35000, due: '—' },
  { studentId: 'WCA-26-0185', name: 'Ishita Verma', course: 'Young Warriors Foundation', total: 60000, paid: 20000, due: '2026-12-20' },
  { studentId: 'WCA-26-0184', name: 'Rohan Gupta', course: 'JEE Main + Advanced — Warrior Batch', total: 145000, paid: 10000, due: '2026-11-28' },
  { studentId: 'WCA-26-0183', name: 'Ananya Krishnan', course: 'NEET Repeaters — Phoenix Batch', total: 95000, paid: 95000, due: '—' },
  { studentId: 'WCA-26-0176', name: 'Karthik Nair', course: 'JEE Main + Advanced — Warrior Batch', total: 145000, paid: 145000, due: '—' },
  { studentId: 'WCA-26-0171', name: 'Priyanka Das', course: 'NEET UG — Achiever Batch', total: 135000, paid: 95000, due: '2026-12-15' },
  { studentId: 'WCA-26-0158', name: 'Meera Joshi', course: 'Young Warriors Foundation', total: 60000, paid: 40000, due: '2026-11-25' },
  { studentId: 'WCA-26-0151', name: 'Vivek Chandra', course: 'NEET Repeaters — Phoenix Batch', total: 95000, paid: 30000, due: '2026-10-30' },
]

export const recentPayments = [
  { id: 'RP-1', name: 'Sneha Reddy', amount: 45000, mode: 'UPI', date: '2026-11-30T10:24:00', txn: 'TXN2611301024' },
  { id: 'RP-2', name: 'Mohammed Faizan', amount: 35000, mode: 'Net Banking', date: '2026-11-29T16:02:00', txn: 'TXN2611291602' },
  { id: 'RP-3', name: 'Ishita Verma', amount: 20000, mode: 'Debit Card', date: '2026-11-28T11:45:00', txn: 'TXN2611281145' },
  { id: 'RP-4', name: 'Priyanka Das', amount: 40000, mode: 'UPI', date: '2026-11-27T09:12:00', txn: 'TXN2611270912' },
  { id: 'RP-5', name: 'Ananya Krishnan', amount: 47500, mode: 'Cheque', date: '2026-11-25T14:30:00', txn: 'CHQ-004127' },
]

// ── Charts ───────────────────────────────────────────────────
export const enrollmentTrend = [
  { month: 'Jun', students: 96, revenue: 8.4 },
  { month: 'Jul', students: 74, revenue: 6.9 },
  { month: 'Aug', students: 58, revenue: 5.2 },
  { month: 'Sep', students: 63, revenue: 5.8 },
  { month: 'Oct', students: 81, revenue: 7.6 },
  { month: 'Nov', students: 118, revenue: 10.9 },
]

export const weeklyStudy = [
  { day: 'Mon', hours: 6.5 }, { day: 'Tue', hours: 7.2 }, { day: 'Wed', hours: 5.8 },
  { day: 'Thu', hours: 7.9 }, { day: 'Fri', hours: 6.1 }, { day: 'Sat', hours: 8.4 }, { day: 'Sun', hours: 4.6 },
]

export const scoreTrend = [
  { test: 'Mock 14', Physics: 62, Chemistry: 58, Mathematics: 66 },
  { test: 'Mock 15', Physics: 66, Chemistry: 61, Mathematics: 64 },
  { test: 'Mock 16', Physics: 70, Chemistry: 63, Mathematics: 71 },
  { test: 'Mock 17', Physics: 68, Chemistry: 69, Mathematics: 74 },
  { test: 'Mock 18', Physics: 76, Chemistry: 68, Mathematics: 70 },
]

export const subjectPerformance = [
  { subject: 'Physics', average: 71, top: 96 },
  { subject: 'Chemistry', average: 66, top: 94 },
  { subject: 'Mathematics', average: 64, top: 98 },
  { subject: 'Biology', average: 74, top: 97 },
]

export const attendanceTrend = [
  { week: 'W1', attendance: 91 }, { week: 'W2', attendance: 89 }, { week: 'W3', attendance: 93 },
  { week: 'W4', attendance: 90 }, { week: 'W5', attendance: 94 }, { week: 'W6', attendance: 92 },
  { week: 'W7', attendance: 88 }, { week: 'W8', attendance: 93 },
]

export const revenueByCourse = [
  { name: 'JEE Warrior', value: 41.2 },
  { name: 'NEET Achiever', value: 33.6 },
  { name: 'NEET Phoenix', value: 11.4 },
  { name: 'Foundation', value: 10.8 },
  { name: 'Crash / Others', value: 7.9 },
]

// ── Landing page content ─────────────────────────────────────
export const landingStats = [
  { value: 1655, suffix: '+', label: 'Students trained' },
  { value: 312, suffix: '', label: 'JEE Advanced qualifiers' },
  { value: 268, suffix: '', label: 'NEET 600+ scorers' },
  { value: 94, suffix: '%', label: 'Average attendance' },
]

export const testimonials = [
  { name: 'Nikhil Varma', result: 'JEE Advanced 2026 · AIR 1,482', course: 'Warrior Batch 2024–26', quote: 'The weekly mocks and the error-log mentoring changed how I prepared. By the final month I knew exactly which chapters were costing me marks.' },
  { name: 'Sahithi Reddy', result: 'NEET UG 2026 · 661 / 720', course: 'Achiever Batch 2024–26', quote: 'Line-by-line NCERT Biology classes and the doubt chat with teachers at night made the difference. I never felt stuck for long.' },
  { name: 'Arjun Prakash', result: 'JEE Main 2026 · 99.62 percentile', course: 'Crash Course 2026', quote: 'Four months, a clear plan, and daily practice sheets. The app kept my timetable, tests and notes in one place so I could just focus.' },
  { name: 'Fathima Zehra', result: 'NEET UG 2026 · 642 / 720', course: 'Phoenix Repeaters 2025–26', quote: 'As a repeater I needed discipline more than content. The supervised study hours and fortnightly grand tests gave me that.' },
]

export const faqs = [
  { q: 'Which courses does Warrior’s Choice Academy offer?', a: 'We run two-year integrated programmes for JEE Main + Advanced and NEET UG, a one-year NEET repeaters batch, a JEE Main crash course, EAPCET fast track, and a foundation programme for Classes 9–10.' },
  { q: 'Are classes offline, online or both?', a: 'Most batches are hybrid: you can attend in our Madhapur classrooms or join the same class live from the app. Every class is recorded and added to Study Materials.' },
  { q: 'How are tests conducted?', a: 'Chapter tests, unit tests and full-length mocks run on our computer-based test platform in the JEE/NEET pattern, with instant scores, all-India rank and detailed solutions.' },
  { q: 'Can I pay fees in instalments?', a: 'Yes. Two-year programmes can be paid in up to five instalments through UPI, card, net banking or at the accounts office. Receipts are available instantly in the student portal.' },
  { q: 'How do I clear doubts outside class hours?', a: 'Use Live Chat in the student portal to message your subject teachers, or join the scheduled doubt clinics on Saturdays.' },
  { q: 'Is there a scholarship test?', a: 'Our Warrior Scholarship Test (WST) runs every quarter. Scholarships of up to 90% are awarded on merit.' },
]
