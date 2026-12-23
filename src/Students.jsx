import { useNavigate } from 'react-router-dom';
import React, { useState, useMemo } from 'react';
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
  Download,
  Upload,
  Plus,
  GraduationCap,
  PauseCircle,
  RotateCcw,
  Filter,
  Eye,
  Pencil,
  Trash2,
  FileSpreadsheet,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';

// Sidebar navigation in exact required order (Communication strictly omitted)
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
},  { id: 'attendance', label: 'Attendance', icon: CalendarCheck, hasSub: false },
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

const CAMPUSES = ['Main Campus', 'North Campus', 'DHA Campus'];
const SESSIONS = ['2026 - 2027', '2025 - 2026', '2027 - 2028'];
const CLASSES = ['All Classes', ...Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`)];
const SECTIONS = ['All Sections', 'A', 'B', 'C'];
const STATUSES = ['All Status', 'Active', 'Inactive', 'Transferred'];

// Exact 10 initial student records from UI reference page 14
const INITIAL_STUDENTS = [
  { id: 1, name: 'Ali Hassan', admissionNo: 'ADM-1248', className: 'Grade 3', section: 'A', rollNo: '015', gender: 'Male', status: 'Active', session: '2026 - 2027', guardian: 'Muhammad Hassan', phone: '0300-4411223', email: 'm.hassan@example.com' },
  { id: 2, name: 'Ayesha Khan', admissionNo: 'ADM-1249', className: 'Grade 3', section: 'A', rollNo: '016', gender: 'Female', status: 'Active', session: '2026 - 2027', guardian: 'Imran Khan', phone: '0301-5522334', email: 'imran.k@example.com' },
  { id: 3, name: 'Muhammad Bilal', admissionNo: 'ADM-1250', className: 'Grade 3', section: 'A', rollNo: '017', gender: 'Male', status: 'Active', session: '2026 - 2027', guardian: 'Saeed Ahmed', phone: '0321-6633445', email: 'saeed.a@example.com' },
  { id: 4, name: 'Fatima Noor', admissionNo: 'ADM-1251', className: 'Grade 3', section: 'A', rollNo: '018', gender: 'Female', status: 'Active', session: '2026 - 2027', guardian: 'Salman Noor', phone: '0333-7744556', email: 'salman.n@example.com' },
  { id: 5, name: 'Hamza Ali', admissionNo: 'ADM-1252', className: 'Grade 3', section: 'B', rollNo: '001', gender: 'Male', status: 'Active', session: '2026 - 2027', guardian: 'Arif Ali', phone: '0302-8855667', email: 'arif.ali@example.com' },
  { id: 6, name: 'Zara Ahmed', admissionNo: 'ADM-1253', className: 'Grade 3', section: 'B', rollNo: '002', gender: 'Female', status: 'Active', session: '2026 - 2027', guardian: 'Usman Ahmed', phone: '0345-9966778', email: 'usman.a@example.com' },
  { id: 7, name: 'Abdullah Raza', admissionNo: 'ADM-1254', className: 'Grade 3', section: 'B', rollNo: '003', gender: 'Male', status: 'Active', session: '2026 - 2027', guardian: 'Naveed Raza', phone: '0312-1122334', email: 'naveed.r@example.com' },
  { id: 8, name: 'Eman Fatima', admissionNo: 'ADM-1255', className: 'Grade 3', section: 'B', rollNo: '004', gender: 'Female', status: 'Active', session: '2026 - 2027', guardian: 'Tariq Mahmood', phone: '0300-2233445', email: 'tariq.m@example.com' },
  { id: 9, name: 'Rayyan Khan', admissionNo: 'ADM-1256', className: 'Grade 3', section: 'B', rollNo: '005', gender: 'Male', status: 'Active', session: '2026 - 2027', guardian: 'Faisal Khan', phone: '0322-3344556', email: 'faisal.k@example.com' },
  { id: 10, name: 'Hania Malik', admissionNo: 'ADM-1257', className: 'Grade 3', section: 'B', rollNo: '006', gender: 'Female', status: 'Active', session: '2026 - 2027', guardian: 'Kamran Malik', phone: '0331-4455667', email: 'kamran.m@example.com' },
];

const EMPTY_FORM = {
  name: '',
  admissionNo: '',
  className: 'Grade 3',
  section: 'A',
  rollNo: '',
  gender: 'Male',
  status: 'Active',
  session: '2026 - 2027',
  guardian: '',
  phone: '',
  email: '',
};

export default function App() {
  // Layout state
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('students');
  const [academicsMenuOpen, setAcademicsMenuOpen] = useState(true);
  const [selectedCampus, setSelectedCampus] = useState('Main Campus');
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // Data state
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [selectedIds, setSelectedIds] = useState([]);
  const [openMenuId, setOpenMenuId] = useState(null);

  // Filter draft & applied state
  const [globalSearch, setGlobalSearch] = useState('');
  const [draftSearch, setDraftSearch] = useState('');
  const [draftSession, setDraftSession] = useState('2026 - 2027');
  const [draftClass, setDraftClass] = useState('All Classes');
  const [draftSection, setDraftSection] = useState('All Sections');
  const [draftStatus, setDraftStatus] = useState('All Status');

  const [appliedFilters, setAppliedFilters] = useState({
    search: '',
    session: '2026 - 2027',
    className: 'All Classes',
    section: 'All Sections',
    status: 'All Status',
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  // Modal states
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});

  const [viewingStudent, setViewingStudent] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importFileName, setImportFileName] = useState('');

  // Toast state
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Filtered students list
  const filteredStudents = useMemo(() => {
    const q = (globalSearch || appliedFilters.search).trim().toLowerCase();
    return students.filter((s) => {
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.admissionNo.toLowerCase().includes(q) ||
        s.rollNo.toLowerCase().includes(q);
      const matchesSession =
        !appliedFilters.session || s.session === appliedFilters.session;
      const matchesClass =
        appliedFilters.className === 'All Classes' || s.className === appliedFilters.className;
      const matchesSection =
        appliedFilters.section === 'All Sections' || s.section === appliedFilters.section;
      const matchesStatus =
        appliedFilters.status === 'All Status' || s.status === appliedFilters.status;
      return matchesSearch && matchesSession && matchesClass && matchesSection && matchesStatus;
    });
  }, [students, globalSearch, appliedFilters]);

  // Apply & Reset filters
  const handleApplyFilters = () => {
    setAppliedFilters({
      search: draftSearch,
      session: draftSession,
      className: draftClass,
      section: draftSection,
      status: draftStatus,
    });
    setCurrentPage(1);
    showToast('Filters applied.');
  };

  const handleResetFilters = () => {
    setGlobalSearch('');
    setDraftSearch('');
    setDraftSession('2026 - 2027');
    setDraftClass('All Classes');
    setDraftSection('All Sections');
    setDraftStatus('All Status');
    setAppliedFilters({
      search: '',
      session: '2026 - 2027',
      className: 'All Classes',
      section: 'All Sections',
      status: 'All Status',
    });
    setCurrentPage(1);
    showToast('Filters reset to default.');
  };

  // Selection helpers
  const allVisibleSelected =
    filteredStudents.length > 0 && filteredStudents.every((s) => selectedIds.includes(s.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredStudents.map((s) => s.id));
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // CRUD handlers
  const openAddModal = () => {
    setEditingStudent(null);
    setFormData({
      ...EMPTY_FORM,
      admissionNo: `ADM-${1258 + students.length}`,
      rollNo: String(students.length + 1).padStart(3, '0'),
    });
    setFormErrors({});
    setFormModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setFormData({ ...student });
    setFormErrors({});
    setOpenMenuId(null);
    setFormModalOpen(true);
  };

  const handleSaveStudent = (e) => {
    e.preventDefault();
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Student name is required.';
    if (!formData.admissionNo.trim()) errs.admissionNo = 'Admission No. is required.';
    if (!formData.rollNo.trim()) errs.rollNo = 'Roll No. is required.';
    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }

    if (editingStudent) {
      setStudents((prev) =>
        prev.map((s) => (s.id === editingStudent.id ? { ...s, ...formData } : s))
      );
      showToast(`Updated ${formData.name}'s record.`);
    } else {
      const newStudent = {
        ...formData,
        id: Date.now(),
      };
      setStudents((prev) => [newStudent, ...prev]);
      showToast(`Added ${formData.name} (${formData.admissionNo}).`);
    }
    setFormModalOpen(false);
  };

  const handleToggleStatus = (student) => {
    const nextStatus = student.status === 'Active' ? 'Inactive' : 'Active';
    setStudents((prev) =>
      prev.map((s) => (s.id === student.id ? { ...s, status: nextStatus } : s))
    );
    setOpenMenuId(null);
    showToast(`${student.name} marked as ${nextStatus}.`);
  };

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setStudents((prev) => prev.filter((s) => s.id !== deleteTarget.id));
    setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget.id));
    showToast(`Deleted ${deleteTarget.name} (${deleteTarget.admissionNo}).`);
    setDeleteTarget(null);
  };

  const handleBulkDelete = () => {
    setStudents((prev) => prev.filter((s) => !selectedIds.includes(s.id)));
    showToast(`Deleted ${selectedIds.length} selected student(s).`);
    setSelectedIds([]);
    setBulkDeleteOpen(false);
  };

  const handleExport = (count) => {
    const targetCount = count || filteredStudents.length;
    showToast(`Exported ${targetCount} student records to students_export.csv`);
  };

  const handleImportSubmit = (e) => {
    e.preventDefault();
    if (!importFileName) {
      showToast('Please select a CSV or Excel file first.', 'error');
      return;
    }
    setImportModalOpen(false);
    setImportFileName('');
    showToast(`Imported mock records from ${importFileName}.`);
  };

  const getInitials = (name) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');

  const getStatusBadge = (status) => {
    if (status === 'Active') {
      return 'bg-emerald-50 text-emerald-700 border border-emerald-200/70';
    }
    if (status === 'Inactive') {
      return 'bg-amber-50 text-amber-700 border border-amber-200/70';
    }
    return 'bg-sky-50 text-sky-700 border border-sky-200/70';
  };

  // KPI values anchored to the reference totals (1,248 / 1,186 / 42 / 20)
  const kpiCards = [
    {
      label: 'Total Students',
      value: (1248 + (students.length - INITIAL_STUDENTS.length)).toLocaleString(),
      icon: Users,
      iconBg: 'bg-teal-50 text-[#0D9488]',
    },
    {
      label: 'Active Students',
      value: (1186 + students.filter((s) => s.status === 'Active').length - 10).toLocaleString(),
      icon: GraduationCap,
      iconBg: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Inactive Students',
      value: (42 + students.filter((s) => s.status === 'Inactive').length).toLocaleString(),
      icon: PauseCircle,
      iconBg: 'bg-amber-50 text-amber-500',
    },
    {
      label: 'Transferred / Passed Out',
      value: (20 + students.filter((s) => s.status === 'Transferred').length).toLocaleString(),
      icon: GraduationCap,
      iconBg: 'bg-sky-50 text-sky-600',
    },
  ];

  return (
    <div
      className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex font-sans antialiased"
      onClick={() => openMenuId !== null && setOpenMenuId(null)}
    >
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Collapsible Left Sidebar (#0F172A) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0F172A] text-slate-300 flex flex-col transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#0D9488] flex items-center justify-center shadow-md shadow-teal-900/40">
              <span className="text-white font-black text-xl leading-none tracking-tight">V</span>
            </div>
            <div>
              <div className="text-white font-bold tracking-wide text-sm leading-tight">VERTEXIA</div>
              <div className="text-[10px] text-slate-400 leading-tight mt-0.5">School Management System</div>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Campus Selector Dropdown */}
        <div className="px-4 py-3 border-b border-slate-800/80 relative">
          <button
            onClick={() => setCampusMenuOpen((o) => !o)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-slate-800/70 hover:bg-slate-800 border border-slate-700/60 transition-colors text-left"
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
                    showToast(`Switched campus to ${campus}`);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs transition-colors flex items-center justify-between ${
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

      
{/* Navigation Menu */}
<nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
  {NAV_ITEMS.map((item) => {
    const Icon = item.icon;
    const isActive = activeNav === item.id;

    if (item.id === 'academics') {
      return (
        <div key={item.id} className="space-y-0.5">
          <button
            onClick={() => setAcademicsMenuOpen(!academicsMenuOpen)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium text-slate-300 hover:bg-slate-800/80 hover:text-white"
          >
            <div className="flex items-center gap-3">
              <Icon className="w-4 h-4 text-slate-400" />
              <span>{item.label}</span>
            </div>
            {academicsMenuOpen ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5" />
            )}
          </button>

          {academicsMenuOpen && item.subItems?.map((sub) => (
            <button
              key={sub.id}
              onClick={() => {
                setSidebarOpen(false);

                if (sub.id === 'classes') navigate('/classes');
                else if (sub.id === 'subjects') navigate('/subjects');
                else if (sub.id === 'schedule') navigate('/class-schedule');
                else if (sub.id === 'planner') navigate('/course-planner');
              }}
              className="w-full text-left pl-10 pr-3 py-2 rounded-lg text-[12px] text-slate-400 hover:bg-slate-800/80 hover:text-white"
            >
              {sub.label}
            </button>
          ))}
        </div>
      );
    }

    return (
      <button
        key={item.id}
        onClick={() => {
          setSidebarOpen(false);

          if (item.id === 'dashboard') navigate('/');
          else if (item.id === 'admissions') navigate('/admissions');
          else if (item.id === 'students') navigate('/students');
          else if (item.id === 'parents') navigate('/parents');
          else {
            setActiveNav(item.id);
            showToast(`${item.label} module preview ready.`);
          }
        }}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
          isActive
            ? 'bg-[#0D9488] text-white shadow-sm'
            : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
          <span className="truncate">{item.label}</span>
        </div>
        {item.hasSub && (
          <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-teal-100' : 'text-slate-500'}`} />
        )}
      </button>
    );
  })}
</nav>


        {/* Bottom Profile Card */}
        <div className="p-3 border-t border-slate-800/80">
          <div className="flex items-center justify-between px-2 py-2 rounded-lg hover:bg-slate-800/60 transition-colors cursor-pointer">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-teal-600/90 text-white text-xs font-bold flex items-center justify-center shrink-0">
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
              onClick={() => setSidebarOpen(true)}
              className="p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap">
              <span className="hover:text-slate-700 cursor-pointer">Home</span>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">Students</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-end max-w-2xl">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search students, admission no, CNIC..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488] transition-all"
              />
            </div>

            <div className="relative">
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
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
                    <button onClick={() => setNotifOpen(false)} className="text-xs text-[#0D9488] font-medium">
                      Close
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 text-xs">
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">10 Students Synced</p>
                      <p className="text-slate-500 mt-0.5">Grade 3 Sections A & B roster updated.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Session 2026 - 2027</p>
                      <p className="text-slate-500 mt-0.5">Active enrollment at 1,248 students.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Export Ready</p>
                      <p className="text-slate-500 mt-0.5">Use Export button for CSV snapshots.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => showToast('Students directory help guide opened.')}
              className="hidden sm:inline-flex p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Help"
            >
              <HelpCircle className="w-5 h-5" />
            </button>

            <div className="hidden md:flex items-center gap-2 pl-2 border-l border-[#E2E8F0] cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-[#0D9488] text-white text-xs font-bold flex items-center justify-center">
                AD
              </div>
              <span className="text-sm font-medium text-[#0F172A]">Administrator</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1600px] w-full mx-auto space-y-5">
          {/* Page Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Students</h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Manage all registered students, view their details, and perform key actions.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setImportModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg shadow-2xs transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-slate-600" />
                <span>Import Students</span>
              </button>
              <button
                onClick={() => handleExport()}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg shadow-2xs transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4 text-slate-600" />
                <span>Export</span>
              </button>
              <button
                onClick={openAddModal}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add New Student</span>
              </button>
            </div>
          </div>

          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {kpiCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500 truncate">{card.label}</div>
                    <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">{card.value}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Filter Bar Card */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-3 items-end">
              <div className="xl:col-span-3">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={draftSearch}
                    onChange={(e) => setDraftSearch(e.target.value)}
                    placeholder="Search by name, admission no, roll no..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                  />
                </div>
              </div>

              <div className="xl:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Academic Session</label>
                <select
                  value={draftSession}
                  onChange={(e) => setDraftSession(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  {SESSIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="xl:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Class</label>
                <select
                  value={draftClass}
                  onChange={(e) => setDraftClass(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="xl:col-span-1">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Section</label>
                <select
                  value={draftSection}
                  onChange={(e) => setDraftSection(e.target.value)}
                  className="w-full px-2.5 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  {SECTIONS.map((sec) => (
                    <option key={sec} value={sec}>{sec}</option>
                  ))}
                </select>
              </div>

              <div className="xl:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">Status</label>
                <select
                  value={draftStatus}
                  onChange={(e) => setDraftStatus(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  {STATUSES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div className="xl:col-span-2 flex items-center gap-2">
                <button
                  onClick={handleResetFilters}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  onClick={handleApplyFilters}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>Apply Filter</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bulk Selection Bar */}
          {selectedIds.length > 0 && (
            <div className="bg-[#0F172A] text-white rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
              <div className="text-sm font-medium">
                <span className="font-bold text-teal-400">{selectedIds.length}</span> student(s) selected
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleExport(selectedIds.length)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" /> Export Selected
                </button>
                <button
                  onClick={() => setBulkDeleteOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 hover:bg-rose-700 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete Selected
                </button>
                <button
                  onClick={() => setSelectedIds([])}
                  className="px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          {/* Data Table Card */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-[#E2E8F0] text-xs font-bold text-[#0F172A]">
                    <th className="w-12 px-4 py-3.5 text-center">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488] cursor-pointer"
                      />
                    </th>
                    <th className="w-12 px-3 py-3.5">#</th>
                    <th className="px-4 py-3.5">Student Name</th>
                    <th className="px-4 py-3.5">Admission No.</th>
                    <th className="px-4 py-3.5">Class</th>
                    <th className="px-4 py-3.5">Section</th>
                    <th className="px-4 py-3.5">Roll No.</th>
                    <th className="px-4 py-3.5">Gender</th>
                    <th className="px-4 py-3.5">Status</th>
                    <th className="w-32 px-4 py-3.5 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="px-6 py-12 text-center">
                        <div className="text-slate-400 text-sm font-medium">
                          No students match your current search or filter criteria.
                        </div>
                        <button
                          onClick={handleResetFilters}
                          className="mt-3 text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                        >
                          Reset all filters
                        </button>
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((student, idx) => {
                      const isSelected = selectedIds.includes(student.id);
                      const isMale = student.gender === 'Male';
                      return (
                        <tr
                          key={student.id}
                          className={`transition-colors ${
                            isSelected ? 'bg-teal-50/40' : 'hover:bg-slate-50/80'
                          }`}
                        >
                          <td className="px-4 py-3 text-center">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectRow(student.id)}
                              className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488] cursor-pointer"
                            />
                          </td>
                          <td className="px-3 py-3 text-slate-500 font-medium">{idx + 1}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ring-2 ring-white shadow-2xs ${
                                  isMale
                                    ? 'bg-sky-100 text-sky-700'
                                    : 'bg-rose-100 text-rose-700'
                                }`}
                              >
                                {getInitials(student.name)}
                              </div>
                              <span className="font-semibold text-[#0F172A]">{student.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 font-medium text-slate-700">{student.admissionNo}</td>
                          <td className="px-4 py-3 text-slate-700">{student.className}</td>
                          <td className="px-4 py-3 text-slate-700">{student.section}</td>
                          <td className="px-4 py-3 text-slate-700">{student.rollNo}</td>
                          <td className="px-4 py-3 text-slate-700">{student.gender}</td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${getStatusBadge(
                                student.status
                              )}`}
                            >
                              {student.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center justify-center gap-1 relative">
                              <button
                                onClick={() => setViewingStudent(student)}
                                title="View Details"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-[#0D9488] hover:bg-teal-50 transition-colors cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => openEditModal(student)}
                                title="Edit Student"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-sky-600 hover:bg-sky-50 transition-colors cursor-pointer"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setOpenMenuId(openMenuId === student.id ? null : student.id);
                                }}
                                title="More Actions"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </button>

                              {openMenuId === student.id && (
                                <div
                                  onClick={(e) => e.stopPropagation()}
                                  className="absolute right-2 top-9 w-44 bg-white border border-[#E2E8F0] rounded-xl shadow-xl z-20 py-1 text-left"
                                >
                                  <button
                                    onClick={() => handleToggleStatus(student)}
                                    className="w-full px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
                                  >
                                    {student.status === 'Active' ? (
                                      <ToggleLeft className="w-4 h-4 text-amber-500" />
                                    ) : (
                                      <ToggleRight className="w-4 h-4 text-emerald-600" />
                                    )}
                                    <span>
                                      Mark {student.status === 'Active' ? 'Inactive' : 'Active'}
                                    </span>
                                  </button>
                                  <button
                                    onClick={() => {
                                      setDeleteTarget(student);
                                      setOpenMenuId(null);
                                    }}
                                    className="w-full px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                    <span>Delete Student</span>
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
            <div className="px-4 sm:px-5 py-3.5 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-white">
              <div className="text-xs sm:text-sm text-slate-500">
                Showing <span className="font-semibold text-[#0F172A]">1</span> to{' '}
                <span className="font-semibold text-[#0F172A]">{filteredStudents.length}</span> of{' '}
                <span className="font-semibold text-[#0F172A]">1,248</span> students
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={perPage}
                  onChange={(e) => setPerPage(Number(e.target.value))}
                  className="px-3 py-1.5 text-xs font-medium bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
                >
                  <option value={10}>10 per page</option>
                  <option value={25}>25 per page</option>
                  <option value={50}>50 per page</option>
                </select>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-500 hover:bg-slate-50 cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {[1, 2, 3, 4].map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        currentPage === page
                          ? 'bg-[#0D9488] text-white shadow-sm'
                          : 'border border-[#E2E8F0] text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <span className="px-1.5 text-xs text-slate-400">...</span>
                  <button
                    onClick={() => setCurrentPage(125)}
                    className={`min-w-8 h-8 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      currentPage === 125
                        ? 'bg-[#0D9488] text-white shadow-sm'
                        : 'border border-[#E2E8F0] text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    125
                  </button>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(125, p + 1))}
                    className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-500 hover:bg-slate-50 cursor-pointer"
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Add / Edit Student Modal */}
      {formModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F172A]">
                {editingStudent ? 'Edit Student' : 'Add New Student'}
              </h3>
              <button
                onClick={() => setFormModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveStudent} className="p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                    placeholder="e.g. Ali Hassan"
                  />
                  {formErrors.name && <p className="text-[11px] text-rose-500 mt-1">{formErrors.name}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Admission No. <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.admissionNo}
                    onChange={(e) => setFormData({ ...formData, admissionNo: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                  />
                  {formErrors.admissionNo && <p className="text-[11px] text-rose-500 mt-1">{formErrors.admissionNo}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Roll No. <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.rollNo}
                    onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                  />
                  {formErrors.rollNo && <p className="text-[11px] text-rose-500 mt-1">{formErrors.rollNo}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Class</label>
                  <select
                    value={formData.className}
                    onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                  >
                    {CLASSES.filter((c) => c !== 'All Classes').map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Section</label>
                  <select
                    value={formData.section}
                    onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                  >
                    {['A', 'B', 'C'].map((sec) => (
                      <option key={sec} value={sec}>{sec}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Transferred">Transferred</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setFormModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  {editingStudent ? 'Save Changes' : 'Add Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Student Details Modal */}
      {viewingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F172A]">Student Details</h3>
              <button
                onClick={() => setViewingStudent(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-bold ${
                    viewingStudent.gender === 'Male'
                      ? 'bg-sky-100 text-sky-700'
                      : 'bg-rose-100 text-rose-700'
                  }`}
                >
                  {getInitials(viewingStudent.name)}
                </div>
                <div>
                  <div className="text-base font-bold text-[#0F172A]">{viewingStudent.name}</div>
                  <div className="text-xs text-slate-500">{viewingStudent.admissionNo} • {viewingStudent.className} ({viewingStudent.section})</div>
                  <span className={`inline-flex mt-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold ${getStatusBadge(viewingStudent.status)}`}>
                    {viewingStudent.status}
                  </span>
                </div>
              </div>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between"><dt className="text-slate-500">Roll No.</dt><dd className="font-semibold text-[#0F172A]">{viewingStudent.rollNo}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Gender</dt><dd className="font-semibold text-[#0F172A]">{viewingStudent.gender}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Academic Session</dt><dd className="font-semibold text-[#0F172A]">{viewingStudent.session}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Guardian</dt><dd className="font-semibold text-[#0F172A]">{viewingStudent.guardian || 'N/A'}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Phone</dt><dd className="font-semibold text-[#0F172A]">{viewingStudent.phone || 'N/A'}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Email</dt><dd className="font-semibold text-[#0F172A]">{viewingStudent.email || 'N/A'}</dd></div>
              </dl>
              <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                <button
                  onClick={() => {
                    const s = viewingStudent;
                    setViewingStudent(null);
                    openEditModal(s);
                  }}
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Import Students Modal */}
      {importModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F172A]">Import Students</h3>
              <button
                onClick={() => setImportModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleImportSubmit} className="p-5 space-y-4">
              <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-[#E2E8F0] hover:border-[#0D9488] rounded-xl bg-slate-50/60 cursor-pointer transition-colors">
                <FileSpreadsheet className="w-10 h-10 text-[#0D9488] mb-2" />
                <span className="text-sm font-semibold text-[#0F172A]">
                  {importFileName || 'Click to upload CSV or Excel file'}
                </span>
                <span className="text-xs text-slate-500 mt-1">Supports .csv, .xlsx (mock import)</span>
                <input
                  type="file"
                  accept=".csv,.xlsx"
                  className="hidden"
                  onChange={(e) => setImportFileName(e.target.files?.[0]?.name || '')}
                />
              </label>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setImportModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Start Import
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Single Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-sm p-6">
            <div className="w-11 h-11 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">Delete Student Record?</h3>
            <p className="text-sm text-slate-500 mt-1.5">
              Are you sure you want to delete <span className="font-semibold text-[#0F172A]">{deleteTarget.name}</span> ({deleteTarget.admissionNo})?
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

      {/* Bulk Delete Confirmation Modal */}
      {bulkDeleteOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-sm p-6">
            <div className="w-11 h-11 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">Delete {selectedIds.length} Students?</h3>
            <p className="text-sm text-slate-500 mt-1.5">
              This will remove all selected student records from the current table view.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setBulkDeleteOpen(false)}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleBulkDelete}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
              >
                Delete Selected
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0F172A] text-white text-sm font-medium shadow-xl border border-slate-700">
          <CheckCircle2 className={`w-4 h-4 shrink-0 ${toast.type === 'error' ? 'text-rose-400' : 'text-teal-400'}`} />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}