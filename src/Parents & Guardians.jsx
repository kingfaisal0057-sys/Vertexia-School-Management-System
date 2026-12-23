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
  Download,
  Upload,
  Plus,
  Link2,
  Mail,
  Phone,
  RotateCcw,
  Filter,
  Eye,
  Pencil,
  Trash2,
  FileSpreadsheet,
  ToggleLeft,
  User,
} from 'lucide-react';

// Sidebar navigation in EXACT required order (Communication completely omitted)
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

const CAMPUSES = ['Main Campus', 'North Campus', 'PECHS Campus'];
const RELATIONS = ['All Relations', 'Father', 'Mother', 'Guardian'];
const CLASSES = ['All Classes', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'];
const STATUS_OPTIONS = ['All Status', 'Active', 'Inactive'];

// Exact 10 initial records from screenshot
const INITIAL_PARENTS = [
  {
    id: 1,
    name: 'Muhammad Khan',
    relation: 'Father',
    linkedStudent: 'Ali Hassan (Grade 3 - A)',
    linkedClass: 'Grade 3',
    mobile: '0300-1234567',
    email: 'm.khan@email.com',
    cnic: '42101-1234567-1',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Ayesha Khan',
    relation: 'Mother',
    linkedStudent: 'Ali Hassan (Grade 3 - A)',
    linkedClass: 'Grade 3',
    mobile: '0301-9876543',
    email: 'ayesha@email.com',
    cnic: '42101-7654321-2',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Imran Ahmed',
    relation: 'Father',
    linkedStudent: 'Muhammad Bilal (Grade 3 - A)',
    linkedClass: 'Grade 3',
    mobile: '0333-4445566',
    email: 'imran@email.com',
    cnic: '42201-1122334-5',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Sadia Ahmed',
    relation: 'Mother',
    linkedStudent: 'Muhammad Bilal (Grade 3 - A)',
    linkedClass: 'Grade 3',
    mobile: '0334-5566778',
    email: 'sadia@email.com',
    cnic: '42201-3344556-6',
    status: 'Active',
  },
  {
    id: 5,
    name: 'Asad Ali',
    relation: 'Father',
    linkedStudent: 'Fatima Noor (Grade 3 - A)',
    linkedClass: 'Grade 3',
    mobile: '0321-9988776',
    email: 'asad@email.com',
    cnic: '42301-6677889-0',
    status: 'Active',
  },
  {
    id: 6,
    name: 'Farah Ali',
    relation: 'Mother',
    linkedStudent: 'Fatima Noor (Grade 3 - A)',
    linkedClass: 'Grade 3',
    mobile: '0308-1122445',
    email: 'farah@email.com',
    cnic: '42301-7788990-1',
    status: 'Active',
  },
  {
    id: 7,
    name: 'Rashid Malik',
    relation: 'Father',
    linkedStudent: 'Hamza Ali (Grade 3 - B)',
    linkedClass: 'Grade 3',
    mobile: '0312-3344556',
    email: 'rashid@email.com',
    cnic: '42102-2233445-9',
    status: 'Active',
  },
  {
    id: 8,
    name: 'Nadia Malik',
    relation: 'Mother',
    linkedStudent: 'Hamza Ali (Grade 3 - B)',
    linkedClass: 'Grade 3',
    mobile: '0336-7788990',
    email: 'nadia@email.com',
    cnic: '42102-9988776-4',
    status: 'Active',
  },
  {
    id: 9,
    name: 'Zeeshan Raza',
    relation: 'Father',
    linkedStudent: 'Zara Ahmed (Grade 3 - B)',
    linkedClass: 'Grade 3',
    mobile: '0300-5566778',
    email: 'zeeshan@email.com',
    cnic: '42203-4455667-8',
    status: 'Active',
  },
  {
    id: 10,
    name: 'Saba Raza',
    relation: 'Mother',
    linkedStudent: 'Zara Ahmed (Grade 3 - B)',
    linkedClass: 'Grade 3',
    mobile: '0309-6677889',
    email: 'saba@email.com',
    cnic: '42203-5566778-9',
    status: 'Active',
  },
];

const EMPTY_FORM = {
  name: '',
  relation: 'Father',
  linkedStudent: '',
  linkedClass: 'Grade 3',
  mobile: '',
  email: '',
  cnic: '',
  status: 'Active',
};

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

function getAvatarTone(relation) {
  if (relation === 'Mother') return 'bg-rose-100 text-rose-700 border-rose-200';
  if (relation === 'Guardian') return 'bg-teal-100 text-teal-700 border-teal-200';
  return 'bg-sky-100 text-sky-700 border-sky-200';
}

function getRelationBadge(relation) {
  if (relation === 'Mother') return 'bg-rose-50 text-rose-600 border border-rose-200/80';
  if (relation === 'Guardian') return 'bg-teal-50 text-teal-700 border border-teal-200/80';
  return 'bg-sky-50 text-sky-600 border border-sky-200/80';
}

export default function App() {
  const navigate = useNavigate();
  // Layout & navigation state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('parents');
  const [academicsMenuOpen, setAcademicsMenuOpen] = useState(true);
  const [selectedCampus, setSelectedCampus] = useState('Main Campus');
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Table data & selection
  const [parents, setParents] = useState(INITIAL_PARENTS);
  const [selectedIds, setSelectedIds] = useState([]);
  const [openMenuId, setOpenMenuId] = useState(null);

  // Global search & filter state (draft vs applied)
  const [globalSearch, setGlobalSearch] = useState('');
  const [filterDraft, setFilterDraft] = useState({
    search: '',
    relation: 'All Relations',
    linkedClass: 'All Classes',
    status: 'All Status',
  });
  const [appliedFilter, setAppliedFilter] = useState({
    search: '',
    relation: 'All Relations',
    linkedClass: 'All Classes',
    status: 'All Status',
  });

  // Pagination state
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Modal & dialog state
  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [formErrors, setFormErrors] = useState({});

  const [viewRecord, setViewRecord] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null); // single record or 'bulk'
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importDragActive, setImportDragActive] = useState(false);
  const [importFileName, setImportFileName] = useState('');

  // Toast feedback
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

  // Close row kebab menus when clicking outside
  useEffect(() => {
    const handleClickOutside = () => setOpenMenuId(null);
    if (openMenuId !== null) {
      window.addEventListener('click', handleClickOutside);
      return () => window.removeEventListener('click', handleClickOutside);
    }
  }, [openMenuId]);

  // Filtered records combining global header search + applied filter bar
  const filteredParents = useMemo(() => {
    const q = (appliedFilter.search || globalSearch).trim().toLowerCase();
    return parents.filter((row) => {
      if (appliedFilter.relation !== 'All Relations' && row.relation !== appliedFilter.relation) {
        return false;
      }
      if (appliedFilter.linkedClass !== 'All Classes' && row.linkedClass !== appliedFilter.linkedClass) {
        return false;
      }
      if (appliedFilter.status !== 'All Status' && row.status !== appliedFilter.status) {
        return false;
      }
      if (q) {
        const haystack = [
          row.name,
          row.cnic,
          row.mobile,
          row.email,
          row.linkedStudent,
          row.relation,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [parents, appliedFilter, globalSearch]);

  const allVisibleSelected =
    filteredParents.length > 0 && filteredParents.every((r) => selectedIds.includes(r.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredParents.map((r) => r.id));
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleApplyFilter = () => {
    setAppliedFilter({ ...filterDraft });
    setCurrentPage(1);
    setSelectedIds([]);
    showToast('Filters applied.');
  };

  const handleResetFilter = () => {
    const reset = {
      search: '',
      relation: 'All Relations',
      linkedClass: 'All Classes',
      status: 'All Status',
    };
    setFilterDraft(reset);
    setAppliedFilter(reset);
    setGlobalSearch('');
    setCurrentPage(1);
    setSelectedIds([]);
    showToast('Filters reset to default.');
  };

  // CSV export helper
  const exportToCsv = (rows, fileLabel = 'vertexia_parents_guardians.csv') => {
    const headers = ['ID', 'Name', 'Relation', 'Linked Student', 'Mobile No.', 'Email', 'CNIC', 'Status'];
    const csvLines = [
      headers.join(','),
      ...rows.map((r) =>
        [
          r.id,
          `"${r.name}"`,
          r.relation,
          `"${r.linkedStudent}"`,
          r.mobile,
          r.email,
          r.cnic,
          r.status,
        ].join(',')
      ),
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileLabel;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Exported ${rows.length} record(s) to CSV.`);
  };

  // Add / Edit modal handlers
  const openAddModal = () => {
    setEditingRecord(null);
    setFormData(EMPTY_FORM);
    setFormErrors({});
    setFormModalOpen(true);
  };

  const openEditModal = (record) => {
    setEditingRecord(record);
    setFormData({
      name: record.name,
      relation: record.relation,
      linkedStudent: record.linkedStudent,
      linkedClass: record.linkedClass,
      mobile: record.mobile,
      email: record.email,
      cnic: record.cnic,
      status: record.status,
    });
    setFormErrors({});
    setFormModalOpen(true);
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required.';
    if (!formData.linkedStudent.trim()) errs.linkedStudent = 'Linked student is required.';
    if (!formData.mobile.trim()) errs.mobile = 'Mobile number is required.';
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Enter a valid email address.';
    }
    if (!formData.cnic.trim()) errs.cnic = 'CNIC number is required.';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSaveForm = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    if (editingRecord) {
      setParents((prev) =>
        prev.map((row) => (row.id === editingRecord.id ? { ...row, ...formData } : row))
      );
      showToast(`Updated ${formData.name} successfully.`);
    } else {
      const nextId = parents.length > 0 ? Math.max(...parents.map((p) => p.id)) + 1 : 1;
      setParents((prev) => [{ id: nextId, ...formData }, ...prev]);
      showToast(`Added ${formData.name} to Parents & Guardians.`);
    }
    setFormModalOpen(false);
  };

  const handleToggleStatus = (record) => {
    const nextStatus = record.status === 'Active' ? 'Inactive' : 'Active';
    setParents((prev) =>
      prev.map((row) => (row.id === record.id ? { ...row, status: nextStatus } : row))
    );
    showToast(`${record.name} marked as ${nextStatus}.`);
  };

  const handleBulkMarkInactive = () => {
    setParents((prev) =>
      prev.map((row) => (selectedIds.includes(row.id) ? { ...row, status: 'Inactive' } : row))
    );
    showToast(`Marked ${selectedIds.length} record(s) as Inactive.`);
    setSelectedIds([]);
  };

  const handleConfirmDelete = () => {
    if (deleteTarget === 'bulk') {
      const count = selectedIds.length;
      setParents((prev) => prev.filter((row) => !selectedIds.includes(row.id)));
      setSelectedIds([]);
      showToast(`Deleted ${count} selected record(s).`);
    } else if (deleteTarget) {
      setParents((prev) => prev.filter((row) => row.id !== deleteTarget.id));
      setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget.id));
      showToast(`Deleted ${deleteTarget.name}.`);
    }
    setDeleteTarget(null);
  };

  const handleDownloadSampleCsv = () => {
    exportToCsv(INITIAL_PARENTS.slice(0, 2), 'sample_parents_import.csv');
  };

  const handleMockImportSubmit = () => {
    if (!importFileName) {
      showToast('Please select or drop a CSV file first.', 'error');
      return;
    }
    setImportModalOpen(false);
    showToast(`Imported records from ${importFileName} successfully.`);
    setImportFileName('');
  };

  // KPI cards matching exact screenshot figures
  const kpiCards = [
    {
      label: 'Total Parents/Guardians',
      value: '2,496',
      icon: Users,
      iconWrap: 'bg-teal-50 text-[#0D9488]',
    },
    {
      label: 'Linked Students',
      value: '2,486',
      icon: Link2,
      iconWrap: 'bg-teal-50 text-[#0D9488]',
    },
    {
      label: 'With Email',
      value: '1,920',
      icon: Mail,
      iconWrap: 'bg-amber-50 text-amber-500',
    },
    {
      label: 'With Mobile',
      value: '2,310',
      icon: Phone,
      iconWrap: 'bg-sky-50 text-sky-500',
    },
  ];

  const inputBaseClass = (hasError) =>
    `w-full px-3 py-2 text-sm bg-white border rounded-lg text-[#0F172A] transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-500'
        : 'border-[#E2E8F0] focus:ring-[#0D9488]/25 focus:border-[#0D9488]'
    }`;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex font-sans antialiased">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Collapsible Dark Slate Sidebar (#0F172A) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0F172A] text-slate-300 flex flex-col shrink-0 transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#0D9488] flex items-center justify-center shadow-md shadow-teal-950/40">
              <span className="text-white font-black text-xl leading-none tracking-tight">V</span>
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

       {/* Navigation Links */}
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
            showToast(`${item.label} module selected.`);
          }
        }}
        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer ${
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

        {/* Sidebar Footer Profile Card */}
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

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen((o) => !o)}
              className="p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden cursor-pointer"
              aria-label="Toggle navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap">
              <span className="hover:text-slate-700 cursor-pointer">Home</span>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">Parents &amp; Guardians</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3.5 flex-1 justify-end max-w-2xl">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search students, parents, CNIC..."
                className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-slate-50 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488] transition-all"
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
                      <p className="font-semibold text-[#0F172A]">New Parent Contact Updated</p>
                      <p className="text-slate-500 mt-0.5">Muhammad Khan updated mobile number.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">CNIC Verification Pending</p>
                      <p className="text-slate-500 mt-0.5">14 guardian records awaiting review.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Linked Student Sync Complete</p>
                      <p className="text-slate-500 mt-0.5">2,486 students linked to active profiles.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => showToast('Parents & Guardians help documentation ready.')}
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
                      showToast('Profile settings opened.');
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
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                Parents &amp; Guardians
              </h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Manage parents and guardians, view their linked students, and maintain contact information.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setImportModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg shadow-2xs transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-slate-600" />
                <span>Import</span>
              </button>
              <button
                onClick={() => exportToCsv(filteredParents)}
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
                <span>Add Parent/Guardian</span>
              </button>
            </div>
          </div>

          {/* 4 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4 hover:shadow-xs transition-shadow"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${card.iconWrap}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-500 truncate">{card.label}</div>
                    <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                      {card.value}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Filter Bar */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
              <div className="md:col-span-4 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={filterDraft.search}
                  onChange={(e) => setFilterDraft((d) => ({ ...d, search: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleApplyFilter();
                  }}
                  placeholder="Search by name, CNIC, mobile or student name..."
                  className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Relation
                </label>
                <select
                  value={filterDraft.relation}
                  onChange={(e) => setFilterDraft((d) => ({ ...d, relation: e.target.value }))}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  {RELATIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Linked Class
                </label>
                <select
                  value={filterDraft.linkedClass}
                  onChange={(e) => setFilterDraft((d) => ({ ...d, linkedClass: e.target.value }))}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Status
                </label>
                <select
                  value={filterDraft.status}
                  onChange={(e) => setFilterDraft((d) => ({ ...d, status: e.target.value }))}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2 flex items-center gap-2 justify-end">
                <button
                  onClick={handleResetFilter}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                  <span>Reset</span>
                </button>
                <button
                  onClick={handleApplyFilter}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-xs transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Filter className="w-3.5 h-3.5" />
                  <span>Apply Filter</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bulk Selection Action Bar */}
          {selectedIds.length > 0 && (
            <div className="bg-[#0F172A] text-white rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
              <div className="flex items-center gap-2.5 text-sm">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#0D9488] text-xs font-bold">
                  {selectedIds.length}
                </span>
                <span className="font-medium">
                  {selectedIds.length} record{selectedIds.length > 1 ? 's' : ''} selected
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() =>
                    exportToCsv(
                      parents.filter((p) => selectedIds.includes(p.id)),
                      'selected_parents.csv'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" /> Export Selected
                </button>
                <button
                  onClick={handleBulkMarkInactive}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/30 rounded-lg cursor-pointer"
                >
                  <ToggleLeft className="w-3.5 h-3.5" /> Mark Inactive
                </button>
                <button
                  onClick={() => setDeleteTarget('bulk')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete Selected
                </button>
              </div>
            </div>
          )}

          {/* Data Table Card */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[980px]">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-[#E2E8F0] text-xs font-semibold text-slate-600">
                    <th className="py-3.5 pl-4 pr-2 w-10">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={toggleSelectAll}
                        aria-label="Select all rows"
                        className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488] cursor-pointer"
                      />
                    </th>
                    <th className="py-3.5 px-2 w-10">#</th>
                    <th className="py-3.5 px-3">Parent / Guardian Name</th>
                    <th className="py-3.5 px-3">Relation</th>
                    <th className="py-3.5 px-3">Linked Student(s)</th>
                    <th className="py-3.5 px-3">Mobile No.</th>
                    <th className="py-3.5 px-3">Email</th>
                    <th className="py-3.5 px-3">CNIC</th>
                    <th className="py-3.5 px-3">Status</th>
                    <th className="py-3.5 pr-4 pl-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]/80 text-[13px]">
                  {filteredParents.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="py-14 text-center text-slate-500">
                        <div className="flex flex-col items-center gap-2">
                          <Users className="w-8 h-8 text-slate-300" />
                          <p className="font-semibold text-[#0F172A]">No matching records found</p>
                          <p className="text-xs">Try adjusting or resetting your filter criteria.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredParents.map((row, idx) => {
                      const isSelected = selectedIds.includes(row.id);
                      return (
                        <tr
                          key={row.id}
                          className={`transition-colors ${
                            isSelected ? 'bg-teal-50/40' : 'hover:bg-slate-50/80'
                          }`}
                        >
                          <td className="py-3 pl-4 pr-2">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectRow(row.id)}
                              aria-label={`Select ${row.name}`}
                              className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488] cursor-pointer"
                            />
                          </td>
                          <td className="py-3 px-2 font-medium text-slate-500">{idx + 1}</td>
                          <td className="py-3 px-3">
                            <div className="flex items-center gap-2.5">
                              <div
                                className={`w-8 h-8 rounded-full border text-[11px] font-bold flex items-center justify-center shrink-0 ${getAvatarTone(
                                  row.relation
                                )}`}
                              >
                                {getInitials(row.name)}
                              </div>
                              <span className="font-semibold text-[#0F172A] whitespace-nowrap">
                                {row.name}
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${getRelationBadge(
                                row.relation
                              )}`}
                            >
                              {row.relation}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-slate-700 whitespace-nowrap">
                            {row.linkedStudent}
                          </td>
                          <td className="py-3 px-3 text-slate-700 whitespace-nowrap font-medium">
                            {row.mobile}
                          </td>
                          <td className="py-3 px-3 text-slate-600 whitespace-nowrap">
                            {row.email || <span className="text-slate-400">—</span>}
                          </td>
                          <td className="py-3 px-3 text-slate-700 whitespace-nowrap font-mono text-xs">
                            {row.cnic}
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                row.status === 'Active'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200/80'
                              }`}
                            >
                              {row.status}
                            </span>
                          </td>
                          <td className="py-3 pr-4 pl-3 text-right relative">
                            <div className="inline-flex items-center justify-end gap-1">
                              <button
                                onClick={() => setViewRecord(row)}
                                title="View Details"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-[#0D9488] hover:bg-teal-50 transition-colors cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => openEditModal(row)}
                                title="Edit Record"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-sky-600 hover:bg-sky-50 transition-colors cursor-pointer"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <div className="relative">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenMenuId((cur) => (cur === row.id ? null : row.id));
                                  }}
                                  title="More Actions"
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
                                >
                                  <MoreVertical className="w-4 h-4" />
                                </button>
                                {openMenuId === row.id && (
                                  <div
                                    onClick={(e) => e.stopPropagation()}
                                    className="absolute right-0 mt-1 w-40 bg-white border border-[#E2E8F0] rounded-xl shadow-lg z-30 py-1 text-xs text-left"
                                  >
                                    <button
                                      onClick={() => {
                                        handleToggleStatus(row);
                                        setOpenMenuId(null);
                                      }}
                                      className="w-full px-3 py-2 flex items-center gap-2 text-slate-700 hover:bg-slate-50 cursor-pointer"
                                    >
                                      <ToggleLeft className="w-3.5 h-3.5 text-slate-500" />
                                      <span>
                                        Mark {row.status === 'Active' ? 'Inactive' : 'Active'}
                                      </span>
                                    </button>
                                    <button
                                      onClick={() => {
                                        setDeleteTarget(row);
                                        setOpenMenuId(null);
                                      }}
                                      className="w-full px-3 py-2 flex items-center gap-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                      <span>Delete</span>
                                    </button>
                                  </div>
                                )}
                              </div>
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
            <div className="px-4 py-3.5 border-t border-[#E2E8F0] bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-xs text-slate-500">
                Showing <span className="font-semibold text-[#0F172A]">1</span> to{' '}
                <span className="font-semibold text-[#0F172A]">{filteredParents.length}</span> of{' '}
                <span className="font-semibold text-[#0F172A]">2,496</span> records
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    showToast(`Showing ${e.target.value} records per page.`);
                  }}
                  className="px-2.5 py-1.5 text-xs font-medium bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
                >
                  <option value={10}>10 per page</option>
                  <option value={25}>25 per page</option>
                  <option value={50}>50 per page</option>
                </select>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-600 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  {[1, 2, 3, 4].map((p) => (
                    <button
                      key={p}
                      onClick={() => setCurrentPage(p)}
                      className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        currentPage === p
                          ? 'bg-[#0D9488] text-white shadow-xs'
                          : 'border border-[#E2E8F0] text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <span className="px-1.5 text-xs text-slate-400">...</span>
                  <button
                    onClick={() => setCurrentPage(250)}
                    className={`min-w-8 h-8 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      currentPage === 250
                        ? 'bg-[#0D9488] text-white shadow-xs'
                        : 'border border-[#E2E8F0] text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    250
                  </button>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(250, p + 1))}
                    className="w-8 h-8 rounded-lg border border-[#E2E8F0] flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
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

      {/* Add / Edit Parent/Guardian Modal */}
      {formModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">
                    {editingRecord ? 'Edit Parent / Guardian' : 'Add Parent / Guardian'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    Fill in contact details and linked student information.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setFormModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                    placeholder="e.g. Muhammad Khan"
                    className={inputBaseClass(formErrors.name)}
                  />
                  {formErrors.name && (
                    <p className="text-[11px] text-rose-500 mt-1">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Relation <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.relation}
                    onChange={(e) => setFormData((d) => ({ ...d, relation: e.target.value }))}
                    className={inputBaseClass(false)}
                  >
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Guardian">Guardian</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Linked Student <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.linkedStudent}
                    onChange={(e) => setFormData((d) => ({ ...d, linkedStudent: e.target.value }))}
                    placeholder="e.g. Ali Hassan (Grade 3 - A)"
                    className={inputBaseClass(formErrors.linkedStudent)}
                  />
                  {formErrors.linkedStudent && (
                    <p className="text-[11px] text-rose-500 mt-1">{formErrors.linkedStudent}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Linked Class
                  </label>
                  <select
                    value={formData.linkedClass}
                    onChange={(e) => setFormData((d) => ({ ...d, linkedClass: e.target.value }))}
                    className={inputBaseClass(false)}
                  >
                    {CLASSES.filter((c) => c !== 'All Classes').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Mobile No. <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.mobile}
                    onChange={(e) => setFormData((d) => ({ ...d, mobile: e.target.value }))}
                    placeholder="0300-1234567"
                    className={inputBaseClass(formErrors.mobile)}
                  />
                  {formErrors.mobile && (
                    <p className="text-[11px] text-rose-500 mt-1">{formErrors.mobile}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))}
                    placeholder="name@email.com"
                    className={inputBaseClass(formErrors.email)}
                  />
                  {formErrors.email && (
                    <p className="text-[11px] text-rose-500 mt-1">{formErrors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    CNIC <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.cnic}
                    onChange={(e) => setFormData((d) => ({ ...d, cnic: e.target.value }))}
                    placeholder="42101-1234567-1"
                    className={inputBaseClass(formErrors.cnic)}
                  />
                  {formErrors.cnic && (
                    <p className="text-[11px] text-rose-500 mt-1">{formErrors.cnic}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData((d) => ({ ...d, status: e.target.value }))}
                    className={inputBaseClass(false)}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setFormModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] shadow-xs cursor-pointer"
                >
                  {editingRecord ? 'Save Changes' : 'Add Parent/Guardian'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {viewRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">Parent / Guardian Profile</h2>
              <button
                onClick={() => setViewRecord(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-full border text-lg font-bold flex items-center justify-center shrink-0 ${getAvatarTone(
                    viewRecord.relation
                  )}`}
                >
                  {getInitials(viewRecord.name)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#0F172A]">{viewRecord.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${getRelationBadge(
                        viewRecord.relation
                      )}`}
                    >
                      {viewRecord.relation}
                    </span>
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        viewRecord.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                          : 'bg-amber-50 text-amber-700 border border-amber-200/80'
                      }`}
                    >
                      {viewRecord.status}
                    </span>
                  </div>
                </div>
              </div>

              <dl className="bg-slate-50 rounded-xl border border-[#E2E8F0] p-4 space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Linked Student(s)</dt>
                  <dd className="font-semibold text-[#0F172A] text-right">
                    {viewRecord.linkedStudent}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Mobile No.</dt>
                  <dd className="font-semibold text-[#0F172A]">{viewRecord.mobile}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Email</dt>
                  <dd className="font-semibold text-[#0F172A]">{viewRecord.email || '—'}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">CNIC</dt>
                  <dd className="font-mono text-xs font-semibold text-[#0F172A]">
                    {viewRecord.cnic}
                  </dd>
                </div>
              </dl>

              <div className="flex justify-end gap-2">
                <button
                  onClick={() => {
                    const rec = viewRecord;
                    setViewRecord(null);
                    openEditModal(rec);
                  }}
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Edit Profile
                </button>
                <button
                  onClick={() => setViewRecord(null)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Import CSV Modal */}
      {importModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-[#0F172A]">Import Parents &amp; Guardians</h2>
              </div>
              <button
                onClick={() => setImportModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setImportDragActive(true);
                }}
                onDragLeave={() => setImportDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setImportDragActive(false);
                  const file = e.dataTransfer.files?.[0];
                  if (file) setImportFileName(file.name);
                }}
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                  importDragActive
                    ? 'border-[#0D9488] bg-teal-50/40'
                    : 'border-slate-300 bg-slate-50/70'
                }`}
              >
                <Download className="w-8 h-8 text-[#0D9488] mx-auto mb-2" />
                <p className="text-sm font-semibold text-[#0F172A]">
                  {importFileName ? importFileName : 'Drag & drop your CSV file here'}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  or click below to select a file (.csv up to 5 MB)
                </p>
                <label className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-slate-100 cursor-pointer">
                  <span>Browse File</span>
                  <input
                    type="file"
                    accept=".csv"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) setImportFileName(f.name);
                    }}
                  />
                </label>
              </div>

              <button
                onClick={handleDownloadSampleCsv}
                className="w-full py-2 text-xs font-semibold text-[#0D9488] bg-teal-50 hover:bg-teal-100/70 rounded-lg border border-teal-200/70 transition-colors cursor-pointer"
              >
                Download Sample CSV Template
              </button>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  onClick={() => setImportModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleMockImportSubmit}
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Import Data
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-sm p-6">
            <div className="w-11 h-11 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">Confirm Deletion</h3>
            <p className="text-sm text-slate-500 mt-1.5">
              {deleteTarget === 'bulk'
                ? `Are you sure you want to delete ${selectedIds.length} selected parent/guardian record(s)? This action cannot be undone.`
                : `Are you sure you want to delete ${deleteTarget.name}? This action cannot be undone.`}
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