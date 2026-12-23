import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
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
  Plus,
  Calendar,
  Layers,
  Target,
  FolderOpen,
  Copy,
  Eye,
  Pencil,
  Trash2,
  RotateCcw,
  Filter,
  Calculator,
  FlaskConical,
  Globe,
  Monitor,
  Palette,
  FileText,
  Download,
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
const SESSIONS = ['2025 - 2026', '2026 - 2027', '2027 - 2028'];

const SUBJECT_BADGE_META = {
  English: {
    pillClass: 'bg-blue-50 text-blue-700 border-blue-200/80',
    icon: BookOpen,
    type: 'icon',
  },
  Mathematics: {
    pillClass: 'bg-purple-50 text-purple-700 border-purple-200/80',
    icon: Calculator,
    type: 'icon',
  },
  Science: {
    pillClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    icon: FlaskConical,
    type: 'icon',
  },
  Urdu: {
    pillClass: 'bg-amber-50 text-amber-800 border-amber-200/80',
    type: 'urdu',
  },
  'Social Studies': {
    pillClass: 'bg-cyan-50 text-cyan-700 border-cyan-200/80',
    icon: Globe,
    type: 'icon',
  },
  'Computer Studies': {
    pillClass: 'bg-sky-50 text-sky-700 border-sky-200/80',
    icon: Monitor,
    type: 'icon',
  },
  'Arts & Craft': {
    pillClass: 'bg-orange-50 text-orange-700 border-orange-200/80',
    icon: Palette,
    type: 'icon',
  },
};

const SUBJECT_NAMES = Object.keys(SUBJECT_BADGE_META);

// 24 total course plans (exact first 10 rows match screenshot; 22 Active, 2 Completed)
const INITIAL_PLANS = [
  {
    id: 1,
    name: 'English - Grade 3 (Annual Plan)',
    grade: 'Grade 3',
    subject: 'English',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 68,
    units: [
      { title: 'Unit 1: Reading Comprehension & Phonics', status: 'Completed' },
      { title: 'Unit 2: Grammar & Sentence Structure', status: 'Completed' },
      { title: 'Unit 3: Creative Paragraph Writing', status: 'In Progress' },
      { title: 'Unit 4: Oral Presentation & Vocabulary', status: 'Upcoming' },
    ],
  },
  {
    id: 2,
    name: 'Mathematics - Grade 3',
    grade: 'Grade 3',
    subject: 'Mathematics',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 62,
    units: [
      { title: 'Unit 1: Place Value & Addition', status: 'Completed' },
      { title: 'Unit 2: Multiplication & Division Facts', status: 'Completed' },
      { title: 'Unit 3: Fractions & Measurement', status: 'In Progress' },
      { title: 'Unit 4: Basic Geometry & Word Problems', status: 'Upcoming' },
    ],
  },
  {
    id: 3,
    name: 'Science - Grade 3',
    grade: 'Grade 3',
    subject: 'Science',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 55,
    units: [
      { title: 'Unit 1: Living Things & Habitats', status: 'Completed' },
      { title: 'Unit 2: States of Matter', status: 'In Progress' },
      { title: 'Unit 3: Force, Motion & Simple Machines', status: 'Upcoming' },
      { title: 'Unit 4: Earth, Sun & Weather', status: 'Upcoming' },
    ],
  },
  {
    id: 4,
    name: 'Urdu - Grade 3',
    grade: 'Grade 3',
    subject: 'Urdu',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 70,
    units: [
      { title: 'Unit 1: Hamd & Naat Appreciation', status: 'Completed' },
      { title: 'Unit 2: Qawaid & Sentence Formation', status: 'Completed' },
      { title: 'Unit 3: Story Reading & Comprehension', status: 'In Progress' },
      { title: 'Unit 4: Essay Writing Basics', status: 'Upcoming' },
    ],
  },
  {
    id: 5,
    name: 'Social Studies - Grade 3',
    grade: 'Grade 3',
    subject: 'Social Studies',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 60,
    units: [
      { title: 'Unit 1: Community & Citizenship', status: 'Completed' },
      { title: 'Unit 2: Maps & Directions', status: 'Completed' },
      { title: 'Unit 3: National Heritage & Culture', status: 'In Progress' },
      { title: 'Unit 4: Resources & Environment', status: 'Upcoming' },
    ],
  },
  {
    id: 6,
    name: 'English - Grade 4',
    grade: 'Grade 4',
    subject: 'English',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 58,
  },
  {
    id: 7,
    name: 'Mathematics - Grade 4',
    grade: 'Grade 4',
    subject: 'Mathematics',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 49,
  },
  {
    id: 8,
    name: 'Science - Grade 4',
    grade: 'Grade 4',
    subject: 'Science',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 57,
  },
  {
    id: 9,
    name: 'Computer Studies - Grade 4',
    grade: 'Grade 4',
    subject: 'Computer Studies',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Completed',
    progress: 100,
  },
  {
    id: 10,
    name: 'Arts & Craft - Grade 4',
    grade: 'Grade 4',
    subject: 'Arts & Craft',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 45,
  },
  {
    id: 11,
    name: 'English - Grade 5',
    grade: 'Grade 5',
    subject: 'English',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 64,
  },
  {
    id: 12,
    name: 'Mathematics - Grade 5',
    grade: 'Grade 5',
    subject: 'Mathematics',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 53,
  },
  {
    id: 13,
    name: 'Science - Grade 5',
    grade: 'Grade 5',
    subject: 'Science',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 61,
  },
  {
    id: 14,
    name: 'Urdu - Grade 5',
    grade: 'Grade 5',
    subject: 'Urdu',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 72,
  },
  {
    id: 15,
    name: 'Social Studies - Grade 6',
    grade: 'Grade 6',
    subject: 'Social Studies',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 52,
  },
  {
    id: 16,
    name: 'Computer Studies - Grade 6',
    grade: 'Grade 6',
    subject: 'Computer Studies',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Completed',
    progress: 100,
  },
  {
    id: 17,
    name: 'English - Grade 7',
    grade: 'Grade 7',
    subject: 'English',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 59,
  },
  {
    id: 18,
    name: 'Mathematics - Grade 7',
    grade: 'Grade 7',
    subject: 'Mathematics',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 48,
  },
  {
    id: 19,
    name: 'Science - Grade 8',
    grade: 'Grade 8',
    subject: 'Science',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 66,
  },
  {
    id: 20,
    name: 'Urdu - Grade 8',
    grade: 'Grade 8',
    subject: 'Urdu',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 74,
  },
  {
    id: 21,
    name: 'English - Grade 9',
    grade: 'Grade 9',
    subject: 'English',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 51,
  },
  {
    id: 22,
    name: 'Mathematics - Grade 10',
    grade: 'Grade 10',
    subject: 'Mathematics',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 69,
  },
  {
    id: 23,
    name: 'Computer Studies - Grade 11',
    grade: 'Grade 11',
    subject: 'Computer Studies',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 42,
  },
  {
    id: 24,
    name: 'Arts & Craft - Grade 12',
    grade: 'Grade 12',
    subject: 'Arts & Craft',
    duration: '01 Apr 2026 - 31 Mar 2027',
    status: 'Active',
    progress: 38,
  },
];

const MOCK_OUTCOMES = [
  {
    code: 'LO-ENG-301',
    title: 'Demonstrate reading fluency and summarize short stories',
    grade: 'Grade 3',
    subject: 'English',
    mastery: 82,
  },
  {
    code: 'LO-MTH-302',
    title: 'Solve multi-step multiplication and division word problems',
    grade: 'Grade 3',
    subject: 'Mathematics',
    mastery: 74,
  },
  {
    code: 'LO-SCI-304',
    title: 'Classify matter as solid, liquid, or gas with examples',
    grade: 'Grade 3',
    subject: 'Science',
    mastery: 68,
  },
  {
    code: 'LO-CPS-401',
    title: 'Create structured documents and basic slide presentations',
    grade: 'Grade 4',
    subject: 'Computer Studies',
    mastery: 96,
  },
];

const MOCK_RESOURCES = [
  {
    id: 1,
    title: 'Grade 3 English Annual Workbook (PDF)',
    subject: 'English',
    type: 'PDF Document',
    size: '4.2 MB',
    updated: '14 Dec 2026',
  },
  {
    id: 2,
    title: 'Fractions & Geometry Visual Slides',
    subject: 'Mathematics',
    type: 'Presentation',
    size: '8.7 MB',
    updated: '11 Dec 2026',
  },
  {
    id: 3,
    title: 'States of Matter Lab Activity Sheet',
    subject: 'Science',
    type: 'Worksheet',
    size: '1.8 MB',
    updated: '09 Dec 2026',
  },
  {
    id: 4,
    title: 'Urdu Qawaid Practice Booklet',
    subject: 'Urdu',
    type: 'PDF Document',
    size: '3.1 MB',
    updated: '05 Dec 2026',
  },
];

const MOCK_TEMPLATES = [
  {
    id: 1,
    name: 'Annual Term Curriculum Template',
    description: 'Standard 4-unit yearly structure with quarterly milestones and assessment checkpoints.',
    duration: '12 Months',
    units: '4 Units',
  },
  {
    id: 2,
    name: 'Mid-Term Revision Sprint',
    description: 'Compact 4-week review plan focusing on core learning outcomes and mock quizzes.',
    duration: '4 Weeks',
    units: '2 Units',
  },
  {
    id: 3,
    name: 'STEM Lab Practical Planner',
    description: 'Hands-on experiment schedule paired with safety briefings and lab report rubrics.',
    duration: '16 Weeks',
    units: '6 Labs',
  },
];

const SubjectPill = ({ subject }) => {
  const meta = SUBJECT_BADGE_META[subject] || SUBJECT_BADGE_META.English;
  const Icon = meta.icon;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold whitespace-nowrap ${meta.pillClass}`}
    >
      {meta.type === 'urdu' ? (
        <span className="text-[11px] font-bold leading-none">اردو</span>
      ) : (
        <Icon className="w-3.5 h-3.5 shrink-0" />
      )}
      <span>{subject}</span>
    </span>
  );
};

export default function App() {
  const navigate = useNavigate();
  // Sidebar & Header state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [academicsMenuOpen, setAcademicsMenuOpen] = useState(true);
  const [selectedCampus, setSelectedCampus] = useState('Main Campus');
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  // Page & Module state
  const [selectedSession, setSelectedSession] = useState('2026 - 2027');
  const [activeTab, setActiveTab] = useState('plans'); // 'plans' | 'outcomes' | 'resources' | 'templates'
  const [plans, setPlans] = useState(INITIAL_PLANS);

  // Filter state (staged + applied)
  const [searchInput, setSearchInput] = useState('');
  const [classFilter, setClassFilter] = useState('All Classes');
  const [subjectFilter, setSubjectFilter] = useState('All Subjects');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [appliedFilters, setAppliedFilters] = useState({
    search: '',
    grade: 'All Classes',
    subject: 'All Subjects',
    status: 'All Status',
  });

  // Table selection, pagination & row action menu
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [openActionRowId, setOpenActionRowId] = useState(null);

  // Modals
  const [formModal, setFormModal] = useState(null); // null | { mode: 'create' | 'edit', data: ... }
  const [formError, setFormError] = useState('');
  const [viewPlan, setViewPlan] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null); // null | { type: 'single' | 'bulk', ids: number[], label: string }

  // Toast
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

  // Dynamically computed KPIs
  const totalPlans = plans.length;
  const activePlansCount = useMemo(() => plans.filter((p) => p.status === 'Active').length, [plans]);
  const completedPlansCount = useMemo(
    () => plans.filter((p) => p.status === 'Completed').length,
    [plans]
  );

  // Filtered plans (includes both Filter Bar search and top Global Search)
  const filteredPlans = useMemo(() => {
    const q = (appliedFilters.search || globalSearch).trim().toLowerCase();
    return plans.filter((plan) => {
      const matchSearch =
        !q ||
        plan.name.toLowerCase().includes(q) ||
        plan.grade.toLowerCase().includes(q) ||
        plan.subject.toLowerCase().includes(q);
      const matchGrade = appliedFilters.grade === 'All Classes' || plan.grade === appliedFilters.grade;
      const matchSubject =
        appliedFilters.subject === 'All Subjects' || plan.subject === appliedFilters.subject;
      const matchStatus =
        appliedFilters.status === 'All Status' || plan.status === appliedFilters.status;
      return matchSearch && matchGrade && matchSubject && matchStatus;
    });
  }, [plans, appliedFilters, globalSearch]);

  const totalPages = Math.max(1, Math.ceil(filteredPlans.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * perPage;
  const paginatedPlans = filteredPlans.slice(startIndex, startIndex + perPage);

  const allVisibleSelected =
    paginatedPlans.length > 0 && paginatedPlans.every((p) => selectedIds.includes(p.id));

  const toggleSelectAllVisible = () => {
    if (allVisibleSelected) {
      const visibleIds = new Set(paginatedPlans.map((p) => p.id));
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.has(id)));
    } else {
      const merged = new Set([...selectedIds, ...paginatedPlans.map((p) => p.id)]);
      setSelectedIds(Array.from(merged));
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyFilter = () => {
    setAppliedFilters({
      search: searchInput,
      grade: classFilter,
      subject: subjectFilter,
      status: statusFilter,
    });
    setCurrentPage(1);
    showToast('Filters applied.');
  };

  const handleResetFilter = () => {
    setSearchInput('');
    setClassFilter('All Classes');
    setSubjectFilter('All Subjects');
    setStatusFilter('All Status');
    setAppliedFilters({
      search: '',
      grade: 'All Classes',
      subject: 'All Subjects',
      status: 'All Status',
    });
    setCurrentPage(1);
    showToast('Filters reset.');
  };

  // Open Create modal
  const openCreateModal = (presetName = '') => {
    setFormError('');
    setFormModal({
      mode: 'create',
      data: {
        name: presetName,
        grade: 'Grade 3',
        subject: 'English',
        duration: '01 Apr 2026 - 31 Mar 2027',
        status: 'Active',
        progress: 0,
      },
    });
  };

  // Open Edit modal
  const openEditModal = (plan) => {
    setFormError('');
    setOpenActionRowId(null);
    setFormModal({
      mode: 'edit',
      data: { ...plan },
    });
  };

  // Save Create / Edit modal
  const handleSaveForm = (e) => {
    e.preventDefault();
    if (!formModal) return;
    const { data, mode } = formModal;
    if (!data.name.trim()) {
      setFormError('Plan name is required.');
      return;
    }
    if (!data.duration.trim()) {
      setFormError('Duration is required.');
      return;
    }
    const clampedProgress = Math.max(0, Math.min(100, Number(data.progress) || 0));
    const finalStatus = clampedProgress === 100 ? 'Completed' : data.status;

    if (mode === 'create') {
      const nextId = plans.length > 0 ? Math.max(...plans.map((p) => p.id)) + 1 : 1;
      const newPlan = {
        ...data,
        id: nextId,
        name: data.name.trim(),
        duration: data.duration.trim(),
        progress: finalStatus === 'Completed' ? 100 : clampedProgress,
        status: finalStatus,
      };
      setPlans((prev) => [newPlan, ...prev]);
      setCurrentPage(1);
      showToast(`Created course plan "${newPlan.name}".`);
    } else {
      setPlans((prev) =>
        prev.map((p) =>
          p.id === data.id
            ? {
                ...p,
                ...data,
                name: data.name.trim(),
                duration: data.duration.trim(),
                progress: finalStatus === 'Completed' ? 100 : clampedProgress,
                status: finalStatus,
              }
            : p
        )
      );
      showToast(`Updated course plan "${data.name.trim()}".`);
    }
    setFormModal(null);
    setFormError('');
  };

  // Duplicate row
  const handleDuplicate = (plan) => {
    setOpenActionRowId(null);
    const nextId = plans.length > 0 ? Math.max(...plans.map((p) => p.id)) + 1 : 1;
    const copy = {
      ...plan,
      id: nextId,
      name: `${plan.name} (Copy)`,
    };
    setPlans((prev) => [copy, ...prev]);
    setCurrentPage(1);
    showToast(`Duplicated "${plan.name}".`);
  };

  // Mark Completed single row
  const handleMarkCompleted = (plan) => {
    setOpenActionRowId(null);
    setPlans((prev) =>
      prev.map((p) => (p.id === plan.id ? { ...p, status: 'Completed', progress: 100 } : p))
    );
    showToast(`Marked "${plan.name}" as Completed.`);
  };

  // Bulk Mark Completed
  const handleBulkComplete = () => {
    const idSet = new Set(selectedIds);
    setPlans((prev) =>
      prev.map((p) => (idSet.has(p.id) ? { ...p, status: 'Completed', progress: 100 } : p))
    );
    showToast(`Marked ${selectedIds.length} selected plan(s) as Completed.`);
    setSelectedIds([]);
  };

  // Confirm Delete (single or bulk)
  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    const idSet = new Set(deleteTarget.ids);
    setPlans((prev) => prev.filter((p) => !idSet.has(p.id)));
    setSelectedIds((prev) => prev.filter((id) => !idSet.has(id)));
    showToast(`Deleted ${deleteTarget.ids.length} course plan(s).`);
    setDeleteTarget(null);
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
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0F172A] text-slate-300 flex flex-col shrink-0 transition-all duration-200 ease-in-out ${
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

        {/* Navigation Menu with Expanded Academics > Course Planner */}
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
                        const isActiveSub = sub.id === 'planner';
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
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-4">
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
              <span className="font-semibold text-[#0F172A]">Course Planner</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3.5 flex-1 justify-end max-w-2xl">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => {
                  setGlobalSearch(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search students, classes, subjects..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
              />
            </div>

            {/* Notifications */}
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
                      <p className="font-semibold text-[#0F172A]">Computer Studies Completed</p>
                      <p className="text-slate-500 mt-0.5">Grade 4 annual plan reached 100% progress.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Curriculum Review Due</p>
                      <p className="text-slate-500 mt-0.5">Grade 3 Mathematics mid-year checkpoint.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">New Template Added</p>
                      <p className="text-slate-500 mt-0.5">STEM Lab Practical Planner is now available.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => showToast('Use the filter bar or Create Plan to manage curriculum plans.')}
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
          {/* Page Title Row */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Course Planner</h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Plan and manage the academic curriculum, define subject coverage, and set learning
                timelines.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2 px-3 py-2 bg-white border border-[#E2E8F0] rounded-lg shadow-2xs text-sm">
                <span className="text-slate-500 font-medium whitespace-nowrap">
                  Academic Session:
                </span>
                <select
                  value={selectedSession}
                  onChange={(e) => {
                    setSelectedSession(e.target.value);
                    showToast(`Switched academic session to ${e.target.value}.`);
                  }}
                  className="bg-transparent font-semibold text-[#0F172A] focus:outline-none cursor-pointer"
                >
                  {SESSIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={() => openCreateModal('')}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create Plan</span>
              </button>
            </div>
          </div>

          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Total Plans</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {totalPlans}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Active Plans</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {activePlansCount}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Completed Plans</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {completedPlansCount}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Current Session</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {selectedSession}
                </div>
              </div>
            </div>
          </div>

          {/* 4 Module Tabs */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs p-1.5 grid grid-cols-2 lg:grid-cols-4 gap-1.5">
            {[
              { id: 'plans', label: 'Course Plans', icon: BookOpen },
              { id: 'outcomes', label: 'Learning Outcomes', icon: Target },
              { id: 'resources', label: 'Resources', icon: FolderOpen },
              { id: 'templates', label: 'Plan Templates', icon: Layers },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0D9488] text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#0F172A]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content: Course Plans */}
          {activeTab === 'plans' && (
            <div className="space-y-4">
              {/* Filter Bar Card */}
              <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs p-4">
                <div className="flex flex-col xl:flex-row xl:items-end gap-3">
                  <div className="flex-1 min-w-[220px]">
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleApplyFilter()}
                        placeholder="Search by class, subject or plan name..."
                        className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 xl:w-auto">
                    <div className="min-w-[145px]">
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        Class
                      </label>
                      <select
                        value={classFilter}
                        onChange={(e) => setClassFilter(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                      >
                        <option value="All Classes">All Classes</option>
                        {GRADES.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="min-w-[165px]">
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        Subject
                      </label>
                      <select
                        value={subjectFilter}
                        onChange={(e) => setSubjectFilter(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                      >
                        <option value="All Subjects">All Subjects</option>
                        {SUBJECT_NAMES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="min-w-[140px]">
                      <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                        Status
                      </label>
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                      >
                        <option value="All Status">All Status</option>
                        <option value="Active">Active</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={handleResetFilter}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4 text-slate-500" />
                      <span>Reset</span>
                    </button>
                    <button
                      onClick={handleApplyFilter}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-xs transition-colors cursor-pointer"
                    >
                      <Filter className="w-4 h-4" />
                      <span>Apply Filter</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Bulk Selection Bar */}
              {selectedIds.length > 0 && (
                <div className="bg-[#0F172A] text-white rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
                  <div className="text-sm font-medium">
                    <span className="font-bold text-teal-400">{selectedIds.length}</span> course
                    plan(s) selected
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={handleBulkComplete}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#0D9488] hover:bg-[#0F766E] rounded-lg cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Mark Completed</span>
                    </button>
                    <button
                      onClick={() =>
                        setDeleteTarget({
                          type: 'bulk',
                          ids: selectedIds,
                          label: `${selectedIds.length} selected course plan(s)`,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete Selected</span>
                    </button>
                    <button
                      onClick={() => setSelectedIds([])}
                      className="px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              )}

              {/* Course Plans Data Table */}
              <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[960px]">
                    <thead>
                      <tr className="bg-slate-50/90 border-b border-[#E2E8F0] text-xs font-semibold text-slate-600">
                        <th className="py-3.5 px-4 w-10">
                          <input
                            type="checkbox"
                            checked={allVisibleSelected}
                            onChange={toggleSelectAllVisible}
                            className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488] cursor-pointer"
                            aria-label="Select all visible rows"
                          />
                        </th>
                        <th className="py-3.5 px-2 w-10">#</th>
                        <th className="py-3.5 px-3">Plan Name</th>
                        <th className="py-3.5 px-3">Class</th>
                        <th className="py-3.5 px-3">Subject</th>
                        <th className="py-3.5 px-3">Duration</th>
                        <th className="py-3.5 px-3">Status</th>
                        <th className="py-3.5 px-3 w-44">Progress</th>
                        <th className="py-3.5 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]/80 text-sm">
                      {paginatedPlans.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="py-12 text-center text-slate-500">
                            <p className="font-semibold text-[#0F172A]">No course plans found</p>
                            <p className="text-xs mt-1">
                              Try adjusting your search or resetting the filters.
                            </p>
                          </td>
                        </tr>
                      ) : (
                        paginatedPlans.map((plan, idx) => {
                          const isChecked = selectedIds.includes(plan.id);
                          const isCompleted = plan.status === 'Completed';
                          return (
                            <tr
                              key={plan.id}
                              className={`transition-colors ${
                                isChecked ? 'bg-teal-50/40' : 'hover:bg-slate-50/70'
                              }`}
                            >
                              <td className="py-3 px-4">
                                <input
                                  type="checkbox"
                                  checked={isChecked}
                                  onChange={() => toggleSelectRow(plan.id)}
                                  className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488] cursor-pointer"
                                  aria-label={`Select ${plan.name}`}
                                />
                              </td>
                              <td className="py-3 px-2 text-xs font-medium text-slate-500">
                                {startIndex + idx + 1}
                              </td>
                              <td className="py-3 px-3 font-semibold text-[#0F172A] whitespace-nowrap">
                                {plan.name}
                              </td>
                              <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                                {plan.grade}
                              </td>
                              <td className="py-3 px-3">
                                <SubjectPill subject={plan.subject} />
                              </td>
                              <td className="py-3 px-3 text-xs text-slate-600 whitespace-nowrap">
                                {plan.duration}
                              </td>
                              <td className="py-3 px-3">
                                <span
                                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                    isCompleted
                                      ? 'bg-sky-50 text-sky-700 border border-sky-200/80'
                                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                                  }`}
                                >
                                  {plan.status}
                                </span>
                              </td>
                              <td className="py-3 px-3">
                                <div className="flex items-center gap-2.5">
                                  <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                      className={`h-full rounded-full transition-all ${
                                        isCompleted ? 'bg-[#0F766E]' : 'bg-[#0D9488]'
                                      }`}
                                      style={{ width: `${plan.progress}%` }}
                                    />
                                  </div>
                                  <span className="text-xs font-semibold text-slate-700 w-9 text-right">
                                    {plan.progress}%
                                  </span>
                                </div>
                              </td>
                              <td className="py-3 px-4 text-right">
                                <div className="inline-flex items-center justify-end gap-1 relative">
                                  <button
                                    onClick={() => setViewPlan(plan)}
                                    className="p-1.5 rounded-lg text-slate-500 hover:text-[#0D9488] hover:bg-teal-50 transition-colors cursor-pointer"
                                    title="View Details"
                                  >
                                    <Eye className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() => openEditModal(plan)}
                                    className="p-1.5 rounded-lg text-slate-500 hover:text-[#0D9488] hover:bg-teal-50 transition-colors cursor-pointer"
                                    title="Edit Plan"
                                  >
                                    <Pencil className="w-4 h-4" />
                                  </button>
                                  <button
                                    onClick={() =>
                                      setOpenActionRowId((cur) =>
                                        cur === plan.id ? null : plan.id
                                      )
                                    }
                                    className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
                                    title="More Actions"
                                  >
                                    <MoreVertical className="w-4 h-4" />
                                  </button>

                                  {openActionRowId === plan.id && (
                                    <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-[#E2E8F0] rounded-xl shadow-xl z-20 py-1 text-xs text-left">
                                      <button
                                        onClick={() => handleDuplicate(plan)}
                                        className="w-full flex items-center gap-2 px-3 py-2 text-slate-700 hover:bg-slate-50 cursor-pointer"
                                      >
                                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                                        <span>Duplicate</span>
                                      </button>
                                      {!isCompleted && (
                                        <button
                                          onClick={() => handleMarkCompleted(plan)}
                                          className="w-full flex items-center gap-2 px-3 py-2 text-emerald-700 hover:bg-emerald-50 cursor-pointer"
                                        >
                                          <CheckCircle2 className="w-3.5 h-3.5" />
                                          <span>Mark Completed</span>
                                        </button>
                                      )}
                                      <button
                                        onClick={() => {
                                          setOpenActionRowId(null);
                                          setDeleteTarget({
                                            type: 'single',
                                            ids: [plan.id],
                                            label: `"${plan.name}"`,
                                          });
                                        }}
                                        className="w-full flex items-center gap-2 px-3 py-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                        <span>Delete</span>
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Footer */}
                <div className="px-4 py-3.5 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white">
                  <div className="text-xs text-slate-500">
                    Showing{' '}
                    <span className="font-semibold text-[#0F172A]">
                      {filteredPlans.length === 0 ? 0 : startIndex + 1}
                    </span>{' '}
                    to{' '}
                    <span className="font-semibold text-[#0F172A]">
                      {Math.min(startIndex + perPage, filteredPlans.length)}
                    </span>{' '}
                    of <span className="font-semibold text-[#0F172A]">{filteredPlans.length}</span>{' '}
                    course plans
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <select
                      value={perPage}
                      onChange={(e) => {
                        setPerPage(Number(e.target.value));
                        setCurrentPage(1);
                      }}
                      className="px-2.5 py-1.5 text-xs font-medium bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none cursor-pointer"
                    >
                      <option value={10}>10 per page</option>
                      <option value={20}>20 per page</option>
                      <option value={25}>25 per page</option>
                    </select>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                        disabled={safePage === 1}
                        className="p-1.5 rounded-lg border border-[#E2E8F0] text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        aria-label="Previous page"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                        <button
                          key={pageNum}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`min-w-[32px] h-8 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            safePage === pageNum
                              ? 'bg-[#0D9488] text-white shadow-xs'
                              : 'border border-[#E2E8F0] text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {pageNum}
                        </button>
                      ))}

                      <button
                        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                        disabled={safePage === totalPages}
                        className="p-1.5 rounded-lg border border-[#E2E8F0] text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        aria-label="Next page"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab Content: Learning Outcomes */}
          {activeTab === 'outcomes' && (
            <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
              <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">Learning Outcomes</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Key student competencies mapped across active course plans.
                  </p>
                </div>
              </div>
              <div className="divide-y divide-slate-100">
                {MOCK_OUTCOMES.map((lo) => (
                  <div
                    key={lo.code}
                    className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-[11px] font-bold rounded bg-slate-100 text-slate-700">
                          {lo.code}
                        </span>
                        <span className="text-xs font-medium text-slate-500">{lo.grade}</span>
                        <SubjectPill subject={lo.subject} />
                      </div>
                      <p className="text-sm font-semibold text-[#0F172A]">{lo.title}</p>
                    </div>
                    <div className="w-full sm:w-44 shrink-0">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-slate-500">Mastery</span>
                        <span className="font-bold text-[#0F172A]">{lo.mastery}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0D9488] rounded-full"
                          style={{ width: `${lo.mastery}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab Content: Resources */}
          {activeTab === 'resources' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_RESOURCES.map((res) => (
                <div
                  key={res.id}
                  className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-2xs flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-[#0F172A] truncate">{res.title}</h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-slate-500">
                        <SubjectPill subject={res.subject} />
                        <span>{res.type}</span>
                        <span>• {res.size}</span>
                        <span>• Updated {res.updated}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => showToast(`Downloaded "${res.title}" (mock).`)}
                    className="p-2 rounded-lg border border-[#E2E8F0] text-slate-600 hover:text-[#0D9488] hover:border-[#0D9488] cursor-pointer shrink-0"
                    title="Download Resource"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Tab Content: Plan Templates */}
          {activeTab === 'templates' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MOCK_TEMPLATES.map((tpl) => (
                <div
                  key={tpl.id}
                  className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-2xs flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center mb-3">
                      <Layers className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-[#0F172A]">{tpl.name}</h3>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                      {tpl.description}
                    </p>
                    <div className="flex items-center gap-3 mt-3 text-xs font-medium text-slate-600">
                      <span className="px-2 py-0.5 rounded bg-slate-100">{tpl.duration}</span>
                      <span className="px-2 py-0.5 rounded bg-slate-100">{tpl.units}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setActiveTab('plans');
                      openCreateModal(tpl.name);
                    }}
                    className="w-full py-2 text-xs font-semibold text-[#0D9488] border border-[#0D9488] rounded-lg hover:bg-teal-50 transition-colors cursor-pointer"
                  >
                    Use Template
                  </button>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Create / Edit Course Plan Modal */}
      {formModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">
                {formModal.mode === 'create' ? 'Create Course Plan' : 'Edit Course Plan'}
              </h2>
              <button
                onClick={() => setFormModal(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveForm} className="p-6 space-y-4">
              {formError && (
                <div className="px-3 py-2 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-600 font-medium">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Plan Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formModal.data.name}
                  onChange={(e) =>
                    setFormModal((m) => ({ ...m, data: { ...m.data, name: e.target.value } }))
                  }
                  placeholder="e.g., English - Grade 3 (Annual Plan)"
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Class</label>
                  <select
                    value={formModal.data.grade}
                    onChange={(e) =>
                      setFormModal((m) => ({ ...m, data: { ...m.data, grade: e.target.value } }))
                    }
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
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Subject</label>
                  <select
                    value={formModal.data.subject}
                    onChange={(e) =>
                      setFormModal((m) => ({ ...m, data: { ...m.data, subject: e.target.value } }))
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg"
                  >
                    {SUBJECT_NAMES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Duration <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formModal.data.duration}
                    onChange={(e) =>
                      setFormModal((m) => ({ ...m, data: { ...m.data, duration: e.target.value } }))
                    }
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Status</label>
                  <select
                    value={formModal.data.status}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormModal((m) => ({
                        ...m,
                        data: {
                          ...m.data,
                          status: val,
                          progress: val === 'Completed' ? 100 : m.data.progress,
                        },
                      }));
                    }}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg"
                  >
                    <option value="Active">Active</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-[#0F172A]">Progress</label>
                  <span className="text-xs font-bold text-[#0D9488]">
                    {formModal.data.progress}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={formModal.data.progress}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setFormModal((m) => ({
                      ...m,
                      data: {
                        ...m.data,
                        progress: val,
                        status: val === 100 ? 'Completed' : 'Active',
                      },
                    }));
                  }}
                  className="w-full accent-[#0D9488] cursor-pointer"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setFormModal(null)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  {formModal.mode === 'create' ? 'Create Plan' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Course Plan Modal */}
      {viewPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#0F172A]">{viewPlan.name}</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {viewPlan.grade} • {viewPlan.duration}
                </p>
              </div>
              <button
                onClick={() => setViewPlan(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between gap-4">
                <SubjectPill subject={viewPlan.subject} />
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    viewPlan.status === 'Completed'
                      ? 'bg-sky-50 text-sky-700 border border-sky-200/80'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                  }`}
                >
                  {viewPlan.status}
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-600">Overall Completion</span>
                  <span className="font-bold text-[#0F172A]">{viewPlan.progress}%</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0D9488] rounded-full"
                    style={{ width: `${viewPlan.progress}%` }}
                  />
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Curriculum Units Breakdown
                </h3>
                <div className="space-y-2">
                  {(
                    viewPlan.units || [
                      { title: 'Unit 1: Core Foundations & Concepts', status: 'Completed' },
                      { title: 'Unit 2: Guided Practice & Application', status: 'In Progress' },
                      { title: 'Unit 3: Assessment & Revision', status: 'Upcoming' },
                    ]
                  ).map((u, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-slate-50/70 text-xs"
                    >
                      <span className="font-medium text-[#0F172A]">{u.title}</span>
                      <span
                        className={`font-semibold px-2 py-0.5 rounded ${
                          u.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : u.status === 'In Progress'
                            ? 'bg-teal-50 text-[#0D9488]'
                            : 'bg-slate-200/70 text-slate-600'
                        }`}
                      >
                        {u.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  onClick={() => {
                    const p = viewPlan;
                    setViewPlan(null);
                    openEditModal(p);
                  }}
                  className="px-4 py-2 text-sm font-semibold rounded-lg border border-[#0D9488] text-[#0D9488] hover:bg-teal-50 cursor-pointer"
                >
                  Edit Plan
                </button>
                <button
                  onClick={() => setViewPlan(null)}
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-sm p-6">
            <div className="w-11 h-11 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">Confirm Deletion</h3>
            <p className="text-sm text-slate-500 mt-1.5">
              Are you sure you want to delete {deleteTarget.label}? This action cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0F172A] text-white text-sm font-medium shadow-xl border border-slate-700">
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