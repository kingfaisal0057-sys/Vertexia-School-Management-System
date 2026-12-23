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
  Upload,
  Download,
  Plus,
  GraduationCap,
  Layers,
  Pencil,
  Trash2,
  Eye,
  Copy,
  RefreshCw,
  Filter,
  Power,
  FileSpreadsheet,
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
const SUBJECT_GROUPS = ['Core', 'Religious', 'Technology', 'Co-curricular', 'Enrichment', 'Elective'];
const GRADES_LIST = Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`);

// Exact pill styling matching the screenshot
const GROUP_BADGE_STYLES = {
  Core: 'bg-sky-50 text-sky-700 border border-sky-200/70',
  Religious: 'bg-teal-50 text-teal-700 border border-teal-200/70',
  Technology: 'bg-purple-50 text-purple-700 border border-purple-200/70',
  'Co-curricular': 'bg-amber-50 text-amber-700 border border-amber-200/70',
  Enrichment: 'bg-rose-50 text-rose-700 border border-rose-200/70',
  Elective: 'bg-indigo-50 text-indigo-700 border border-indigo-200/70',
};

// Full 48-subject dataset (exact 10 initial rows + 38 additional, 46 Active & 2 Inactive)
const INITIAL_SUBJECTS = [
  // Exact 10 initial rows matching screenshot
  { id: 'sub-1', name: 'English', code: 'ENG', group: 'Core', fromGrade: 1, toGrade: 12, status: 'Active', description: 'Reading, grammar, composition, and spoken English curriculum.' },
  { id: 'sub-2', name: 'Urdu', code: 'URD', group: 'Core', fromGrade: 1, toGrade: 12, status: 'Active', description: 'National language comprehension, poetry, and essay writing.' },
  { id: 'sub-3', name: 'Mathematics', code: 'MTH', group: 'Core', fromGrade: 1, toGrade: 12, status: 'Active', description: 'Arithmetic, algebra, geometry, and applied problem solving.' },
  { id: 'sub-4', name: 'Science', code: 'SCI', group: 'Core', fromGrade: 3, toGrade: 10, status: 'Active', description: 'Foundational physics, chemistry, and biology concepts.' },
  { id: 'sub-5', name: 'Social Studies', code: 'SST', group: 'Core', fromGrade: 3, toGrade: 10, status: 'Active', description: 'History, geography, civics, and global citizenship.' },
  { id: 'sub-6', name: 'Islamiyat', code: 'ISL', group: 'Religious', fromGrade: 1, toGrade: 12, status: 'Active', description: 'Islamic studies, ethics, and Quranic teachings.' },
  { id: 'sub-7', name: 'Computer Studies', code: 'CPS', group: 'Technology', fromGrade: 3, toGrade: 12, status: 'Active', description: 'Digital literacy, programming logic, and office productivity.' },
  { id: 'sub-8', name: 'Arts & Craft', code: 'ART', group: 'Co-curricular', fromGrade: 1, toGrade: 5, status: 'Active', description: 'Drawing, painting, origami, and creative expression.' },
  { id: 'sub-9', name: 'Physical Education', code: 'PHE', group: 'Co-curricular', fromGrade: 1, toGrade: 12, status: 'Active', description: 'Athletics, team sports, fitness, and health education.' },
  { id: 'sub-10', name: 'General Knowledge', code: 'GK', group: 'Enrichment', fromGrade: 4, toGrade: 8, status: 'Active', description: 'Current affairs, world facts, and quiz preparation.' },

  // Additional 38 subjects (36 Active, 2 Inactive -> Total: 48, Active: 46)
  { id: 'sub-11', name: 'Physics', code: 'PHY', group: 'Core', fromGrade: 9, toGrade: 12, status: 'Active', description: 'Mechanics, thermodynamics, optics, and electromagnetism.' },
  { id: 'sub-12', name: 'Chemistry', code: 'CHM', group: 'Core', fromGrade: 9, toGrade: 12, status: 'Active', description: 'Organic, inorganic, and physical chemistry with lab work.' },
  { id: 'sub-13', name: 'Biology', code: 'BIO', group: 'Core', fromGrade: 9, toGrade: 12, status: 'Active', description: 'Cell biology, genetics, human physiology, and ecology.' },
  { id: 'sub-14', name: 'Pakistan Studies', code: 'PST', group: 'Core', fromGrade: 9, toGrade: 12, status: 'Active', description: 'History, geography, and constitutional studies of Pakistan.' },
  { id: 'sub-15', name: 'Nazra Quran', code: 'NZR', group: 'Religious', fromGrade: 1, toGrade: 8, status: 'Active', description: 'Guided recitation and Tajweed fundamentals.' },
  { id: 'sub-16', name: 'Ethics', code: 'ETH', group: 'Religious', fromGrade: 1, toGrade: 12, status: 'Active', description: 'Moral philosophy and character building alternative track.' },
  { id: 'sub-17', name: 'Robotics & STEM', code: 'RBT', group: 'Technology', fromGrade: 6, toGrade: 10, status: 'Active', description: 'Hands-on sensors, Arduino, and engineering challenges.' },
  { id: 'sub-18', name: 'Web Design Basics', code: 'WEB', group: 'Technology', fromGrade: 8, toGrade: 12, status: 'Active', description: 'HTML, CSS, and foundational UI layout skills.' },
  { id: 'sub-19', name: 'Data Literacy', code: 'DTL', group: 'Technology', fromGrade: 9, toGrade: 12, status: 'Active', description: 'Spreadsheets, visualization, and basic statistics.' },
  { id: 'sub-20', name: 'Music & Choir', code: 'MUS', group: 'Co-curricular', fromGrade: 1, toGrade: 8, status: 'Active', description: 'Vocal training, rhythm, and instrumental appreciation.' },
  { id: 'sub-21', name: 'Drama & Theatre', code: 'DRM', group: 'Co-curricular', fromGrade: 4, toGrade: 10, status: 'Active', description: 'Stage performance, scripting, and confidence building.' },
  { id: 'sub-22', name: 'Debate & Public Speaking', code: 'DBT', group: 'Enrichment', fromGrade: 5, toGrade: 12, status: 'Active', description: 'Argumentation, elocution, and critical thinking.' },
  { id: 'sub-23', name: 'Sindhi Language', code: 'SND', group: 'Core', fromGrade: 3, toGrade: 10, status: 'Active', description: 'Regional language reading, writing, and literature.' },
  { id: 'sub-24', name: 'Arabic Language', code: 'ARB', group: 'Religious', fromGrade: 4, toGrade: 8, status: 'Active', description: 'Introductory Arabic vocabulary and grammar.' },
  { id: 'sub-25', name: 'Economics', code: 'ECO', group: 'Elective', fromGrade: 9, toGrade: 12, status: 'Active', description: 'Microeconomics, macroeconomics, and financial literacy.' },
  { id: 'sub-26', name: 'Accounting', code: 'ACC', group: 'Elective', fromGrade: 9, toGrade: 12, status: 'Active', description: 'Double-entry bookkeeping and financial statements.' },
  { id: 'sub-27', name: 'Business Studies', code: 'BUS', group: 'Elective', fromGrade: 9, toGrade: 12, status: 'Active', description: 'Entrepreneurship, marketing, and management basics.' },
  { id: 'sub-28', name: 'Psychology', code: 'PSY', group: 'Elective', fromGrade: 11, toGrade: 12, status: 'Active', description: 'Cognitive, developmental, and social psychology.' },
  { id: 'sub-29', name: 'Sociology', code: 'SOC', group: 'Elective', fromGrade: 11, toGrade: 12, status: 'Active', description: 'Social structures, culture, and research methods.' },
  { id: 'sub-30', name: 'Geography', code: 'GEO', group: 'Core', fromGrade: 6, toGrade: 10, status: 'Active', description: 'Physical landscapes, climate systems, and map skills.' },
  { id: 'sub-31', name: 'History', code: 'HIS', group: 'Core', fromGrade: 6, toGrade: 10, status: 'Active', description: 'World civilizations and modern historical analysis.' },
  { id: 'sub-32', name: 'Environmental Studies', code: 'ENV', group: 'Enrichment', fromGrade: 3, toGrade: 9, status: 'Active', description: 'Sustainability, conservation, and climate awareness.' },
  { id: 'sub-33', name: 'Calligraphy', code: 'CAL', group: 'Co-curricular', fromGrade: 2, toGrade: 7, status: 'Active', description: 'Traditional Urdu and English artistic handwriting.' },
  { id: 'sub-34', name: 'Library & Reading Lab', code: 'LIB', group: 'Enrichment', fromGrade: 1, toGrade: 6, status: 'Active', description: 'Independent reading habits and research skills.' },
  { id: 'sub-35', name: 'Additional Mathematics', code: 'ADM', group: 'Elective', fromGrade: 10, toGrade: 12, status: 'Active', description: 'Advanced calculus, matrices, and trigonometry.' },
  { id: 'sub-36', name: 'Statistics', code: 'STA', group: 'Elective', fromGrade: 11, toGrade: 12, status: 'Active', description: 'Probability distributions and inferential statistics.' },
  { id: 'sub-37', name: 'Fine Arts', code: 'FNA', group: 'Elective', fromGrade: 9, toGrade: 12, status: 'Active', description: 'Portfolio drawing, sculpture, and art history.' },
  { id: 'sub-38', name: 'Home Economics', code: 'HEC', group: 'Elective', fromGrade: 8, toGrade: 10, status: 'Active', description: 'Nutrition, textiles, and household management.' },
  { id: 'sub-39', name: 'French Language', code: 'FRN', group: 'Elective', fromGrade: 6, toGrade: 10, status: 'Inactive', description: 'Optional foreign language module (suspended this term).' },
  { id: 'sub-40', name: 'German Language', code: 'GRM', group: 'Elective', fromGrade: 7, toGrade: 10, status: 'Inactive', description: 'Optional European language track (pending instructor).' },
  { id: 'sub-41', name: 'Cyber Safety', code: 'CYB', group: 'Technology', fromGrade: 5, toGrade: 12, status: 'Active', description: 'Online privacy, digital citizenship, and safe browsing.' },
  { id: 'sub-42', name: 'AI Foundations', code: 'AIF', group: 'Technology', fromGrade: 9, toGrade: 12, status: 'Active', description: 'Introduction to machine learning concepts and ethics.' },
  { id: 'sub-43', name: 'First Aid & Safety', code: 'FAS', group: 'Enrichment', fromGrade: 6, toGrade: 12, status: 'Active', description: 'Basic emergency response and campus safety skills.' },
  { id: 'sub-44', name: 'Gardening Club', code: 'GRD', group: 'Co-curricular', fromGrade: 1, toGrade: 6, status: 'Active', description: 'Botany basics and school eco-garden stewardship.' },
  { id: 'sub-45', name: 'Chess & Strategy', code: 'CHS', group: 'Co-curricular', fromGrade: 3, toGrade: 12, status: 'Active', description: 'Tactical thinking, concentration, and tournament play.' },
  { id: 'sub-46', name: 'Financial Literacy', code: 'FIN', group: 'Enrichment', fromGrade: 7, toGrade: 12, status: 'Active', description: 'Budgeting, saving, and responsible money habits.' },
  { id: 'sub-47', name: 'Creative Writing', code: 'CRW', group: 'Enrichment', fromGrade: 5, toGrade: 12, status: 'Active', description: 'Short stories, journalism, and poetic expression.' },
  { id: 'sub-48', name: 'Media & Photography', code: 'MED', group: 'Co-curricular', fromGrade: 8, toGrade: 12, status: 'Active', description: 'Visual storytelling, framing, and digital editing.' },
];

const formatAssignedClasses = (fromGrade, toGrade) =>
  fromGrade === toGrade ? `Grade ${fromGrade}` : `Grade ${fromGrade} – Grade ${toGrade}`;

export default function App() {
  const navigate = useNavigate();
  // Navigation & layout state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [academicsMenuOpen, setAcademicsMenuOpen] = useState(true);
  const [selectedCampus, setSelectedCampus] = useState('Main Campus');
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Core subjects state
  const [subjects, setSubjects] = useState(INITIAL_SUBJECTS);
  const [globalSearch, setGlobalSearch] = useState('');

  // Draft & applied filter state
  const [searchInput, setSearchInput] = useState('');
  const [groupInput, setGroupInput] = useState('All Groups');
  const [classInput, setClassInput] = useState('All Classes');
  const [statusInput, setStatusInput] = useState('All Status');

  const [appliedFilters, setAppliedFilters] = useState({
    search: '',
    group: 'All Groups',
    classFilter: 'All Classes',
    status: 'All Status',
  });

  // Selection & pagination state
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [openRowMenuId, setOpenRowMenuId] = useState(null);

  // Modal states
  const [subjectModalOpen, setSubjectModalOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [subjectForm, setSubjectForm] = useState({
    name: '',
    code: '',
    group: 'Core',
    fromGrade: '1',
    toGrade: '12',
    status: 'Active',
    description: '',
  });
  const [formErrors, setFormErrors] = useState({});

  const [viewSubject, setViewSubject] = useState(null);
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importFileName, setImportFileName] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null); // { mode: 'single' | 'bulk', item? }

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

  useEffect(() => {
    const closeRowMenu = () => setOpenRowMenuId(null);
    if (openRowMenuId !== null) {
      window.addEventListener('click', closeRowMenu);
      return () => window.removeEventListener('click', closeRowMenu);
    }
  }, [openRowMenuId]);

  // Dynamic KPIs computed from state
  const kpiStats = useMemo(() => {
    const totalSubjects = subjects.length;
    const distinctGroups = new Set(subjects.map((s) => s.group)).size;
    const coveredGrades = new Set();
    subjects.forEach((s) => {
      for (let g = s.fromGrade; g <= s.toGrade; g += 1) {
        coveredGrades.add(g);
      }
    });
    const activeSubjects = subjects.filter((s) => s.status === 'Active').length;
    return {
      totalSubjects,
      subjectGroups: distinctGroups,
      classesWithSubjects: coveredGrades.size,
      activeSubjects,
    };
  }, [subjects]);

  // Filtered subjects
  const filteredSubjects = useMemo(() => {
    const query = (appliedFilters.search || globalSearch).trim().toLowerCase();
    return subjects.filter((subj) => {
      if (query) {
        const match =
          subj.name.toLowerCase().includes(query) ||
          subj.code.toLowerCase().includes(query) ||
          subj.group.toLowerCase().includes(query);
        if (!match) return false;
      }
      if (appliedFilters.group !== 'All Groups' && subj.group !== appliedFilters.group) {
        return false;
      }
      if (appliedFilters.status !== 'All Status' && subj.status !== appliedFilters.status) {
        return false;
      }
      if (appliedFilters.classFilter !== 'All Classes') {
        const gradeNum = Number(appliedFilters.classFilter.replace('Grade ', ''));
        if (gradeNum < subj.fromGrade || gradeNum > subj.toGrade) {
          return false;
        }
      }
      return true;
    });
  }, [subjects, appliedFilters, globalSearch]);

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredSubjects.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const paginatedSubjects = filteredSubjects.slice(startIdx, startIdx + pageSize);

  const visibleIds = paginatedSubjects.map((s) => s.id);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const toggleSelectOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filter actions
  const handleApplyFilter = () => {
    setAppliedFilters({
      search: searchInput,
      group: groupInput,
      classFilter: classInput,
      status: statusInput,
    });
    setCurrentPage(1);
    showToast('Filters applied.');
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setGroupInput('All Groups');
    setClassInput('All Classes');
    setStatusInput('All Status');
    setGlobalSearch('');
    setAppliedFilters({
      search: '',
      group: 'All Groups',
      classFilter: 'All Classes',
      status: 'All Status',
    });
    setCurrentPage(1);
    showToast('Filters reset.');
  };

  // Export CSV
  const handleExportCsv = () => {
    const headers = ['Subject Name', 'Subject Code', 'Subject Group', 'Assigned Classes', 'Status', 'Description'];
    const rows = filteredSubjects.map((s) =>
      [
        `"${s.name}"`,
        s.code,
        s.group,
        `"${formatAssignedClasses(s.fromGrade, s.toGrade)}"`,
        s.status,
        `"${(s.description || '').replace(/"/g, '""')}"`,
      ].join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'vertexia_subjects.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Exported ${filteredSubjects.length} subjects to CSV.`);
  };

  // Add / Edit Subject modal handlers
  const openAddModal = () => {
    setEditingSubject(null);
    setSubjectForm({
      name: '',
      code: '',
      group: 'Core',
      fromGrade: '1',
      toGrade: '12',
      status: 'Active',
      description: '',
    });
    setFormErrors({});
    setSubjectModalOpen(true);
  };

  const openEditModal = (subj) => {
    setEditingSubject(subj);
    setSubjectForm({
      name: subj.name,
      code: subj.code,
      group: subj.group,
      fromGrade: String(subj.fromGrade),
      toGrade: String(subj.toGrade),
      status: subj.status,
      description: subj.description || '',
    });
    setFormErrors({});
    setSubjectModalOpen(true);
  };

  const handleSaveSubject = (e) => {
    e.preventDefault();
    const errs = {};
    if (!subjectForm.name.trim()) errs.name = 'Subject name is required.';
    if (!subjectForm.code.trim()) errs.code = 'Subject code is required.';
    const fg = Number(subjectForm.fromGrade);
    const tg = Number(subjectForm.toGrade);
    if (tg < fg) errs.toGrade = 'End grade cannot be lower than start grade.';
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const payload = {
      name: subjectForm.name.trim(),
      code: subjectForm.code.trim().toUpperCase(),
      group: subjectForm.group,
      fromGrade: fg,
      toGrade: tg,
      status: subjectForm.status,
      description: subjectForm.description.trim(),
    };

    if (editingSubject) {
      setSubjects((prev) =>
        prev.map((s) => (s.id === editingSubject.id ? { ...s, ...payload } : s))
      );
      showToast(`Updated ${payload.name} (${payload.code}).`);
    } else {
      const newSubj = { id: `sub-${Date.now()}`, ...payload };
      setSubjects((prev) => [newSubj, ...prev]);
      setCurrentPage(1);
      showToast(`Added ${payload.name} (${payload.code}).`);
    }
    setSubjectModalOpen(false);
  };

  // Row quick actions
  const handleToggleStatus = (subj) => {
    const nextStatus = subj.status === 'Active' ? 'Inactive' : 'Active';
    setSubjects((prev) =>
      prev.map((s) => (s.id === subj.id ? { ...s, status: nextStatus } : s))
    );
    showToast(`${subj.name} marked as ${nextStatus}.`);
  };

  const handleDuplicate = (subj) => {
    const copy = {
      ...subj,
      id: `sub-${Date.now()}`,
      name: `${subj.name} (Copy)`,
      code: `${subj.code}-C`,
    };
    setSubjects((prev) => [copy, ...prev]);
    showToast(`Duplicated ${subj.name}.`);
  };

  // Bulk actions
  const handleBulkToggleStatus = (targetStatus) => {
    setSubjects((prev) =>
      prev.map((s) => (selectedIds.includes(s.id) ? { ...s, status: targetStatus } : s))
    );
    showToast(`Marked ${selectedIds.length} subject(s) as ${targetStatus}.`);
    setSelectedIds([]);
  };

  // Confirm delete
  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.mode === 'single' && deleteTarget.item) {
      setSubjects((prev) => prev.filter((s) => s.id !== deleteTarget.item.id));
      setSelectedIds((prev) => prev.filter((id) => id !== deleteTarget.item.id));
      showToast(`Deleted ${deleteTarget.item.name}.`);
    } else if (deleteTarget.mode === 'bulk') {
      const count = selectedIds.length;
      setSubjects((prev) => prev.filter((s) => !selectedIds.includes(s.id)));
      setSelectedIds([]);
      showToast(`Deleted ${count} selected subject(s).`);
    }
    setDeleteTarget(null);
  };

  // Mock Import submit
  const handleImportSubmit = () => {
    if (!importFileName) {
      showToast('Please select a CSV or Excel file first.', 'error');
      return;
    }
    setImportModalOpen(false);
    setImportFileName('');
    showToast('Subjects imported successfully (mock).');
  };

  const inputClass = (hasErr) =>
    `w-full px-3 py-2 text-sm bg-white border rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 transition-colors ${
      hasErr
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

      {/* Dark Slate Sidebar (#0F172A) — Always visible on desktop */}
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

        {/* Navigation Links with Expanded Academics > Subjects */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isAcademics = item.id === 'academics';

            if (isAcademics) {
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
                        const isActiveSub = sub.id === 'subjects';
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
  } else if (item.id === 'classes') {
    navigate('/classes');
  } else if (item.id === 'subjects') {
    navigate('/subjects');
  } else if (item.id === 'schedule') {
    navigate('/class-schedule');
  } else if (item.id === 'planner') {
    navigate('/course-planner');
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
              <span className="font-semibold text-[#0F172A]">Subjects</span>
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
                      <p className="font-semibold text-[#0F172A]">Syllabus Review Pending</p>
                      <p className="text-slate-500 mt-0.5">Computer Studies (CPS) updated for Grade 9.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Elective Enrollment Open</p>
                      <p className="text-slate-500 mt-0.5">Students can select Grade 11 electives.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Subject Sync Complete</p>
                      <p className="text-slate-500 mt-0.5">48 subjects synced across 12 grades.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => showToast('Subjects module help guide ready.')}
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
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">Subjects</h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Create and manage subjects, assign them to classes, and organize subject groups.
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
                onClick={handleExportCsv}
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
                <span>Add Subject</span>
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
                <div className="text-xs font-medium text-slate-500">Total Subjects</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {kpiStats.totalSubjects}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Subject Groups</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {kpiStats.subjectGroups}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Classes with Subjects</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {kpiStats.classesWithSubjects}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Active Subjects</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {kpiStats.activeSubjects}
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar Card */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
              <div className="lg:col-span-4">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleApplyFilter()}
                    placeholder="Search by subject name or code..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                  />
                </div>
              </div>

              <div className="lg:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Subject Group
                </label>
                <select
                  value={groupInput}
                  onChange={(e) => setGroupInput(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  <option value="All Groups">All Groups</option>
                  {SUBJECT_GROUPS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Class
                </label>
                <select
                  value={classInput}
                  onChange={(e) => setClassInput(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  <option value="All Classes">All Classes</option>
                  {GRADES_LIST.map((grade) => (
                    <option key={grade} value={grade}>
                      {grade}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                  Status
                </label>
                <select
                  value={statusInput}
                  onChange={(e) => setStatusInput(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                >
                  <option value="All Status">All Status</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="lg:col-span-2 flex items-center gap-2">
                <button
                  onClick={handleResetFilters}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
                  <span>Reset</span>
                </button>
                <button
                  onClick={handleApplyFilter}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-2xs transition-colors cursor-pointer whitespace-nowrap"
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
                <span className="font-bold text-teal-400">{selectedIds.length}</span> subject(s) selected
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => handleBulkToggleStatus('Active')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-teal-600 hover:bg-teal-500 text-white cursor-pointer"
                >
                  Mark Active
                </button>
                <button
                  onClick={() => handleBulkToggleStatus('Inactive')}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-600 hover:bg-amber-500 text-white cursor-pointer"
                >
                  Mark Inactive
                </button>
                <button
                  onClick={() => setDeleteTarget({ mode: 'bulk' })}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-rose-600 hover:bg-rose-500 text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Selected</span>
                </button>
                <button
                  onClick={() => setSelectedIds([])}
                  className="px-2.5 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
                >
                  Clear
                </button>
              </div>
            </div>
          )}

          {/* Data Table Card */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[820px]">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-[#E2E8F0] text-xs font-semibold text-slate-600">
                    <th className="py-3.5 pl-4 pr-2 w-10">
                      <input
                        type="checkbox"
                        checked={allVisibleSelected}
                        onChange={toggleSelectAll}
                        aria-label="Select all visible subjects"
                        className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488] cursor-pointer"
                      />
                    </th>
                    <th className="py-3.5 px-3 w-12">#</th>
                    <th className="py-3.5 px-3">Subject Name</th>
                    <th className="py-3.5 px-3">Subject Code</th>
                    <th className="py-3.5 px-3">Subject Group</th>
                    <th className="py-3.5 px-3">Assigned Classes</th>
                    <th className="py-3.5 px-3">Status</th>
                    <th className="py-3.5 pr-4 pl-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]/80 text-[13px]">
                  {paginatedSubjects.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-14 text-center">
                        <div className="flex flex-col items-center gap-2 text-slate-500">
                          <BookOpen className="w-9 h-9 text-slate-300" />
                          <p className="font-semibold text-[#0F172A]">No subjects found</p>
                          <p className="text-xs">Try adjusting your search or filter criteria.</p>
                          <button
                            onClick={handleResetFilters}
                            className="mt-2 px-4 py-1.5 text-xs font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                          >
                            Reset Filters
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginatedSubjects.map((subj, idx) => {
                      const isSelected = selectedIds.includes(subj.id);
                      return (
                        <tr
                          key={subj.id}
                          className={`transition-colors ${
                            isSelected ? 'bg-teal-50/40' : 'hover:bg-slate-50/80'
                          }`}
                        >
                          <td className="py-3.5 pl-4 pr-2">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => toggleSelectOne(subj.id)}
                              aria-label={`Select ${subj.name}`}
                              className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488] cursor-pointer"
                            />
                          </td>
                          <td className="py-3.5 px-3 text-slate-500 font-medium">
                            {startIdx + idx + 1}
                          </td>
                          <td className="py-3.5 px-3 font-semibold text-[#0F172A]">
                            {subj.name}
                          </td>
                          <td className="py-3.5 px-3 font-mono text-xs font-semibold text-slate-700">
                            {subj.code}
                          </td>
                          <td className="py-3.5 px-3">
                            <span
                              className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                GROUP_BADGE_STYLES[subj.group] || 'bg-slate-100 text-slate-700'
                              }`}
                            >
                              {subj.group}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-slate-700">
                            {formatAssignedClasses(subj.fromGrade, subj.toGrade)}
                          </td>
                          <td className="py-3.5 px-3">
                            <span
                              className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                                subj.status === 'Active'
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                                  : 'bg-amber-50 text-amber-700 border border-amber-200/80'
                              }`}
                            >
                              {subj.status}
                            </span>
                          </td>
                          <td className="py-3.5 pr-4 pl-3 text-right">
                            <div className="inline-flex items-center justify-end gap-1">
                              <button
                                onClick={() => setViewSubject(subj)}
                                title="View Subject"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-[#0D9488] hover:bg-teal-50 transition-colors cursor-pointer"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => openEditModal(subj)}
                                title="Edit Subject"
                                className="p-1.5 rounded-lg text-slate-500 hover:text-sky-600 hover:bg-sky-50 transition-colors cursor-pointer"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <div className="relative">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenRowMenuId((cur) => (cur === subj.id ? null : subj.id));
                                  }}
                                  title="More actions"
                                  className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 transition-colors cursor-pointer"
                                >
                                  <MoreVertical className="w-4 h-4" />
                                </button>
                                {openRowMenuId === subj.id && (
                                  <div
                                    onClick={(e) => e.stopPropagation()}
                                    className="absolute right-0 mt-1 w-44 bg-white border border-[#E2E8F0] rounded-xl shadow-xl z-30 py-1 text-xs text-left"
                                  >
                                    <button
                                      onClick={() => {
                                        handleToggleStatus(subj);
                                        setOpenRowMenuId(null);
                                      }}
                                      className="w-full px-3 py-2 flex items-center gap-2 text-slate-700 hover:bg-slate-50 cursor-pointer"
                                    >
                                      <Power className="w-3.5 h-3.5 text-slate-500" />
                                      <span>
                                        Mark {subj.status === 'Active' ? 'Inactive' : 'Active'}
                                      </span>
                                    </button>
                                    <button
                                      onClick={() => {
                                        handleDuplicate(subj);
                                        setOpenRowMenuId(null);
                                      }}
                                      className="w-full px-3 py-2 flex items-center gap-2 text-slate-700 hover:bg-slate-50 cursor-pointer"
                                    >
                                      <Copy className="w-3.5 h-3.5 text-slate-500" />
                                      <span>Duplicate</span>
                                    </button>
                                    <button
                                      onClick={() => {
                                        setDeleteTarget({ mode: 'single', item: subj });
                                        setOpenRowMenuId(null);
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
            <div className="px-4 sm:px-6 py-3.5 border-t border-[#E2E8F0] bg-slate-50/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-600">
              <div>
                Showing{' '}
                <span className="font-semibold text-[#0F172A]">
                  {filteredSubjects.length === 0 ? 0 : startIdx + 1}
                </span>{' '}
                to{' '}
                <span className="font-semibold text-[#0F172A]">
                  {Math.min(startIdx + pageSize, filteredSubjects.length)}
                </span>{' '}
                of{' '}
                <span className="font-semibold text-[#0F172A]">{filteredSubjects.length}</span>{' '}
                subjects
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="px-2.5 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-xs font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25"
                >
                  <option value={10}>10 per page</option>
                  <option value={20}>20 per page</option>
                  <option value={50}>50 per page</option>
                </select>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={safePage === 1}
                    className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`min-w-[30px] h-[30px] px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        safePage === page
                          ? 'bg-[#0D9488] text-white shadow-2xs'
                          : 'bg-white border border-[#E2E8F0] text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={safePage === totalPages}
                    className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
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

      {/* Add / Edit Subject Modal */}
      {subjectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-[#0F172A]">
                  {editingSubject ? 'Edit Subject' : 'Add New Subject'}
                </h2>
              </div>
              <button
                onClick={() => setSubjectModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveSubject} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Subject Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={subjectForm.name}
                    onChange={(e) => setSubjectForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="e.g. Robotics"
                    className={inputClass(formErrors.name)}
                  />
                  {formErrors.name && (
                    <p className="text-[11px] text-rose-500 mt-1">{formErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Subject Code <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={subjectForm.code}
                    onChange={(e) => setSubjectForm((f) => ({ ...f, code: e.target.value }))}
                    placeholder="e.g. RBT"
                    className={inputClass(formErrors.code)}
                  />
                  {formErrors.code && (
                    <p className="text-[11px] text-rose-500 mt-1">{formErrors.code}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Subject Group
                  </label>
                  <select
                    value={subjectForm.group}
                    onChange={(e) => setSubjectForm((f) => ({ ...f, group: e.target.value }))}
                    className={inputClass(false)}
                  >
                    {SUBJECT_GROUPS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Status</label>
                  <select
                    value={subjectForm.status}
                    onChange={(e) => setSubjectForm((f) => ({ ...f, status: e.target.value }))}
                    className={inputClass(false)}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    From Grade
                  </label>
                  <select
                    value={subjectForm.fromGrade}
                    onChange={(e) => setSubjectForm((f) => ({ ...f, fromGrade: e.target.value }))}
                    className={inputClass(false)}
                  >
                    {GRADES_LIST.map((g, i) => (
                      <option key={g} value={String(i + 1)}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    To Grade
                  </label>
                  <select
                    value={subjectForm.toGrade}
                    onChange={(e) => setSubjectForm((f) => ({ ...f, toGrade: e.target.value }))}
                    className={inputClass(formErrors.toGrade)}
                  >
                    {GRADES_LIST.map((g, i) => (
                      <option key={g} value={String(i + 1)}>
                        {g}
                      </option>
                    ))}
                  </select>
                  {formErrors.toGrade && (
                    <p className="text-[11px] text-rose-500 mt-1">{formErrors.toGrade}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={subjectForm.description}
                  onChange={(e) => setSubjectForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder="Optional overview of curriculum objectives..."
                  className={inputClass(false)}
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSubjectModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  {editingSubject ? 'Save Changes' : 'Create Subject'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Subject Details Modal */}
      {viewSubject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">{viewSubject.name}</h2>
                  <p className="text-xs font-mono text-slate-500">{viewSubject.code}</p>
                </div>
              </div>
              <button
                onClick={() => setViewSubject(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <dl className="bg-slate-50 rounded-xl border border-[#E2E8F0] p-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">Subject Group</dt>
                  <dd>
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        GROUP_BADGE_STYLES[viewSubject.group] || 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {viewSubject.group}
                    </span>
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">Assigned Classes</dt>
                  <dd className="font-semibold text-[#0F172A]">
                    {formatAssignedClasses(viewSubject.fromGrade, viewSubject.toGrade)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-500">Status</dt>
                  <dd>
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        viewSubject.status === 'Active'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                          : 'bg-amber-50 text-amber-700 border border-amber-200/80'
                      }`}
                    >
                      {viewSubject.status}
                    </span>
                  </dd>
                </div>
                <div className="pt-2 border-t border-slate-200/70">
                  <dt className="text-xs font-semibold text-slate-500 mb-1">Description</dt>
                  <dd className="text-xs text-slate-700 leading-relaxed">
                    {viewSubject.description || 'No description provided.'}
                  </dd>
                </div>
              </dl>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => {
                    const target = viewSubject;
                    setViewSubject(null);
                    openEditModal(target);
                  }}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Edit Subject
                </button>
                <button
                  onClick={() => setViewSubject(null)}
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Import Modal */}
      {importModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">Import Subjects</h2>
              <button
                onClick={() => setImportModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-300 hover:border-[#0D9488] rounded-xl p-8 bg-slate-50/70 transition-colors cursor-pointer text-center">
                <FileSpreadsheet className="w-10 h-10 text-[#0D9488]" />
                <div className="text-sm font-semibold text-[#0F172A]">
                  {importFileName || 'Click to upload CSV or Excel file'}
                </div>
                <p className="text-xs text-slate-500">Supported formats: .csv, .xlsx (max 5MB)</p>
                <input
                  type="file"
                  accept=".csv,.xlsx"
                  className="hidden"
                  onChange={(e) => setImportFileName(e.target.files?.[0]?.name || '')}
                />
              </label>

              <button
                type="button"
                onClick={() => showToast('Sample CSV template downloaded (mock).')}
                className="text-xs font-semibold text-[#0D9488] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download sample CSV template</span>
              </button>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  onClick={() => setImportModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleImportSubmit}
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Import File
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
              {deleteTarget.mode === 'single' && deleteTarget.item
                ? `Are you sure you want to delete ${deleteTarget.item.name} (${deleteTarget.item.code})?`
                : `Are you sure you want to delete ${selectedIds.length} selected subject(s)?`}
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