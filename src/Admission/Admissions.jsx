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
  ChevronsLeft,
  Menu,
  X,
  Search,
  Bell,
  HelpCircle,
  MoreVertical,
  Calendar,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Building2,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Download,
  Printer,
  Check,
} from 'lucide-react';

// Exact initial 10 admissions records
const INITIAL_ADMISSIONS = [
  { id: 1, name: 'Ahmed Khan', relation: 'S/O', guardian: 'Muhammad Khan', admissionNo: 'ADM-1248', className: 'Grade 8', gender: 'Male', date: '17 Dec 2026', session: '2026 - 2027', status: 'Enrolled', phone: '+92 300 1234567' },
  { id: 2, name: 'Ayesha Ali', relation: 'D/O', guardian: 'Imran Ali', admissionNo: 'ADM-1247', className: 'Grade 5', gender: 'Female', date: '16 Dec 2026', session: '2026 - 2027', status: 'Enrolled', phone: '+92 321 7654321' },
  { id: 3, name: 'Hamza Ahmed', relation: 'S/O', guardian: 'Arif Ahmed', admissionNo: 'ADM-1246', className: 'Grade 3', gender: 'Male', date: '16 Dec 2026', session: '2026 - 2027', status: 'Enrolled', phone: '+92 333 9876543' },
  { id: 4, name: 'Fatima Noor', relation: 'D/O', guardian: 'Salman Noor', admissionNo: 'ADM-1245', className: 'Grade 7', gender: 'Female', date: '15 Dec 2026', session: '2026 - 2027', status: 'Enrolled', phone: '+92 345 2345678' },
  { id: 5, name: 'Ali Raza', relation: 'S/O', guardian: 'Naveed Raza', admissionNo: 'ADM-1244', className: 'Grade 2', gender: 'Male', date: '15 Dec 2026', session: '2026 - 2027', status: 'Enrolled', phone: '+92 301 8765432' },
  { id: 6, name: 'Zara Sheikh', relation: 'D/O', guardian: 'Usman Sheikh', admissionNo: 'ADM-1243', className: 'Grade 6', gender: 'Female', date: '14 Dec 2026', session: '2026 - 2027', status: 'Application', phone: '+92 312 4567890' },
  { id: 7, name: 'Bilal Hussain', relation: 'S/O', guardian: 'Farhan Hussain', admissionNo: 'ADM-1242', className: 'Grade 4', gender: 'Male', date: '14 Dec 2026', session: '2026 - 2027', status: 'Application', phone: '+92 302 9988776' },
  { id: 8, name: 'Hira Saleem', relation: 'D/O', guardian: 'Saleem Ahmed', admissionNo: 'ADM-1241', className: 'Grade 1', gender: 'Female', date: '13 Dec 2026', session: '2026 - 2027', status: 'Application', phone: '+92 334 5566778' },
  { id: 9, name: 'Danish Ali', relation: 'S/O', guardian: 'Khalid Ali', admissionNo: 'ADM-1240', className: 'Grade 9', gender: 'Male', date: '12 Dec 2026', session: '2026 - 2027', status: 'Enrolled', phone: '+92 322 3344556' },
  { id: 10, name: 'Mariam Khan', relation: 'D/O', guardian: 'Tariq Khan', admissionNo: 'ADM-1239', className: 'Grade 5', gender: 'Female', date: '12 Dec 2026', session: '2026 - 2027', status: 'Cancelled', phone: '+92 341 6677889' },
];

// Sidebar navigation in exact required order (Communication completely removed)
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

const CAMPUSES = ['Main Campus', 'North Campus', 'DHA Campus'];
const SESSIONS = ['2026 - 2027', '2025 - 2026'];
const CLASSES = ['All Classes', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9'];
const STATUS_OPTIONS = ['All Status', 'Enrolled', 'Application', 'Cancelled'];
const AVATAR_COLORS = [
  'bg-teal-100 text-teal-700',
  'bg-sky-100 text-sky-700',
  'bg-indigo-100 text-indigo-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
  'bg-emerald-100 text-emerald-700',
];

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');
}

export default function Admissions() {
  // Layout state
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('admissions');
  const [academicsMenuOpen, setAcademicsMenuOpen] = useState(true);
  const [selectedCampus, setSelectedCampus] = useState('Main Campus');
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // Admissions data & selection
  const [admissions, setAdmissions] = useState(INITIAL_ADMISSIONS);
  const [selectedIds, setSelectedIds] = useState([]);

  // Tabs & Filters
  const [activeTab, setActiveTab] = useState('All Admissions');
  const [sessionFilter, setSessionFilter] = useState('2026 - 2027');
  const [classFilter, setClassFilter] = useState('All Classes');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [dateFilter, setDateFilter] = useState('');
  const [globalSearch, setGlobalSearch] = useState('');
  const [tableSearch, setTableSearch] = useState('');

  // Pagination state
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Modals state
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [wizardError, setWizardError] = useState('');
  const [wizardForm, setWizardForm] = useState({
    name: '',
    guardian: '',
    relation: 'S/O',
    gender: 'Male',
    className: 'Grade 1',
    date: '20 Dec 2026',
    session: '2026 - 2027',
    status: 'Application',
    phone: '',
  });

  const [viewRecord, setViewRecord] = useState(null);
  const [editRecord, setEditRecord] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', className: 'Grade 1', gender: 'Male', status: 'Enrolled' });
  const [deleteRecord, setDeleteRecord] = useState(null);
  const [reportsOpen, setReportsOpen] = useState(false);

  // Toast feedback
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  // Baseline badge counts synced with live additions/updates/deletes
  const baseAppDelta = admissions.filter((a) => a.status === 'Application').length - 3;
  const baseEnrDelta = admissions.filter((a) => a.status === 'Enrolled').length - 6;
  const baseCanDelta = admissions.filter((a) => a.status === 'Cancelled').length - 1;

  const tabCounts = {
    'All Admissions': null,
    Applications: Math.max(0, 12 + baseAppDelta),
    Enrolled: Math.max(0, 1248 + baseEnrDelta),
    Cancelled: Math.max(0, 18 + baseCanDelta),
  };

  // Filtered rows
  const filteredAdmissions = useMemo(() => {
    const qGlobal = globalSearch.trim().toLowerCase();
    const qTable = tableSearch.trim().toLowerCase();
    const qDate = dateFilter.trim().toLowerCase();

    return admissions.filter((item) => {
      if (activeTab === 'Applications' && item.status !== 'Application') return false;
      if (activeTab === 'Enrolled' && item.status !== 'Enrolled') return false;
      if (activeTab === 'Cancelled' && item.status !== 'Cancelled') return false;

      if (sessionFilter && item.session !== sessionFilter) return false;
      if (classFilter !== 'All Classes' && item.className !== classFilter) return false;
      if (statusFilter !== 'All Status' && item.status !== statusFilter) return false;
      if (qDate && !item.date.toLowerCase().includes(qDate)) return false;

      if (
        qGlobal &&
        !`${item.name} ${item.guardian} ${item.admissionNo} ${item.className}`.toLowerCase().includes(qGlobal)
      ) {
        return false;
      }
      if (
        qTable &&
        !`${item.name} ${item.guardian} ${item.admissionNo} ${item.className}`.toLowerCase().includes(qTable)
      ) {
        return false;
      }

      return true;
    });
  }, [admissions, activeTab, sessionFilter, classFilter, statusFilter, dateFilter, globalSearch, tableSearch]);

  // Paginated rows
  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAdmissions.slice(start, start + pageSize);
  }, [filteredAdmissions, currentPage, pageSize]);

  // Selection helpers
  const allVisibleSelected =
    paginatedRows.length > 0 && paginatedRows.every((row) => selectedIds.includes(row.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !paginatedRows.some((r) => r.id === id)));
    } else {
      const visibleIds = paginatedRows.map((r) => r.id);
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]));
  };

  // Bulk actions
  const handleBulkEnroll = () => {
    setAdmissions((prev) =>
      prev.map((item) => (selectedIds.includes(item.id) ? { ...item, status: 'Enrolled' } : item))
    );
    showToast(`Marked ${selectedIds.length} selected record(s) as Enrolled.`);
    setSelectedIds([]);
  };

  const handleBulkDelete = () => {
    const count = selectedIds.length;
    setAdmissions((prev) => prev.filter((item) => !selectedIds.includes(item.id)));
    showToast(`Deleted ${count} selected record(s).`, 'error');
    setSelectedIds([]);
  };

  // Wizard actions
  const openWizard = () => {
    setWizardStep(1);
    setWizardError('');
    setWizardForm({
      name: '',
      guardian: '',
      relation: 'S/O',
      gender: 'Male',
      className: 'Grade 1',
      date: '20 Dec 2026',
      session: '2026 - 2027',
      status: 'Application',
      phone: '',
    });
    setWizardOpen(true);
  };

  const handleWizardNext = () => {
    if (wizardStep === 1) {
      if (!wizardForm.name.trim() || !wizardForm.guardian.trim()) {
        setWizardError('Please enter both Student Full Name and Father/Guardian Name.');
        return;
      }
      setWizardError('');
      setWizardStep(2);
    } else if (wizardStep === 2) {
      if (!wizardForm.phone.trim()) {
        setWizardError('Please provide a valid contact phone number.');
        return;
      }
      setWizardError('');
      setWizardStep(3);
    }
  };

  const handleWizardSubmit = () => {
    const nextNo = 1239 + admissions.length;
    const newRecord = {
      id: Date.now(),
      name: wizardForm.name.trim(),
      relation: wizardForm.relation,
      guardian: wizardForm.guardian.trim(),
      admissionNo: `ADM-${nextNo}`,
      className: wizardForm.className,
      gender: wizardForm.gender,
      date: wizardForm.date || '20 Dec 2026',
      session: wizardForm.session,
      status: wizardForm.status,
      phone: wizardForm.phone.trim(),
    };
    setAdmissions((prev) => [newRecord, ...prev]);
    setWizardOpen(false);
    setActiveTab('All Admissions');
    setCurrentPage(1);
    showToast(`Admission created for ${newRecord.name} (${newRecord.admissionNo}).`);
  };

  // Edit actions
  const openEditModal = (record) => {
    setEditRecord(record);
    setEditForm({
      name: record.name,
      className: record.className,
      gender: record.gender,
      status: record.status,
    });
  };

  const handleEditSave = (e) => {
    e.preventDefault();
    if (!editForm.name.trim()) return;
    setAdmissions((prev) =>
      prev.map((item) =>
        item.id === editRecord.id
          ? { ...item, name: editForm.name.trim(), className: editForm.className, gender: editForm.gender, status: editForm.status }
          : item
      )
    );
    showToast(`Updated admission record for ${editForm.name.trim()}.`);
    setEditRecord(null);
  };

  // Delete action
  const confirmDelete = () => {
    if (!deleteRecord) return;
    setAdmissions((prev) => prev.filter((item) => item.id !== deleteRecord.id));
    setSelectedIds((prev) => prev.filter((id) => id !== deleteRecord.id));
    showToast(`Deleted ${deleteRecord.name} (${deleteRecord.admissionNo}).`, 'error');
    setDeleteRecord(null);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex font-sans antialiased">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Reusable Collapsible Sidebar (#0F172A) */}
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
        {/* Footer User Profile */}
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
              <span className="font-semibold text-[#0F172A]">Admissions</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-end max-w-2xl">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => {
                  setGlobalSearch(e.target.value);
                  setCurrentPage(1);
                }}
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
                      <p className="font-semibold text-[#0F172A]">New Application Received</p>
                      <p className="text-slate-500 mt-0.5">Zara Sheikh applied for Grade 6.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Enrollment Confirmed</p>
                      <p className="text-slate-500 mt-0.5">Ahmed Khan (ADM-1248) is enrolled.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Session 2026 - 2027</p>
                      <p className="text-slate-500 mt-0.5">Admissions window closes on 31 Dec.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => showToast('Vertexia Admissions Help Center opened.')}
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

        {/* Main Content — 02 / Admissions */}
        <main className="flex-1 p-4 sm:p-6 space-y-5 max-w-[1600px] w-full mx-auto">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Admissions</h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Manage new admissions, applications and enrollment.
              </p>
            </div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <button
                onClick={() => setReportsOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg shadow-2xs transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-slate-600" />
                <span>Admission Reports</span>
              </button>
              <button
  onClick={() => navigate('/admission-form-1')}
  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-sm transition-colors cursor-pointer"
>
  <Plus className="w-4 h-4" />
  <span>New Admission</span>
</button>
            </div>
          </div>

          {/* Status Tabs with live badge counts */}
          <div className="border-b border-[#E2E8F0] overflow-x-auto">
            <div className="flex items-center gap-6 min-w-max">
              {['All Admissions', 'Applications', 'Enrolled', 'Cancelled'].map((tab) => {
                const isActive = activeTab === tab;
                const count = tabCounts[tab];
                return (
                  <button
                    key={tab}
                    onClick={() => {
                      setActiveTab(tab);
                      setCurrentPage(1);
                    }}
                    className={`relative pb-3 text-sm font-semibold transition-colors flex items-center gap-2 cursor-pointer ${
                      isActive ? 'text-[#0D9488]' : 'text-slate-500 hover:text-[#0F172A]'
                    }`}
                  >
                    <span>{tab}</span>
                    {count !== null && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          isActive
                            ? 'bg-teal-50 text-[#0D9488]'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {count.toLocaleString()}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0D9488] rounded-t-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filter Bar */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
              <div className="lg:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                  Academic Session
                </label>
                <select
                  value={sessionFilter}
                  onChange={(e) => {
                    setSessionFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                >
                  {SESSIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                  Class
                </label>
                <select
                  value={classFilter}
                  onChange={(e) => {
                    setClassFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                >
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                >
                  {STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-3">
                <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                  Admission Date
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={dateFilter}
                    onChange={(e) => {
                      setDateFilter(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Select date range"
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                  />
                </div>
              </div>

              <div className="lg:col-span-3">
                <label className="block text-[11px] font-semibold text-slate-500 uppercase tracking-wide mb-1.5">
                  Search
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={tableSearch}
                    onChange={(e) => {
                      setTableSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Search by name, admission no..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bulk Action Bar (shown when rows are selected) */}
          {selectedIds.length > 0 && (
            <div className="bg-[#0F172A] text-white rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
              <div className="text-sm font-medium">
                <span className="font-bold text-teal-400">{selectedIds.length}</span> record(s) selected
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleBulkEnroll}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0D9488] hover:bg-[#0F766E] transition-colors cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" /> Mark Enrolled
                </button>
                <button
                  onClick={handleBulkDelete}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-700 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete Selected
                </button>
                <button
                  onClick={() => setSelectedIds([])}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          {/* Admissions Data Table Card */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[920px]">
                <thead>
                  <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="py-3.5 pl-4 pr-2 w-10">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={toggleSelectAll}
                        className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488] cursor-pointer"
                        aria-label="Select all"
                      />
                    </th>
                    <th className="py-3.5 px-3 w-12">#</th>
                    <th className="py-3.5 px-3">Student Name</th>
                    <th className="py-3.5 px-3">Admission No.</th>
                    <th className="py-3.5 px-3">Class</th>
                    <th className="py-3.5 px-3">Gender</th>
                    <th className="py-3.5 px-3">Date</th>
                    <th className="py-3.5 px-3">Status</th>
                    <th className="py-3.5 pl-3 pr-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {paginatedRows.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-12 text-center">
                        <div className="flex flex-col items-center justify-center text-slate-400">
                          <Search className="w-8 h-8 mb-2 opacity-50" />
                          <p className="text-sm font-semibold text-slate-600">No admissions found</p>
                          <p className="text-xs mt-1">Try adjusting your search or filter criteria.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginatedRows.map((student, idx) => {
                      const isSelected = selectedIds.includes(student.id);
                      const avatarColor = AVATAR_COLORS[idx % AVATAR_COLORS.length];
                      const rowNum = (currentPage - 1) * pageSize + idx + 1;

                      return (
                        <tr
                          key={student.id}
                          className={`transition-colors ${
                            isSelected ? 'bg-teal-50/40' : 'hover:bg-slate-50/80'
                          }`}
                        >
                          <td className="py-3.5 pl-4 pr-2">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectRow(student.id)}
                              className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488] cursor-pointer"
                              aria-label={`Select ${student.name}`}
                            />
                          </td>
                          <td className="py-3.5 px-3 text-slate-500 font-medium">{rowNum}</td>
                          <td className="py-3.5 px-3">
                            <div className="flex items-center gap-3">
                              <div
                                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${avatarColor}`}
                              >
                                {getInitials(student.name)}
                              </div>
                              <div className="min-w-0">
                                <div className="font-semibold text-[#0F172A] truncate">{student.name}</div>
                                <div className="text-xs text-slate-500 truncate">
                                  {student.relation} {student.guardian}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-3 font-medium text-slate-700">{student.admissionNo}</td>
                          <td className="py-3.5 px-3 text-slate-700">{student.className}</td>
                          <td className="py-3.5 px-3">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                student.gender === 'Male'
                                  ? 'bg-sky-50 text-sky-700'
                                  : 'bg-pink-50 text-pink-700'
                              }`}
                            >
                              {student.gender}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-slate-600">{student.date}</td>
                          <td className="py-3.5 px-3">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                                student.status === 'Enrolled'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : student.status === 'Application'
                                  ? 'bg-amber-50 text-amber-700'
                                  : 'bg-rose-50 text-rose-700'
                              }`}
                            >
                              {student.status}
                            </span>
                          </td>
                          <td className="py-3.5 pl-3 pr-4 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button
                                onClick={() => setViewRecord(student)}
                                className="p-1.5 rounded-md text-slate-500 hover:text-[#0D9488] hover:bg-teal-50 transition-colors cursor-pointer"
                                title="View"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => openEditModal(student)}
                                className="p-1.5 rounded-md text-slate-500 hover:text-sky-600 hover:bg-sky-50 transition-colors cursor-pointer"
                                title="Edit"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setDeleteRecord(student)}
                                className="p-1.5 rounded-md text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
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
              <div className="text-xs text-slate-500 font-medium">
                Showing{' '}
                <span className="font-semibold text-[#0F172A]">
                  {paginatedRows.length === 0 ? 0 : (currentPage - 1) * pageSize + 1}
                </span>{' '}
                to{' '}
                <span className="font-semibold text-[#0F172A]">
                  {Math.min(currentPage * pageSize, filteredAdmissions.length)}
                </span>{' '}
                of{' '}
                <span className="font-semibold text-[#0F172A]">
                  {filteredAdmissions.length === 10 ? '1,248' : filteredAdmissions.length}
                </span>{' '}
                entries
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="px-2.5 py-1.5 text-xs font-medium bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 cursor-pointer"
                >
                  <option value={5}>5 per page</option>
                  <option value={10}>10 per page</option>
                  <option value={20}>20 per page</option>
                </select>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage(1)}
                    className="p-1.5 rounded-lg border border-[#E2E8F0] text-slate-500 hover:bg-slate-50 cursor-pointer"
                    aria-label="First page"
                  >
                    <ChevronsLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="p-1.5 rounded-lg border border-[#E2E8F0] text-slate-500 hover:bg-slate-50 cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>

                  {[1, 2, 3, 4, 5].map((p) => (
                    <button
                      key={p}
                      onClick={() => {
                        setCurrentPage(1);
                        if (p !== 1) showToast(`Showing page ${p} (demo dataset loaded).`);
                      }}
                      className={`w-7 h-7 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        p === 1
                          ? 'bg-[#0D9488] text-white'
                          : 'border border-transparent text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <span className="px-1 text-xs text-slate-400">...</span>
                  <button
                    onClick={() => showToast('Page 125 preview.')}
                    className="px-2 h-7 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    125
                  </button>
                  <button
                    onClick={() => showToast('Next page preview.')}
                    className="p-1.5 rounded-lg border border-[#E2E8F0] text-slate-500 hover:bg-slate-50 cursor-pointer"
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Multi-Step New Admission Wizard Modal */}
      {wizardOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#0F172A]">New Student Admission</h3>
                <p className="text-xs text-slate-500 mt-0.5">Step {wizardStep} of 3</p>
              </div>
              <button
                onClick={() => setWizardOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Stepper Progress */}
            <div className="px-6 py-3 bg-slate-50 border-b border-[#E2E8F0] flex items-center justify-between text-xs font-semibold">
              {[
                { num: 1, label: 'Student Info' },
                { num: 2, label: 'Admission Details' },
                { num: 3, label: 'Review & Submit' },
              ].map((s) => (
                <div
                  key={s.num}
                  className={`flex items-center gap-2 ${
                    wizardStep === s.num
                      ? 'text-[#0D9488]'
                      : wizardStep > s.num
                      ? 'text-emerald-600'
                      : 'text-slate-400'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                      wizardStep === s.num
                        ? 'bg-[#0D9488] text-white'
                        : wizardStep > s.num
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {wizardStep > s.num ? <Check className="w-3.5 h-3.5" /> : s.num}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="p-6 space-y-4">
              {wizardError && (
                <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs font-medium text-rose-700">
                  {wizardError}
                </div>
              )}

              {wizardStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={wizardForm.name}
                      onChange={(e) => setWizardForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder="e.g. Saad Mahmood"
                      className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Relation</label>
                      <select
                        value={wizardForm.relation}
                        onChange={(e) => setWizardForm((f) => ({ ...f, relation: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                      >
                        <option value="S/O">S/O</option>
                        <option value="D/O">D/O</option>
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Father / Guardian Name *</label>
                      <input
                        type="text"
                        value={wizardForm.guardian}
                        onChange={(e) => setWizardForm((f) => ({ ...f, guardian: e.target.value }))}
                        placeholder="e.g. Mahmood Ahmed"
                        className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 focus:border-[#0D9488]"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Gender</label>
                      <select
                        value={wizardForm.gender}
                        onChange={(e) => setWizardForm((f) => ({ ...f, gender: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Class</label>
                      <select
                        value={wizardForm.className}
                        onChange={(e) => setWizardForm((f) => ({ ...f, className: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                      >
                        {CLASSES.filter((c) => c !== 'All Classes').map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Admission Date</label>
                      <input
                        type="text"
                        value={wizardForm.date}
                        onChange={(e) => setWizardForm((f) => ({ ...f, date: e.target.value }))}
                        placeholder="20 Dec 2026"
                        className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Academic Session</label>
                      <select
                        value={wizardForm.session}
                        onChange={(e) => setWizardForm((f) => ({ ...f, session: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                      >
                        {SESSIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                      <select
                        value={wizardForm.status}
                        onChange={(e) => setWizardForm((f) => ({ ...f, status: e.target.value }))}
                        className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                      >
                        <option value="Application">Application</option>
                        <option value="Enrolled">Enrolled</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Contact Phone *</label>
                      <input
                        type="text"
                        value={wizardForm.phone}
                        onChange={(e) => setWizardForm((f) => ({ ...f, phone: e.target.value }))}
                        placeholder="+92 300 1234567"
                        className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                      />
                    </div>
                  </div>
                </div>
              )}

              {wizardStep === 3 && (
                <div className="bg-slate-50 border border-[#E2E8F0] rounded-xl p-4 space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Student Name</span>
                    <span className="font-semibold text-[#0F172A]">{wizardForm.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Guardian</span>
                    <span className="font-semibold text-[#0F172A]">
                      {wizardForm.relation} {wizardForm.guardian}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Class / Gender</span>
                    <span className="font-semibold text-[#0F172A]">
                      {wizardForm.className} • {wizardForm.gender}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Session / Date</span>
                    <span className="font-semibold text-[#0F172A]">
                      {wizardForm.session} ({wizardForm.date})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Phone</span>
                    <span className="font-semibold text-[#0F172A]">{wizardForm.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Status</span>
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-teal-50 text-[#0D9488]">
                      {wizardForm.status}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-4 border-t border-[#E2E8F0] flex items-center justify-between bg-slate-50/50">
              <button
                onClick={() => (wizardStep === 1 ? setWizardOpen(false) : setWizardStep((s) => s - 1))}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {wizardStep === 1 ? 'Cancel' : 'Back'}
              </button>
              {wizardStep < 3 ? (
                <button
                  onClick={handleWizardNext}
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Next Step
                </button>
              ) : (
                <button
                  onClick={handleWizardSubmit}
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Submit Admission
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* View Student Modal */}
      {viewRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F172A]">Student Admission Card</h3>
              <button onClick={() => setViewRecord(null)} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-12 h-12 rounded-full bg-teal-100 text-[#0D9488] flex items-center justify-center font-bold text-base">
                  {getInitials(viewRecord.name)}
                </div>
                <div>
                  <div className="font-bold text-[#0F172A] text-base">{viewRecord.name}</div>
                  <div className="text-xs text-slate-500">
                    {viewRecord.relation} {viewRecord.guardian}
                  </div>
                </div>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Admission No.</span>
                <span className="font-semibold text-[#0F172A]">{viewRecord.admissionNo}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Class / Gender</span>
                <span className="font-semibold text-[#0F172A]">
                  {viewRecord.className} • {viewRecord.gender}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Admission Date</span>
                <span className="font-semibold text-[#0F172A]">{viewRecord.date}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Academic Session</span>
                <span className="font-semibold text-[#0F172A]">{viewRecord.session}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Phone</span>
                <span className="font-semibold text-[#0F172A]">{viewRecord.phone}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">Status</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700">
                  {viewRecord.status}
                </span>
              </div>
            </div>
            <div className="px-5 py-3.5 border-t border-[#E2E8F0] flex justify-end">
              <button
                onClick={() => setViewRecord(null)}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Admission Modal */}
      {editRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <form
            onSubmit={handleEditSave}
            className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F172A]">Edit Admission — {editRecord.admissionNo}</h3>
              <button
                type="button"
                onClick={() => setEditRecord(null)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Student Name</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Class</label>
                  <select
                    value={editForm.className}
                    onChange={(e) => setEditForm((f) => ({ ...f, className: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                  >
                    {CLASSES.filter((c) => c !== 'All Classes').map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Gender</label>
                  <select
                    value={editForm.gender}
                    onChange={(e) => setEditForm((f) => ({ ...f, gender: e.target.value }))}
                    className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Status</label>
                <select
                  value={editForm.status}
                  onChange={(e) => setEditForm((f) => ({ ...f, status: e.target.value }))}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30"
                >
                  <option value="Enrolled">Enrolled</option>
                  <option value="Application">Application</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            <div className="px-5 py-3.5 border-t border-[#E2E8F0] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditRecord(null)}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-sm p-6">
            <div className="w-11 h-11 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">Delete Admission Record?</h3>
            <p className="text-sm text-slate-500 mt-1.5">
              Are you sure you want to delete <span className="font-semibold text-[#0F172A]">{deleteRecord.name}</span> ({deleteRecord.admissionNo})? This action cannot be undone.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setDeleteRecord(null)}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admission Reports Modal */}
      {reportsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#0F172A]">Admission Reports Summary</h3>
              <button onClick={() => setReportsOpen(false)} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-100">
                  <div className="text-xl font-bold text-amber-700">{tabCounts.Applications}</div>
                  <div className="text-[11px] font-medium text-amber-600 mt-0.5">Applications</div>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                  <div className="text-xl font-bold text-emerald-700">97.6%</div>
                  <div className="text-[11px] font-medium text-emerald-600 mt-0.5">Enrolled Rate</div>
                </div>
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-100">
                  <div className="text-xl font-bold text-rose-700">{tabCounts.Cancelled}</div>
                  <div className="text-[11px] font-medium text-rose-600 mt-0.5">Cancelled</div>
                </div>
              </div>
              <p className="text-xs text-slate-500">
                Session <span className="font-semibold text-[#0F172A]">{sessionFilter}</span> — {selectedCampus}. Export options generate mock reports for demonstration.
              </p>
              <div className="flex items-center gap-2.5 pt-2">
                <button
                  onClick={() => {
                    showToast('Admissions report exported as CSV (mock).');
                    setReportsOpen(false);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  <Download className="w-4 h-4" /> Export CSV
                </button>
                <button
                  onClick={() => {
                    showToast('Sent admissions summary to print queue (mock).');
                    setReportsOpen(false);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border border-[#E2E8F0] text-[#0F172A] hover:bg-slate-50 cursor-pointer"
                >
                  <Printer className="w-4 h-4" /> Print
                </button>
              </div>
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