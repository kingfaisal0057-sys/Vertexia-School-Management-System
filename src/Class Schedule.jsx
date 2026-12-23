import { useNavigate } from 'react-router-dom';
import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  UserPlus,
  Users,
  UserCheck,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  Wallet,
  Landmark,
  Briefcase,
  BarChart3,
  Award,
  Library,
  Bus,
  Package,
  Settings,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  Menu,
  X,
  Search,
  Bell,
  HelpCircle,
  MoreVertical,
  Building2,
  CheckCircle2,
  AlertTriangle,
  Upload,
  Printer,
  Plus,
  Calendar,
  Clock,
  Calculator,
  FlaskConical,
  Globe,
  Monitor,
  Palette,
  Coffee,
  Trash2,
  SlidersHorizontal,
} from 'lucide-react';

// Sidebar navigation (Communication completely omitted; Reports & Certificates preserved)
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, hasSub: false },
  { id: 'admissions', label: 'Admissions', icon: UserPlus, hasSub: false },
  { id: 'students', label: 'Students', icon: Users, hasSub: false },
  { id: 'parents', label: 'Parents & Guardians', icon: UserCheck, hasSub: false },
  {
    id: 'academics',
    label: 'Academics',
    icon: BookOpen,
    hasSub: true,
    subItems: [
      { id: 'classes', label: 'Classes & Sections' },
      { id: 'subjects', label: 'Subjects' },
      { id: 'schedule', label: 'Class Schedule' },
      { id: 'planner', label: 'Course Planner' },
    ],
  },
  { id: 'attendance', label: 'Attendance', icon: CalendarCheck, hasSub: false },
  { id: 'examinations', label: 'Examinations', icon: ClipboardList, hasSub: false },
  { id: 'fee-management', label: 'Fee Management', icon: Wallet, hasSub: true },
  { id: 'accounts', label: 'Accounts & Finance', icon: Landmark, hasSub: true },
  { id: 'staff', label: 'Staff & Payroll', icon: Briefcase, hasSub: true },
  { id: 'reports', label: 'Reports', icon: BarChart3, hasSub: true },
  { id: 'certificates', label: 'Certificates', icon: Award, hasSub: true },
  { id: 'library', label: 'Library', icon: Library, hasSub: false },
  { id: 'transport', label: 'Transport', icon: Bus, hasSub: false },
  { id: 'inventory', label: 'Inventory', icon: Package, hasSub: false },
  { id: 'settings', label: 'Settings', icon: Settings, hasSub: false },
];

const CAMPUSES = ['Main Campus', 'North Campus', 'Gulshan Campus'];
const GRADES = Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`);
const SECTIONS = ['A', 'B', 'C'];
const SESSIONS = ['2025 - 2026', '2026 - 2027 (Current)', '2027 - 2028'];
const ALL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// Subject metadata with soft color-coded styles matching the screenshot
const SUBJECT_META = {
  English: {
    defaultTeacher: 'Mrs. Ayesha Khan',
    cardClass: 'bg-blue-50/90 border-blue-200/80 hover:border-blue-300',
    iconBg: 'bg-blue-100/80 text-blue-700',
    titleClass: 'text-blue-950',
    teacherClass: 'text-blue-700/80',
    type: 'icon',
    icon: BookOpen,
  },
  Mathematics: {
    defaultTeacher: 'Mr. Imran Malik',
    cardClass: 'bg-purple-50/90 border-purple-200/80 hover:border-purple-300',
    iconBg: 'bg-purple-100/80 text-purple-700',
    titleClass: 'text-purple-950',
    teacherClass: 'text-purple-700/80',
    type: 'icon',
    icon: Calculator,
  },
  Science: {
    defaultTeacher: 'Mr. Bilal Ahmed',
    cardClass: 'bg-emerald-50/90 border-emerald-200/80 hover:border-emerald-300',
    iconBg: 'bg-emerald-100/80 text-emerald-700',
    titleClass: 'text-emerald-950',
    teacherClass: 'text-emerald-700/80',
    type: 'icon',
    icon: FlaskConical,
  },
  Urdu: {
    defaultTeacher: 'Mr. Farhan Waqar',
    cardClass: 'bg-amber-50/90 border-amber-200/80 hover:border-amber-300',
    iconBg: 'bg-amber-100/90 text-amber-800',
    titleClass: 'text-amber-950',
    teacherClass: 'text-amber-800/80',
    type: 'urdu',
  },
  'Social Studies': {
    defaultTeacher: 'Mrs. Nadia Hussain',
    cardClass: 'bg-cyan-50/90 border-cyan-200/80 hover:border-cyan-300',
    iconBg: 'bg-cyan-100/80 text-cyan-700',
    titleClass: 'text-cyan-950',
    teacherClass: 'text-cyan-700/80',
    type: 'icon',
    icon: Globe,
  },
  'Computer Studies': {
    defaultTeacher: 'Mr. Zeeshan Ali',
    cardClass: 'bg-sky-50/90 border-sky-200/80 hover:border-sky-300',
    iconBg: 'bg-sky-100/80 text-sky-700',
    titleClass: 'text-sky-950',
    teacherClass: 'text-sky-700/80',
    type: 'icon',
    icon: Monitor,
  },
  'Arts & Craft': {
    defaultTeacher: 'Mrs. Saba Tariq',
    cardClass: 'bg-orange-50/90 border-orange-200/80 hover:border-orange-300',
    iconBg: 'bg-orange-100/80 text-orange-700',
    titleClass: 'text-orange-950',
    teacherClass: 'text-orange-700/80',
    type: 'icon',
    icon: Palette,
  },
};

const SUBJECT_NAMES = Object.keys(SUBJECT_META);
const TEACHERS = [
  'Mrs. Ayesha Khan',
  'Mr. Imran Malik',
  'Mr. Bilal Ahmed',
  'Mr. Farhan Waqar',
  'Mrs. Nadia Hussain',
  'Mr. Zeeshan Ali',
  'Mrs. Saba Tariq',
  'Miss Hina Farooq',
  'Mr. Salman Khan',
  'Miss Maria Iqbal',
];

// Default timetable slots including Short Break
const INITIAL_TIMINGS = [
  { id: 'p1', label: '08:00 AM - 08:45 AM', duration: '45 min', isBreak: false },
  { id: 'p2', label: '08:45 AM - 09:30 AM', duration: '45 min', isBreak: false },
  { id: 'break', label: '09:30 AM - 09:45 AM', duration: '15 min', isBreak: true, breakName: 'Short Break' },
  { id: 'p3', label: '09:45 AM - 10:30 AM', duration: '45 min', isBreak: false },
  { id: 'p4', label: '10:30 AM - 11:15 AM', duration: '45 min', isBreak: false },
  { id: 'p5', label: '11:15 AM - 12:00 PM', duration: '45 min', isBreak: false },
];

// Exact default schedule for Grade 3 - Section A matching the screenshot
const GRADE_3_A_SCHEDULE = {
  p1: {
    Monday: { subject: 'English', teacher: 'Mrs. Ayesha Khan' },
    Tuesday: { subject: 'Mathematics', teacher: 'Mr. Imran Malik' },
    Wednesday: { subject: 'English', teacher: 'Mrs. Ayesha Khan' },
    Thursday: { subject: 'Science', teacher: 'Mr. Bilal Ahmed' },
    Friday: { subject: 'English', teacher: 'Mrs. Ayesha Khan' },
    Saturday: { subject: 'Arts & Craft', teacher: 'Mrs. Saba Tariq' },
  },
  p2: {
    Monday: { subject: 'Mathematics', teacher: 'Mr. Imran Malik' },
    Tuesday: { subject: 'English', teacher: 'Mrs. Ayesha Khan' },
    Wednesday: { subject: 'Mathematics', teacher: 'Mr. Imran Malik' },
    Thursday: { subject: 'Urdu', teacher: 'Mr. Farhan Waqar' },
    Friday: { subject: 'Mathematics', teacher: 'Mr. Imran Malik' },
    Saturday: { subject: 'Computer Studies', teacher: 'Mr. Zeeshan Ali' },
  },
  p3: {
    Monday: { subject: 'Science', teacher: 'Mr. Bilal Ahmed' },
    Tuesday: { subject: 'Urdu', teacher: 'Mr. Farhan Waqar' },
    Wednesday: { subject: 'Science', teacher: 'Mr. Bilal Ahmed' },
    Thursday: { subject: 'Mathematics', teacher: 'Mr. Imran Malik' },
    Friday: { subject: 'Science', teacher: 'Mr. Bilal Ahmed' },
    Saturday: { subject: 'English', teacher: 'Mrs. Ayesha Khan' },
  },
  p4: {
    Monday: { subject: 'Social Studies', teacher: 'Mrs. Nadia Hussain' },
    Tuesday: { subject: 'Computer Studies', teacher: 'Mr. Zeeshan Ali' },
    Wednesday: { subject: 'Social Studies', teacher: 'Mrs. Nadia Hussain' },
    Thursday: { subject: 'Computer Studies', teacher: 'Mr. Zeeshan Ali' },
    Friday: { subject: 'Arts & Craft', teacher: 'Mrs. Saba Tariq' },
    Saturday: { subject: 'Mathematics', teacher: 'Mr. Imran Malik' },
  },
  p5: {
    Monday: { subject: 'Urdu', teacher: 'Mr. Farhan Waqar' },
    Tuesday: { subject: 'Science', teacher: 'Mr. Bilal Ahmed' },
    Wednesday: { subject: 'Arts & Craft', teacher: 'Mrs. Saba Tariq' },
    Thursday: { subject: 'Social Studies', teacher: 'Mrs. Nadia Hussain' },
    Friday: { subject: 'Computer Studies', teacher: 'Mr. Zeeshan Ali' },
    Saturday: { subject: 'Social Studies', teacher: 'Mrs. Nadia Hussain' },
  },
};

// Generate varied realistic schedule for other class/section pairs
function generateClassSchedule(grade, section) {
  if (grade === 'Grade 3' && section === 'A') {
    return JSON.parse(JSON.stringify(GRADE_3_A_SCHEDULE));
  }
  const gNum = Number(grade.replace('Grade ', ''));
  const sOffset = section.charCodeAt(0) - 65;
  const seed = gNum * 3 + sOffset;
  const grid = {};
  const periodIds = ['p1', 'p2', 'p3', 'p4', 'p5'];
  periodIds.forEach((pid, pIdx) => {
    grid[pid] = {};
    ALL_DAYS.forEach((day, dIdx) => {
      const subj = SUBJECT_NAMES[(seed + pIdx * 2 + dIdx) % SUBJECT_NAMES.length];
      grid[pid][day] = {
        subject: subj,
        teacher: SUBJECT_META[subj].defaultTeacher,
      };
    });
  });
  return grid;
}

const formatWorkingDaysLabel = (daysObj) => {
  const active = ALL_DAYS.filter((d) => daysObj[d]);
  if (active.length === 0) return 'None';
  if (
    active.length === 5 &&
    !daysObj.Saturday &&
    daysObj.Monday &&
    daysObj.Tuesday &&
    daysObj.Wednesday &&
    daysObj.Thursday &&
    daysObj.Friday
  ) {
    return 'Mon - Fri';
  }
  if (active.length === 6) return 'Mon - Sat';
  return `${active.length} Days`;
};

export default function App() {
  const navigate = useNavigate();
  // Layout & sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [academicsMenuOpen, setAcademicsMenuOpen] = useState(true);
  const [selectedCampus, setSelectedCampus] = useState('Main Campus');
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  // Filter & timetable state
  const [selectedClass, setSelectedClass] = useState('Grade 3');
  const [selectedSection, setSelectedSection] = useState('A');
  const [sessionIndex, setSessionIndex] = useState(1); // '2026 - 2027 (Current)'
  const [globalSearch, setGlobalSearch] = useState('');

  // Timings, working days, and schedules map
  const [timings, setTimings] = useState(INITIAL_TIMINGS);
  const [workingDays, setWorkingDays] = useState({
    Monday: true,
    Tuesday: true,
    Wednesday: true,
    Thursday: true,
    Friday: true,
    Saturday: false,
  });
  const [schedulesMap, setSchedulesMap] = useState(() => ({
    'Grade 3-A': JSON.parse(JSON.stringify(GRADE_3_A_SCHEDULE)),
  }));

  // Modals state
  const [editCellModal, setEditCellModal] = useState(null); // { periodId, day, subject, teacher }
  const [confirmRemovePeriod, setConfirmRemovePeriod] = useState(false);

  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [createForm, setCreateForm] = useState({
    grade: 'Grade 3',
    section: 'A',
    day: 'Monday',
    periodId: 'p1',
    subject: 'English',
    teacher: 'Mrs. Ayesha Khan',
  });
  const [createError, setCreateError] = useState('');

  const [timingsModalOpen, setTimingsModalOpen] = useState(false);
  const [draftTimings, setDraftTimings] = useState(INITIAL_TIMINGS);

  const [daysModalOpen, setDaysModalOpen] = useState(false);
  const [draftDays, setDraftDays] = useState(workingDays);

  // Toast notifications
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const currentKey = `${selectedClass}-${selectedSection}`;
  const currentSchedule = useMemo(() => {
    if (schedulesMap[currentKey]) return schedulesMap[currentKey];
    return generateClassSchedule(selectedClass, selectedSection);
  }, [schedulesMap, currentKey, selectedClass, selectedSection]);

  const activeDays = useMemo(() => ALL_DAYS.filter((d) => workingDays[d]), [workingDays]);
  const workingDaysLabel = useMemo(() => formatWorkingDaysLabel(workingDays), [workingDays]);

  const searchQuery = globalSearch.trim().toLowerCase();

  // Open Edit Period modal
  const openEditCell = (periodId, day) => {
    const existing = currentSchedule?.[periodId]?.[day];
    setEditCellModal({
      periodId,
      day,
      subject: existing?.subject || 'English',
      teacher: existing?.teacher || SUBJECT_META.English.defaultTeacher,
      hasExisting: Boolean(existing),
    });
    setConfirmRemovePeriod(false);
  };

  // Save Edit Period
  const handleSavePeriod = (e) => {
    e.preventDefault();
    if (!editCellModal) return;
    const { periodId, day, subject, teacher } = editCellModal;
    setSchedulesMap((prev) => {
      const base = prev[currentKey]
        ? JSON.parse(JSON.stringify(prev[currentKey]))
        : generateClassSchedule(selectedClass, selectedSection);
      if (!base[periodId]) base[periodId] = {};
      base[periodId][day] = { subject, teacher };
      return { ...prev, [currentKey]: base };
    });
    setEditCellModal(null);
    showToast(`Updated ${day} period for ${selectedClass} - ${selectedSection}.`);
  };

  // Remove Period after confirmation
  const handleRemovePeriod = () => {
    if (!editCellModal) return;
    const { periodId, day } = editCellModal;
    setSchedulesMap((prev) => {
      const base = prev[currentKey]
        ? JSON.parse(JSON.stringify(prev[currentKey]))
        : generateClassSchedule(selectedClass, selectedSection);
      if (base[periodId]) {
        delete base[periodId][day];
      }
      return { ...prev, [currentKey]: base };
    });
    setConfirmRemovePeriod(false);
    setEditCellModal(null);
    showToast(`Removed ${day} period from ${selectedClass} - ${selectedSection}.`);
  };

  // Create Schedule modal submit
  const handleCreateSchedule = (e) => {
    e.preventDefault();
    if (!createForm.subject || !createForm.teacher.trim()) {
      setCreateError('Please select a subject and teacher.');
      return;
    }
    const targetKey = `${createForm.grade}-${createForm.section}`;
    setSchedulesMap((prev) => {
      const base = prev[targetKey]
        ? JSON.parse(JSON.stringify(prev[targetKey]))
        : generateClassSchedule(createForm.grade, createForm.section);
      if (!base[createForm.periodId]) base[createForm.periodId] = {};
      base[createForm.periodId][createForm.day] = {
        subject: createForm.subject,
        teacher: createForm.teacher.trim(),
      };
      return { ...prev, [targetKey]: base };
    });
    setSelectedClass(createForm.grade);
    setSelectedSection(createForm.section);
    setCreateModalOpen(false);
    setCreateError('');
    showToast(`Assigned ${createForm.subject} to ${createForm.grade} - ${createForm.section} (${createForm.day}).`);
  };

  // Save Edit Timings
  const handleSaveTimings = (e) => {
    e.preventDefault();
    setTimings(draftTimings);
    setTimingsModalOpen(false);
    showToast('Class timings updated.');
  };

  // Save Manage Days
  const handleSaveDays = () => {
    const anyActive = ALL_DAYS.some((d) => draftDays[d]);
    if (!anyActive) {
      showToast('At least one working day must be active.', 'error');
      return;
    }
    setWorkingDays(draftDays);
    setDaysModalOpen(false);
    showToast(`Working days updated to ${formatWorkingDaysLabel(draftDays)}.`);
  };

  // Export CSV
  const handleExportCsv = () => {
    const headers = ['Time', 'Duration', ...activeDays];
    const rows = timings.map((slot) => {
      if (slot.isBreak) {
        return [
          `"${slot.label}"`,
          `"${slot.duration}"`,
          ...activeDays.map(() => `"${slot.breakName || 'Short Break'}"`),
        ].join(',');
      }
      return [
        `"${slot.label}"`,
        `"${slot.duration}"`,
        ...activeDays.map((day) => {
          const entry = currentSchedule?.[slot.id]?.[day];
          return entry ? `"${entry.subject} - ${entry.teacher}"` : '""';
        }),
      ].join(',');
    });
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vertexia_schedule_${selectedClass.replace(/\s+/g, '_')}_${selectedSection}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Exported ${selectedClass} - ${selectedSection} timetable to CSV.`);
  };

  // Print timetable
  const handlePrint = () => {
    showToast('Opening print preview...');
    if (typeof window !== 'undefined' && window.print) {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex font-sans antialiased">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Dark Slate Sidebar (#0F172A) — Permanently visible on desktop */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0F172A] text-slate-300 flex flex-col shrink-0 transition-all duration-200 ease-in-out print:hidden ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } ${
          desktopSidebarOpen
            ? 'lg:static lg:translate-x-0 lg:w-64 lg:flex'
            : 'lg:static lg:translate-x-0 lg:w-0 lg:overflow-hidden'
        }`}
      >
        {/* VERTEXIA Brand Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#0D9488] flex items-center justify-center shadow-md shadow-teal-950/40">
              <span className="text-white font-black text-xl leading-none">V</span>
            </div>
            <div>
              <div className="text-white font-bold tracking-wide text-sm leading-tight">VERTEXIA</div>
              <div className="text-[10px] text-slate-400 leading-tight mt-0.5">
                School Management System
              </div>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Campus Selector Dropdown */}
        <div className="px-4 py-3 border-b border-slate-800/80 relative">
          <button
            onClick={() => setCampusMenuOpen((o) => !o)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-md bg-teal-500/15 text-teal-400 flex items-center justify-center shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">The City School</div>
                <div className="text-[11px] text-slate-400 truncate">{selectedCampus}</div>
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                campusMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {campusMenuOpen && (
            <div className="absolute left-4 right-4 top-full mt-1 bg-slate-800 border border-slate-700 rounded-lg shadow-xl overflow-hidden z-20">
              {CAMPUSES.map((campus) => (
                <button
                  key={campus}
                  onClick={() => {
                    setSelectedCampus(campus);
                    setCampusMenuOpen(false);
                    showToast(`Switched campus to ${campus}.`);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs transition-colors flex items-center justify-between cursor-pointer ${
                    selectedCampus === campus
                      ? 'bg-[#0D9488]/20 text-teal-300 font-medium'
                      : 'text-slate-300 hover:bg-slate-700/70'
                  }`}
                >
                  <span>{campus}</span>
                  {selectedCampus === campus && <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Navigation Menu with Expanded Academics > Class Schedule */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            if (item.id === 'academics') {
              return (
                <div key={item.id} className="space-y-0.5">
                  <button
                    onClick={() => setAcademicsMenuOpen((o) => !o)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-semibold bg-[#0D9488] text-white shadow-sm cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon className="w-4 h-4 shrink-0 text-white" />
                      <span className="truncate">{item.label}</span>
                    </div>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-teal-100 transition-transform ${
                        academicsMenuOpen ? '' : '-rotate-90'
                      }`}
                    />
                  </button>
                  {academicsMenuOpen && (
                    <div className="ml-5 pl-3 border-l border-slate-700/80 py-1 space-y-0.5">
                      {item.subItems.map((sub) => {
                        const isActiveSub = sub.id === 'schedule';
                        return (
                          <button
                            key={sub.id}
                            onClick={() => {
  setSidebarOpen(false);

  if (sub.id === 'classes') {
    navigate('/classes');
  } else if (sub.id === 'subjects') {
    navigate('/subjects');
  } else if (sub.id === 'schedule') {
    navigate('/class-schedule');
  } else if (sub.id === 'planner') {
    navigate('/course-planner');
  }
}}
                            className={`w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                              isActiveSub
                                ? 'bg-teal-500/20 text-teal-300 font-semibold'
                                : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                isActiveSub ? 'bg-[#0D9488]' : 'bg-slate-600'
                              }`}
                            />
                            <span className="truncate">{sub.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => {
  setSidebarOpen(false);

  if (item.id === 'dashboard') {
    navigate('/');
  } else if (item.id === 'admissions') {
    navigate('/admissions');
  } else if (item.id === 'students') {
    navigate('/students');
  } else if (item.id === 'parents') {
    navigate('/parents');
  } else {
    showToast(`${item.label} module selected.`);
  }
}}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium text-slate-300 hover:bg-slate-800/80 hover:text-white transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0 text-slate-400" />
                  <span className="truncate">{item.label}</span>
                </div>
                {item.hasSub && <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-500" />}
              </button>
            );
          })}
        </nav>

        {/* Bottom Profile Card */}
        <div className="p-3 border-t border-slate-800/80">
          <div className="flex items-center justify-between px-2 py-2 rounded-lg hover:bg-slate-800/60 transition-colors cursor-pointer">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#0D9488] text-white text-xs font-bold flex items-center justify-center shrink-0">
                AD
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">Administrator</div>
                <div className="text-[11px] text-slate-400 truncate">School Admin</div>
              </div>
            </div>
            <MoreVertical className="w-4 h-4 text-slate-400 shrink-0" />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-4 print:hidden">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => {
                if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
                  setDesktopSidebarOpen((o) => !o);
                } else {
                  setSidebarOpen((o) => !o);
                }
              }}
              className="p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
              aria-label="Toggle sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap">
              <span className="hover:text-slate-700 cursor-pointer">Home</span>
              <span className="text-slate-300">/</span>
              <span className="hover:text-slate-700 cursor-pointer">Academics</span>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">Class Schedule</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3.5 flex-1 justify-end max-w-2xl">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search students, classes, subjects..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
              />
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifOpen((o) => !o);
                  setProfileMenuOpen(false);
                }}
                className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  3
                </span>
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-[#E2E8F0] rounded-xl shadow-xl z-40 overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#0F172A]">Notifications</span>
                    <button
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-[#0D9488] font-medium cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 text-xs">
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Timetable Updated</p>
                      <p className="text-slate-500 mt-0.5">Grade 3 – A schedule synced for this term.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Teacher Substitution</p>
                      <p className="text-slate-500 mt-0.5">Mr. Bilal Ahmed assigned to Science lab.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Break Duration Confirmed</p>
                      <p className="text-slate-500 mt-0.5">Short Break set at 09:30 AM – 09:45 AM.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => showToast('Click any timetable cell to edit a period.')}
              className="hidden sm:inline-flex p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label="Help"
            >
              <HelpCircle className="w-5 h-5" />
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileMenuOpen((o) => !o);
                  setNotifOpen(false);
                }}
                className="hidden md:flex items-center gap-2 pl-2 border-l border-[#E2E8F0] cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-[#0D9488] text-white text-xs font-bold flex items-center justify-center">
                  AD
                </div>
                <span className="text-sm font-medium text-[#0F172A]">Administrator</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>
              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-[#E2E8F0] rounded-xl shadow-xl z-40 py-1 text-xs">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <div className="font-semibold text-[#0F172A]">Administrator</div>
                    <div className="text-slate-500">{selectedCampus}</div>
                  </div>
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      showToast('Account settings opened.');
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-slate-50 text-slate-700 cursor-pointer"
                  >
                    Account Settings
                  </button>
                  <button
                    onClick={() => {
                      setProfileMenuOpen(false);
                      showToast('Signed out (mock).');
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-rose-50 text-rose-600 cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1600px] w-full mx-auto space-y-5">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Class Schedule</h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Create and manage class timetables, assign subjects and teachers, and set class timings.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 print:hidden">
              <button
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg shadow-2xs transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4 text-slate-600" />
                <span>Export</span>
              </button>
              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg shadow-2xs transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-slate-600" />
                <span>Print</span>
              </button>
              <button
                onClick={() => {
                  setCreateForm({
                    grade: selectedClass,
                    section: selectedSection,
                    day: activeDays[0] || 'Monday',
                    periodId: 'p1',
                    subject: 'English',
                    teacher: SUBJECT_META.English.defaultTeacher,
                  });
                  setCreateError('');
                  setCreateModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create Schedule</span>
              </button>
            </div>
          </div>

          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Total Classes</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">12</div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Total Subjects</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">48</div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Assigned Teachers</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">36</div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Working Days</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {workingDaysLabel}
                </div>
              </div>
            </div>
          </div>

          {/* Filter & Control Bar */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs p-4 flex flex-col xl:flex-row xl:items-end xl:justify-between gap-4">
            <div className="flex flex-wrap items-end gap-3">
              <div className="min-w-[140px]">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Class</label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] font-medium focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  {GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-[110px]">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Section
                </label>
                <select
                  value={selectedSection}
                  onChange={(e) => setSelectedSection(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] font-medium focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  {SECTIONS.map((sec) => (
                    <option key={sec} value={sec}>
                      {sec}
                    </option>
                  ))}
                </select>
              </div>

              {/* Academic Session Stepper */}
              <div className="flex items-center border border-[#E2E8F0] rounded-lg overflow-hidden bg-white h-[38px]">
                <button
                  onClick={() => setSessionIndex((i) => Math.max(0, i - 1))}
                  disabled={sessionIndex === 0}
                  className="px-2.5 h-full hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed border-r border-[#E2E8F0] cursor-pointer"
                  aria-label="Previous academic session"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="px-3.5 text-sm font-medium text-[#0F172A] flex items-center gap-2 whitespace-nowrap">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>{SESSIONS[sessionIndex]}</span>
                </div>
                <button
                  onClick={() => setSessionIndex((i) => Math.min(SESSIONS.length - 1, i + 1))}
                  disabled={sessionIndex === SESSIONS.length - 1}
                  className="px-2.5 h-full hover:bg-slate-50 text-slate-600 disabled:opacity-40 disabled:cursor-not-allowed border-l border-[#E2E8F0] cursor-pointer"
                  aria-label="Next academic session"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 print:hidden">
              <button
                onClick={() => {
                  setDraftTimings(timings.map((t) => ({ ...t })));
                  setTimingsModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
              >
                <Clock className="w-4 h-4 text-slate-500" />
                <span>Edit Timings</span>
              </button>
              <button
                onClick={() => {
                  setDraftDays({ ...workingDays });
                  setDaysModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4 text-slate-500" />
                <span>Manage Days</span>
              </button>
            </div>
          </div>

          {/* Weekly Timetable Grid */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse min-w-[920px] table-fixed">
                <thead>
                  <tr className="bg-slate-50/90 border-b border-[#E2E8F0]">
                    <th className="py-3.5 px-4 text-left text-xs font-semibold text-slate-600 w-[165px]">
                      Time
                    </th>
                    {activeDays.map((day) => (
                      <th
                        key={day}
                        className="py-3.5 px-3 text-center text-xs font-semibold text-[#0F172A]"
                      >
                        {day}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]/80">
                  {timings.map((slot) => {
                    if (slot.isBreak) {
                      return (
                        <tr key={slot.id} className="bg-white">
                          <td className="py-3 px-4 align-middle border-r border-[#E2E8F0]/60">
                            <div className="text-xs font-semibold text-[#0F172A]">{slot.label}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">({slot.duration})</div>
                          </td>
                          <td colSpan={activeDays.length} className="p-2.5">
                            <div className="w-full rounded-lg bg-emerald-50/90 border border-emerald-200/70 py-2.5 px-4 flex items-center justify-center gap-2 text-emerald-800 font-semibold text-sm">
                              <Coffee className="w-4 h-4 text-emerald-600" />
                              <span>{slot.breakName || 'Short Break'}</span>
                            </div>
                          </td>
                        </tr>
                      );
                    }

                    return (
                      <tr key={slot.id} className="bg-white">
                        <td className="py-3.5 px-4 align-middle border-r border-[#E2E8F0]/60">
                          <div className="text-xs font-semibold text-[#0F172A]">{slot.label}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">({slot.duration})</div>
                        </td>
                        {activeDays.map((day) => {
                          const entry = currentSchedule?.[slot.id]?.[day];
                          const meta = entry ? SUBJECT_META[entry.subject] : null;
                          const isMatch =
                            searchQuery &&
                            entry &&
                            (entry.subject.toLowerCase().includes(searchQuery) ||
                              entry.teacher.toLowerCase().includes(searchQuery));
                          const isDimmed = searchQuery && entry && !isMatch;

                          if (!entry || !meta) {
                            return (
                              <td key={day} className="p-2 align-middle">
                                <button
                                  onClick={() => openEditCell(slot.id, day)}
                                  className="w-full h-[64px] rounded-lg border border-dashed border-slate-200 hover:border-[#0D9488] hover:bg-teal-50/40 text-xs text-slate-400 hover:text-[#0D9488] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>Assign</span>
                                </button>
                              </td>
                            );
                          }

                          const SubjIcon = meta.icon;

                          return (
                            <td key={day} className="p-2 align-middle">
                              <button
                                onClick={() => openEditCell(slot.id, day)}
                                className={`w-full text-left rounded-lg border px-3 py-2.5 flex items-center gap-2.5 transition-all cursor-pointer ${
                                  meta.cardClass
                                } ${
                                  isMatch
                                    ? 'ring-2 ring-[#0D9488] ring-offset-1 shadow-sm scale-[1.01]'
                                    : ''
                                } ${isDimmed ? 'opacity-35' : ''}`}
                              >
                                <div
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${meta.iconBg}`}
                                >
                                  {meta.type === 'urdu' ? (
                                    <span className="text-xs font-bold leading-none">اردو</span>
                                  ) : (
                                    <SubjIcon className="w-4 h-4" />
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className={`text-xs font-bold truncate ${meta.titleClass}`}>
                                    {entry.subject}
                                  </div>
                                  <div className={`text-[11px] truncate mt-0.5 ${meta.teacherClass}`}>
                                    {entry.teacher}
                                  </div>
                                </div>
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Edit Period Modal */}
      {editCellModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#0F172A]">
                  {editCellModal.hasExisting ? 'Edit Period' : 'Assign Period'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedClass} – Section {selectedSection} • {editCellModal.day}
                </p>
              </div>
              <button
                onClick={() => setEditCellModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePeriod} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">Subject</label>
                <select
                  value={editCellModal.subject}
                  onChange={(e) => {
                    const subj = e.target.value;
                    setEditCellModal((m) => ({
                      ...m,
                      subject: subj,
                      teacher: SUBJECT_META[subj]?.defaultTeacher || m.teacher,
                    }));
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  {SUBJECT_NAMES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">Teacher</label>
                <select
                  value={editCellModal.teacher}
                  onChange={(e) =>
                    setEditCellModal((m) => ({ ...m, teacher: e.target.value }))
                  }
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  {TEACHERS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                {editCellModal.hasExisting ? (
                  <button
                    type="button"
                    onClick={() => setConfirmRemovePeriod(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove</span>
                  </button>
                ) : (
                  <span />
                )}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditCellModal(null)}
                    className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                  >
                    Save Period
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirm Remove Period Modal */}
      {confirmRemovePeriod && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-sm p-6">
            <div className="w-11 h-11 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">Remove Period?</h3>
            <p className="text-sm text-slate-500 mt-1.5">
              This will clear the assigned subject from this slot for {selectedClass} – {selectedSection}.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setConfirmRemovePeriod(false)}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleRemovePeriod}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Schedule Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">Create / Assign Schedule</h2>
              <button
                onClick={() => setCreateModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateSchedule} className="p-6 space-y-4">
              {createError && (
                <div className="px-3 py-2 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-600 font-medium">
                  {createError}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Class</label>
                  <select
                    value={createForm.grade}
                    onChange={(e) => setCreateForm((f) => ({ ...f, grade: e.target.value }))}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg"
                  >
                    {GRADES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Section</label>
                  <select
                    value={createForm.section}
                    onChange={(e) => setCreateForm((f) => ({ ...f, section: e.target.value }))}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg"
                  >
                    {SECTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Day</label>
                  <select
                    value={createForm.day}
                    onChange={(e) => setCreateForm((f) => ({ ...f, day: e.target.value }))}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg"
                  >
                    {ALL_DAYS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Time Slot
                  </label>
                  <select
                    value={createForm.periodId}
                    onChange={(e) => setCreateForm((f) => ({ ...f, periodId: e.target.value }))}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg"
                  >
                    {timings
                      .filter((t) => !t.isBreak)
                      .map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Subject</label>
                  <select
                    value={createForm.subject}
                    onChange={(e) => {
                      const subj = e.target.value;
                      setCreateForm((f) => ({
                        ...f,
                        subject: subj,
                        teacher: SUBJECT_META[subj]?.defaultTeacher || f.teacher,
                      }));
                    }}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg"
                  >
                    {SUBJECT_NAMES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Teacher</label>
                  <select
                    value={createForm.teacher}
                    onChange={(e) => setCreateForm((f) => ({ ...f, teacher: e.target.value }))}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg"
                  >
                    {TEACHERS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Assign Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Timings Modal */}
      {timingsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">Edit Class Timings</h2>
              <button
                onClick={() => setTimingsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveTimings} className="p-6 space-y-3 max-h-[70vh] overflow-y-auto">
              {draftTimings.map((slot, idx) => (
                <div
                  key={slot.id}
                  className={`grid grid-cols-12 gap-2.5 items-center p-2.5 rounded-lg border ${
                    slot.isBreak ? 'bg-emerald-50/60 border-emerald-200/70' : 'bg-slate-50 border-[#E2E8F0]'
                  }`}
                >
                  <div className="col-span-3 text-xs font-semibold text-[#0F172A]">
                    {slot.isBreak ? 'Short Break' : `Period ${idx < 2 ? idx + 1 : idx}`}
                  </div>
                  <div className="col-span-6">
                    <input
                      type="text"
                      value={slot.label}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraftTimings((prev) =>
                          prev.map((item) => (item.id === slot.id ? { ...item, label: val } : item))
                        );
                      }}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E2E8F0] rounded-md"
                    />
                  </div>
                  <div className="col-span-3">
                    <input
                      type="text"
                      value={slot.duration}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDraftTimings((prev) =>
                          prev.map((item) =>
                            item.id === slot.id ? { ...item, duration: val } : item
                          )
                        );
                      }}
                      className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#E2E8F0] rounded-md"
                    />
                  </div>
                </div>
              ))}
              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setTimingsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Save Timings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manage Days Modal */}
      {daysModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">Manage Working Days</h2>
              <button
                onClick={() => setDaysModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-2.5">
              {ALL_DAYS.map((day) => (
                <label
                  key={day}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg border border-[#E2E8F0] hover:bg-slate-50 cursor-pointer"
                >
                  <span className="text-sm font-medium text-[#0F172A]">{day}</span>
                  <input
                    type="checkbox"
                    checked={draftDays[day]}
                    onChange={(e) =>
                      setDraftDays((prev) => ({ ...prev, [day]: e.target.checked }))
                    }
                    className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488] cursor-pointer"
                  />
                </label>
              ))}
              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  onClick={() => setDaysModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveDays}
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Save Days
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0F172A] text-white text-sm font-medium shadow-xl border border-slate-700 print:hidden">
          <CheckCircle2
            className={`w-4 h-4 shrink-0 ${
              toast.type === 'error' ? 'text-rose-400' : 'text-teal-400'
            }`}
          />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}