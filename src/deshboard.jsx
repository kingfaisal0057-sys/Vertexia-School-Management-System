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
  Menu,
  X,
  Search,
  Bell,
  HelpCircle,
  MoreVertical,
  Calendar,
  Coins,
  Plus,
  Eye,
  Pencil,
  Trash2,
  ArrowRight,
  Megaphone,
  Trophy,
  Building2,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';

// Initial mock data strictly matching the specification
const INITIAL_ADMISSIONS = [
  { id: 1, name: 'Ahmed Khan', admissionNo: 'ADM-1248', className: 'Grade 8', date: '17 Dec 2026', status: 'Active', guardian: 'Tariq Khan', phone: '+92 300 1234567' },
  { id: 2, name: 'Ayesha Ali', admissionNo: 'ADM-1247', className: 'Grade 5', date: '16 Dec 2026', status: 'Active', guardian: 'Imran Ali', phone: '+92 321 7654321' },
  { id: 3, name: 'Hamza Ahmed', admissionNo: 'ADM-1246', className: 'Grade 3', date: '16 Dec 2026', status: 'Active', guardian: 'Saeed Ahmed', phone: '+92 333 9876543' },
  { id: 4, name: 'Fatima Noor', admissionNo: 'ADM-1245', className: 'Grade 7', date: '15 Dec 2026', status: 'Active', guardian: 'Noor-ul-Hassan', phone: '+92 345 2345678' },
  { id: 5, name: 'Ali Raza', admissionNo: 'ADM-1244', className: 'Grade 2', date: '15 Dec 2026', status: 'Active', guardian: 'Raza Mehmood', phone: '+92 301 8765432' },
];

const NOTICES = [
  {
    id: 1,
    title: 'Winter Vacation Notice',
    description: 'School will remain closed from 24 Dec to 31 Dec 2026.',
    date: '17 Dec 2026',
    icon: Megaphone,
    iconBg: 'bg-sky-100 text-sky-600',
  },
  {
    id: 2,
    title: 'Monthly Fee Reminder',
    description: 'December fee is due by 20 Dec 2026.',
    date: '16 Dec 2026',
    icon: CalendarCheck,
    iconBg: 'bg-teal-100 text-teal-600',
  },
  {
    id: 3,
    title: 'Annual Sports Day',
    description: 'Sports Day will be held on 28 Dec 2026.',
    date: '15 Dec 2026',
    icon: Trophy,
    iconBg: 'bg-amber-100 text-amber-600',
  },
];

const FEE_DATA = {
  'This Year': [
    { month: 'Jan', value: 460000 },
    { month: 'Feb', value: 580000 },
    { month: 'Mar', value: 490000 },
    { month: 'Apr', value: 650000 },
    { month: 'May', value: 660000 },
    { month: 'Jun', value: 730000 },
    { month: 'Jul', value: 800000 },
    { month: 'Aug', value: 890000 },
    { month: 'Sep', value: 820000 },
    { month: 'Oct', value: 920000 },
    { month: 'Nov', value: 990000 },
    { month: 'Dec', value: 1080000 },
  ],
  'Last Year': [
    { month: 'Jan', value: 380000 },
    { month: 'Feb', value: 420000 },
    { month: 'Mar', value: 410000 },
    { month: 'Apr', value: 520000 },
    { month: 'May', value: 540000 },
    { month: 'Jun', value: 610000 },
    { month: 'Jul', value: 670000 },
    { month: 'Aug', value: 710000 },
    { month: 'Sep', value: 690000 },
    { month: 'Oct', value: 780000 },
    { month: 'Nov', value: 830000 },
    { month: 'Dec', value: 910000 },
  ],
};

// Navigation items — strictly preserving Reports & Certificates and omitting Communication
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

const CAMPUSES = ['Main Campus', 'North Campus', 'South Campus'];
const MONTHS = ['December 2026', 'November 2026', 'October 2026'];

export default function App() {
  // Layout & navigation state
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('dashboard');
  const [academicsMenuOpen, setAcademicsMenuOpen] = useState(false);
  const [selectedCampus, setSelectedCampus] = useState('Main Campus');
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('December 2026');
  const [feeYear, setFeeYear] = useState('This Year');
  const [hoveredBar, setHoveredBar] = useState(null);

  // Header & interactive popovers
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  // Admissions CRUD state
  const [admissions, setAdmissions] = useState(INITIAL_ADMISSIONS);
  const [admissionModal, setAdmissionModal] = useState({ open: false, mode: 'create', record: null });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, record: null });
  const [formState, setFormState] = useState({
    name: '',
    className: 'Grade 1',
    guardian: '',
    phone: '',
    status: 'Active',
  });
  const [formError, setFormError] = useState('');

  // Toast feedback state
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Internally consistent KPI numbers
  const totalStudents = 1243 + admissions.length; // 1248 initially
  const presentStudents = 1200;
  const absentStudents = totalStudents - presentStudents; // 48 initially
  const attendancePct = '96.4%';

  // Filtered table rows from global search
  const filteredAdmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return admissions;
    return admissions.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.admissionNo.toLowerCase().includes(q) ||
        a.className.toLowerCase().includes(q) ||
        a.status.toLowerCase().includes(q)
    );
  }, [admissions, searchQuery]);

  // Modal helpers
  const openCreateModal = () => {
    setFormState({ name: '', className: 'Grade 1', guardian: '', phone: '', status: 'Active' });
    setFormError('');
    setAdmissionModal({ open: true, mode: 'create', record: null });
  };

  const openViewModal = (record) => {
    setAdmissionModal({ open: true, mode: 'view', record });
  };

  const openEditModal = (record) => {
    setFormState({
      name: record.name,
      className: record.className,
      guardian: record.guardian || '',
      phone: record.phone || '',
      status: record.status,
    });
    setFormError('');
    setAdmissionModal({ open: true, mode: 'edit', record });
  };

  const handleSaveAdmission = (e) => {
    e.preventDefault();
    if (!formState.name.trim()) {
      setFormError('Student name is required.');
      return;
    }

    if (admissionModal.mode === 'create') {
      const nextNum = 1244 + admissions.length;
      const newRecord = {
        id: Date.now(),
        name: formState.name.trim(),
        admissionNo: `ADM-${nextNum}`,
        className: formState.className,
        date: '19 Dec 2026',
        status: formState.status,
        guardian: formState.guardian.trim() || 'Parent / Guardian',
        phone: formState.phone.trim() || '+92 300 0000000',
      };
      setAdmissions((prev) => [newRecord, ...prev]);
      showToast(`Admission created for ${newRecord.name} (${newRecord.admissionNo}).`);
    } else if (admissionModal.mode === 'edit' && admissionModal.record) {
      setAdmissions((prev) =>
        prev.map((item) =>
          item.id === admissionModal.record.id
            ? {
                ...item,
                name: formState.name.trim(),
                className: formState.className,
                guardian: formState.guardian.trim(),
                phone: formState.phone.trim(),
                status: formState.status,
              }
            : item
        )
      );
      showToast(`Updated record for ${formState.name.trim()}.`);
    }
    setAdmissionModal({ open: false, mode: 'create', record: null });
  };

  const confirmDelete = () => {
    if (!deleteDialog.record) return;
    const removed = deleteDialog.record;
    setAdmissions((prev) => prev.filter((item) => item.id !== removed.id));
    setDeleteDialog({ open: false, record: null });
    showToast(`Deleted admission record ${removed.admissionNo}.`, 'error');
  };

  // Bar chart helpers
  const chartData = FEE_DATA[feeYear];
  const maxFee = 1200000;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex font-sans antialiased">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar (#0F172A) */}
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

        {/* Campus Selector */}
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
                    showToast(`Switched to ${campus}`);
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

       
{/* Navigation Links */}
<nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5 custom-scrollbar">
  {NAV_ITEMS.map((item) => {
    const Icon = item.icon;
    const isActive = activeNav === item.id;

    return (
      <div key={item.id}>
        <button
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
            } else if (item.id === 'academics') {
              setAcademicsMenuOpen((prev) => !prev);
            } else {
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
            <Icon
              className={`w-4 h-4 shrink-0 ${
                isActive ? 'text-white' : 'text-slate-400'
              }`}
            />
            <span className="truncate">{item.label}</span>
          </div>

          {item.hasSub && (
            <ChevronDown
              className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                academicsMenuOpen && item.id === 'academics'
                  ? 'rotate-0'
                  : '-rotate-90'
              }`}
            />
          )}
        </button>

        {item.id === 'academics' && academicsMenuOpen && (
          <div className="ml-5 pl-3 border-l border-slate-700/80 py-1 space-y-0.5">
            {item.subItems.map((sub) => (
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
                className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-slate-600 shrink-0" />
                <span className="truncate">{sub.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  })}
</nav>

        {/* Bottom Admin Profile Card */}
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

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Left: Hamburger + Breadcrumb */}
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
              <span className="font-semibold text-[#0F172A]">Dashboard</span>
            </div>
          </div>

          {/* Center/Right: Global Search + Controls */}
          <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-end max-w-2xl">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search students, staff, fees, etc..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488] transition-all"
              />
            </div>

            {/* Notifications Popover */}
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
                <div className="absolute right-0 mt-2 w-80 bg-white border border-[#E2E8F0] rounded-xl shadow-xl z-40 overflow-hidden">
                  <div className="px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#0F172A]">Notifications</span>
                    <button
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-[#0D9488] font-medium hover:underline"
                    >
                      Close
                    </button>
                  </div>
                  <div className="divide-y divide-[#E2E8F0] max-h-72 overflow-y-auto">
                    {NOTICES.map((n) => (
                      <div key={n.id} className="px-4 py-3 hover:bg-slate-50 transition-colors">
                        <div className="text-xs font-semibold text-[#0F172A]">{n.title}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{n.description}</div>
                        <div className="text-[10px] text-slate-400 mt-1">{n.date}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => showToast('Vertexia Help Center is available 24/7.')}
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

        {/* Main Scrollable Dashboard Area */}
        <main className="flex-1 p-4 sm:p-6 space-y-5 max-w-[1600px] w-full mx-auto">
          {/* Page Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Dashboard</h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Welcome back! Here's what's happening at your school today.
              </p>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedMonth}
                  onChange={(e) => {
                    setSelectedMonth(e.target.value);
                    showToast(`Showing metrics for ${e.target.value}`);
                  }}
                  className="pl-9 pr-8 py-2 text-sm font-medium bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488] cursor-pointer"
                >
                  {MONTHS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={openCreateModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Admission</span>
              </button>
            </div>
          </div>

          {/* 4 KPI Cards Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {/* KPI 1 */}
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-medium text-slate-500">Total Students</div>
                <div className="flex items-baseline justify-between gap-2 mt-0.5">
                  <div className="text-xl font-bold text-[#0F172A]">{totalStudents.toLocaleString()}</div>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                    <TrendingUp className="w-3 h-3" /> +2.4%
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">Active enrollment</div>
              </div>
            </div>

            {/* KPI 2 */}
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                <UserCheck className="w-6 h-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-medium text-slate-500">Total Staff</div>
                <div className="flex items-baseline justify-between gap-2 mt-0.5">
                  <div className="text-xl font-bold text-[#0F172A]">86</div>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                    <TrendingUp className="w-3 h-3" /> +1.2%
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">Teaching & non-teaching</div>
              </div>
            </div>

            {/* KPI 3 */}
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Coins className="w-6 h-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-medium text-slate-500">Fee Collection</div>
                <div className="flex items-baseline justify-between gap-2 mt-0.5">
                  <div className="text-xl font-bold text-[#0F172A]">Rs. 845,000</div>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                    <TrendingUp className="w-3 h-3" /> +8.3%
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">Current month</div>
              </div>
            </div>

            {/* KPI 4 */}
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-medium text-slate-500">Today's Attendance</div>
                <div className="flex items-baseline justify-between gap-2 mt-0.5">
                  <div className="text-xl font-bold text-[#0F172A]">{attendancePct}</div>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                    <TrendingUp className="w-3 h-3" /> +0.9%
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">Present today</div>
              </div>
            </div>
          </div>

          {/* Middle Analytics & Quick Actions Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Fee Collection Overview Bar Chart */}
            <div className="lg:col-span-6 bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-2xs flex flex-col">
              <div className="flex items-start justify-between gap-2 mb-4">
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">Fee Collection Overview</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Monthly collection performance (PKR)</p>
                </div>
                <select
                  value={feeYear}
                  onChange={(e) => setFeeYear(e.target.value)}
                  className="px-2.5 py-1.5 text-xs font-medium bg-slate-50 border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 cursor-pointer"
                >
                  <option value="This Year">This Year</option>
                  <option value="Last Year">Last Year</option>
                </select>
              </div>

              <div className="flex-1 flex gap-3 min-h-[220px]">
                {/* Y-axis labels */}
                <div className="flex flex-col justify-between text-[11px] text-slate-400 font-medium pb-6 shrink-0 text-right w-9">
                  <span>1.2M</span>
                  <span>1.0M</span>
                  <span>800K</span>
                  <span>600K</span>
                  <span>400K</span>
                  <span>200K</span>
                  <span>0</span>
                </div>

                {/* Bars container */}
                <div className="flex-1 relative flex items-end justify-between gap-1.5 sm:gap-2 pb-6 border-l border-b border-slate-200 px-1">
                  {/* Horizontal grid lines */}
                  {[0, 1, 2, 3, 4, 5].map((line) => (
                    <div
                      key={line}
                      className="absolute left-0 right-0 border-t border-slate-100 pointer-events-none"
                      style={{ top: `${(line / 6) * (100 - 11)}%` }}
                    />
                  ))}

                  {chartData.map((d, idx) => {
                    const heightPct = Math.round((d.value / maxFee) * 100);
                    const isPeak = idx === chartData.length - 1;
                    const barColor = isPeak
                      ? 'bg-[#0D9488]'
                      : idx >= 9
                      ? 'bg-[#14B8A6]'
                      : idx >= 5
                      ? 'bg-[#2DD4BF]'
                      : 'bg-[#5EEAD4]';

                    return (
                      <div
                        key={d.month}
                        className="relative flex-1 flex flex-col items-center justify-end h-full group z-10"
                        onMouseEnter={() => setHoveredBar(d)}
                        onMouseLeave={() => setHoveredBar(null)}
                      >
                        {hoveredBar?.month === d.month && (
                          <div className="absolute -top-9 left-1/2 -translate-x-1/2 bg-[#0F172A] text-white text-[10px] font-semibold px-2 py-1 rounded-md shadow-md whitespace-nowrap pointer-events-none z-20">
                            Rs. {d.value.toLocaleString()}
                          </div>
                        )}
                        <div
                          className={`w-full max-w-[26px] rounded-t-md transition-all duration-300 group-hover:brightness-95 ${barColor}`}
                          style={{ height: `${heightPct}%` }}
                        />
                        <span className="absolute -bottom-5 text-[11px] text-slate-500 font-medium">
                          {d.month}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Student Attendance Donut Card */}
            <div className="lg:col-span-3 bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-2xs flex flex-col items-center justify-between">
              <div className="w-full">
                <h2 className="text-base font-bold text-[#0F172A]">Student Attendance</h2>
              </div>

              {/* Crisp SVG Donut */}
              <div className="relative w-40 h-40 my-3 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="48" fill="none" stroke="#E2E8F0" strokeWidth="14" />
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    fill="none"
                    stroke="#0D9488"
                    strokeWidth="14"
                    strokeDasharray={`${2 * Math.PI * 48 * 0.964} ${2 * Math.PI * 48}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-bold text-[#0F172A]">{attendancePct}</span>
                  <span className="text-xs text-slate-500 font-medium">Present</span>
                </div>
              </div>

              <div className="w-full space-y-2 text-xs pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-600 font-medium">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488]" /> Present
                  </span>
                  <span className="font-bold text-[#0F172A]">{presentStudents.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-600 font-medium">
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-300" /> Absent
                  </span>
                  <span className="font-bold text-[#0F172A]">{absentStudents.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions Card */}
            <div className="lg:col-span-3 bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-2xs flex flex-col">
              <h2 className="text-base font-bold text-[#0F172A] mb-3.5">Quick Actions</h2>
              <div className="flex flex-col gap-2.5 flex-1">
                <button
                  onClick={openCreateModal}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-semibold bg-[#0D9488] hover:bg-[#0F766E] text-white transition-colors shadow-2xs cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> New Admission
                </button>
                {[
                  { label: 'Collect Fee', icon: Wallet },
                  { label: 'Mark Attendance', icon: CalendarCheck },
                  { label: 'Add Student', icon: UserPlus },
                  { label: 'Add Staff', icon: Briefcase },
                  { label: 'Create Notice', icon: Megaphone },
                ].map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.label}
                      onClick={() => showToast(`Opened "${action.label}" quick workflow.`)}
                      className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-sm font-medium bg-white hover:bg-slate-50 text-[#0F172A] border border-[#E2E8F0] transition-colors cursor-pointer"
                    >
                      <Icon className="w-4 h-4 text-slate-500" /> {action.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Row: Recent Admissions & Notifications */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Recent Admissions Table */}
            <div className="lg:col-span-7 bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-2xs flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-[#0F172A]">Recent Admissions</h2>
                <button
                  onClick={() => showToast('Viewing all admissions records.')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] hover:text-[#0F766E] cursor-pointer"
                >
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto -mx-5 px-5">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-[#E2E8F0] text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                      <th className="py-2.5 pr-3 w-8">#</th>
                      <th className="py-2.5 pr-3">Student Name</th>
                      <th className="py-2.5 pr-3">Admission No.</th>
                      <th className="py-2.5 pr-3">Class</th>
                      <th className="py-2.5 pr-3">Date</th>
                      <th className="py-2.5 pr-3">Status</th>
                      <th className="py-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-[13px]">
                    {filteredAdmissions.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-slate-400">
                          No admission records match "{searchQuery}".
                        </td>
                      </tr>
                    ) : (
                      filteredAdmissions.map((student, index) => (
                        <tr key={student.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="py-3 pr-3 text-slate-500">{index + 1}</td>
                          <td className="py-3 pr-3 font-semibold text-[#0F172A]">{student.name}</td>
                          <td className="py-3 pr-3 text-slate-600">{student.admissionNo}</td>
                          <td className="py-3 pr-3 text-slate-600">{student.className}</td>
                          <td className="py-3 pr-3 text-slate-500">{student.date}</td>
                          <td className="py-3 pr-3">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                student.status === 'Active'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-amber-50 text-amber-700'
                              }`}
                            >
                              {student.status}
                            </span>
                          </td>
                          <td className="py-3 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button
                                onClick={() => openViewModal(student)}
                                className="p-1.5 rounded-md text-slate-500 hover:text-[#0D9488] hover:bg-teal-50 transition-colors"
                                title="View"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => openEditModal(student)}
                                className="p-1.5 rounded-md text-slate-500 hover:text-sky-600 hover:bg-sky-50 transition-colors"
                                title="Edit"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setDeleteDialog({ open: true, record: student })}
                                className="p-1.5 rounded-md text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Notifications & Notices Card */}
            <div className="lg:col-span-5 bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-2xs flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold text-[#0F172A]">Notifications & Notices</h2>
                <button
                  onClick={() => showToast('Viewing all school notices.')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] hover:text-[#0F766E] cursor-pointer"
                >
                  View All <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="divide-y divide-slate-100">
                {NOTICES.map((notice) => {
                  const Icon = notice.icon;
                  return (
                    <div
                      key={notice.id}
                      className="flex items-start gap-3.5 py-3.5 first:pt-1 last:pb-1 hover:bg-slate-50/70 -mx-2 px-2 rounded-lg transition-colors"
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${notice.iconBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#0F172A]">{notice.title}</h3>
                          <span className="text-[11px] text-slate-400 whitespace-nowrap shrink-0">
                            {notice.date}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{notice.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Create / Edit / View Admission Modal */}
      {admissionModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0]">
              <h3 className="text-base font-bold text-[#0F172A]">
                {admissionModal.mode === 'create'
                  ? 'New Student Admission'
                  : admissionModal.mode === 'edit'
                  ? 'Edit Admission Record'
                  : 'Student Admission Details'}
              </h3>
              <button
                onClick={() => setAdmissionModal({ open: false, mode: 'create', record: null })}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {admissionModal.mode === 'view' && admissionModal.record ? (
              <div className="p-5 space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Student Name</span>
                  <span className="font-semibold text-[#0F172A]">{admissionModal.record.name}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Admission No.</span>
                  <span className="font-semibold text-[#0F172A]">{admissionModal.record.admissionNo}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Class</span>
                  <span className="font-semibold text-[#0F172A]">{admissionModal.record.className}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Guardian</span>
                  <span className="font-semibold text-[#0F172A]">{admissionModal.record.guardian}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500">Contact</span>
                  <span className="font-semibold text-[#0F172A]">{admissionModal.record.phone}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500">Status</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                    {admissionModal.record.status}
                  </span>
                </div>
                <div className="pt-3 flex justify-end">
                  <button
                    onClick={() => setAdmissionModal({ open: false, mode: 'create', record: null })}
                    className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E]"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveAdmission} className="p-5 space-y-4">
                {formError && (
                  <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
                    {formError}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Student Name *</label>
                  <input
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="e.g. Zainab Tariq"
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Class</label>
                    <select
                      value={formState.className}
                      onChange={(e) => setFormState((s) => ({ ...s, className: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                    >
                      {['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'].map(
                        (g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                    <select
                      value={formState.status}
                      onChange={(e) => setFormState((s) => ({ ...s, status: e.target.value }))}
                      className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                    >
                      <option value="Active">Active</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Guardian Name</label>
                  <input
                    type="text"
                    value={formState.guardian}
                    onChange={(e) => setFormState((s) => ({ ...s, guardian: e.target.value }))}
                    placeholder="Father / Guardian name"
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={formState.phone}
                    onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                    placeholder="+92 300 1234567"
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                  />
                </div>
                <div className="pt-2 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setAdmissionModal({ open: false, mode: 'create', record: null })}
                    className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E]"
                  >
                    {admissionModal.mode === 'create' ? 'Save Admission' : 'Update Record'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteDialog.open && deleteDialog.record && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-sm p-6">
            <div className="w-11 h-11 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">Delete Admission Record?</h3>
            <p className="text-sm text-slate-500 mt-1.5">
              Are you sure you want to remove <span className="font-semibold text-[#0F172A]">{deleteDialog.record.name}</span> ({deleteDialog.record.admissionNo})? This action cannot be undone.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                onClick={() => setDeleteDialog({ open: false, record: null })}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700"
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
          <CheckCircle2 className={`w-4 h-4 shrink-0 ${toast.type === 'error' ? 'text-rose-400' : 'text-teal-400'}`} />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}