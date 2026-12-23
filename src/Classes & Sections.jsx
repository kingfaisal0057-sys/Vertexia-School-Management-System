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
  Plus,
  GraduationCap,
  Calendar,
  Pencil,
  Trash2,
  Eye,
  Copy,
  Maximize2,
  FileText,
  Layers,
  User,
  Clock,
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

const CAMPUSES = ['Main Campus', 'North Campus', 'PECHS Campus'];
const SESSIONS = ['2026 - 2027', '2025 - 2026', '2024 - 2025'];

const MODULE_TABS = [
  { id: 'classes', label: 'Classes & Sections', icon: GraduationCap },
  { id: 'subjects', label: 'Subjects', icon: BookOpen },
  { id: 'schedule', label: 'Class Schedule', icon: Calendar },
  { id: 'planner', label: 'Course Planner', icon: FileText },
];

// Initial 12 classes with 3 child sections each (36 sections total, 1,248 students exact sum)
const INITIAL_CLASSES = [
  {
    id: 'cls-1',
    name: 'Grade 1',
    coordinator: 'Miss Sarah Ahmed',
    session: '2026 - 2027',
    sections: [
      { id: 's1-a', name: 'Section A', room: 'R-101', capacity: 35, enrolled: 34, teacher: 'Miss Sarah Ahmed', status: 'Active' },
      { id: 's1-b', name: 'Section B', room: 'R-102', capacity: 35, enrolled: 34, teacher: 'Miss Sana Tariq', status: 'Active' },
      { id: 's1-c', name: 'Section C', room: 'R-103', capacity: 35, enrolled: 34, teacher: 'Miss Amna Khalid', status: 'Active' },
    ],
  },
  {
    id: 'cls-2',
    name: 'Grade 2',
    coordinator: 'Mr. Usman Raza',
    session: '2026 - 2027',
    sections: [
      { id: 's2-a', name: 'Section A', room: 'R-104', capacity: 36, enrolled: 35, teacher: 'Mr. Usman Raza', status: 'Active' },
      { id: 's2-b', name: 'Section B', room: 'R-105', capacity: 36, enrolled: 35, teacher: 'Miss Maham Noor', status: 'Active' },
      { id: 's2-c', name: 'Section C', room: 'R-106', capacity: 36, enrolled: 34, teacher: 'Mr. Saad Qureshi', status: 'Active' },
    ],
  },
  {
    id: 'cls-3',
    name: 'Grade 3',
    coordinator: 'Mrs. Ayesha Khan',
    session: '2026 - 2027',
    sections: [
      { id: 's3-a', name: 'Section A', room: 'R-201', capacity: 38, enrolled: 36, teacher: 'Mrs. Ayesha Khan', status: 'Active' },
      { id: 's3-b', name: 'Section B', room: 'R-202', capacity: 38, enrolled: 36, teacher: 'Miss Rabia Siddiqui', status: 'Active' },
      { id: 's3-c', name: 'Section C', room: 'R-203', capacity: 38, enrolled: 36, teacher: 'Mr. Hamza Javed', status: 'Active' },
    ],
  },
  {
    id: 'cls-4',
    name: 'Grade 4',
    coordinator: 'Mr. Imran Malik',
    session: '2026 - 2027',
    sections: [
      { id: 's4-a', name: 'Section A', room: 'R-204', capacity: 38, enrolled: 37, teacher: 'Mr. Imran Malik', status: 'Active' },
      { id: 's4-b', name: 'Section B', room: 'R-205', capacity: 38, enrolled: 37, teacher: 'Mrs. Sadia Kamran', status: 'Active' },
      { id: 's4-c', name: 'Section C', room: 'R-206', capacity: 38, enrolled: 36, teacher: 'Miss Iqra Nadeem', status: 'Active' },
    ],
  },
  {
    id: 'cls-5',
    name: 'Grade 5',
    coordinator: 'Miss Hina Farooq',
    session: '2026 - 2027',
    sections: [
      { id: 's5-a', name: 'Section A', room: 'R-207', capacity: 38, enrolled: 36, teacher: 'Miss Hina Farooq', status: 'Active' },
      { id: 's5-b', name: 'Section B', room: 'R-208', capacity: 38, enrolled: 35, teacher: 'Mr. Adeel Hassan', status: 'Active' },
      { id: 's5-c', name: 'Section C', room: 'R-209', capacity: 38, enrolled: 35, teacher: 'Mrs. Uzma Baig', status: 'Active' },
    ],
  },
  {
    id: 'cls-6',
    name: 'Grade 6',
    coordinator: 'Mr. Bilal Ahmed',
    session: '2026 - 2027',
    sections: [
      { id: 's6-a', name: 'Section A', room: 'R-301', capacity: 36, enrolled: 35, teacher: 'Mr. Bilal Ahmed', status: 'Active' },
      { id: 's6-b', name: 'Section B', room: 'R-302', capacity: 36, enrolled: 35, teacher: 'Miss Komal Raza', status: 'Active' },
      { id: 's6-c', name: 'Section C', room: 'R-303', capacity: 36, enrolled: 35, teacher: 'Mr. Kashif Ali', status: 'Active' },
    ],
  },
  {
    id: 'cls-7',
    name: 'Grade 7',
    coordinator: 'Mrs. Nadia Hussain',
    session: '2026 - 2027',
    sections: [
      { id: 's7-a', name: 'Section A', room: 'R-304', capacity: 36, enrolled: 35, teacher: 'Mrs. Nadia Hussain', status: 'Active' },
      { id: 's7-b', name: 'Section B', room: 'R-305', capacity: 36, enrolled: 35, teacher: 'Mr. Tariq Mahmood', status: 'Active' },
      { id: 's7-c', name: 'Section C', room: 'R-306', capacity: 36, enrolled: 34, teacher: 'Miss Zoya Shah', status: 'Active' },
    ],
  },
  {
    id: 'cls-8',
    name: 'Grade 8',
    coordinator: 'Mr. Zeeshan Ali',
    session: '2026 - 2027',
    sections: [
      { id: 's8-a', name: 'Section A', room: 'R-307', capacity: 35, enrolled: 34, teacher: 'Mr. Zeeshan Ali', status: 'Active' },
      { id: 's8-b', name: 'Section B', room: 'R-308', capacity: 35, enrolled: 34, teacher: 'Mrs. Farah Naeem', status: 'Active' },
      { id: 's8-c', name: 'Section C', room: 'R-309', capacity: 35, enrolled: 34, teacher: 'Mr. Owais Khan', status: 'Active' },
    ],
  },
  {
    id: 'cls-9',
    name: 'Grade 9',
    coordinator: 'Miss Maria Iqbal',
    session: '2026 - 2027',
    sections: [
      { id: 's9-a', name: 'Section A', room: 'R-401', capacity: 35, enrolled: 33, teacher: 'Miss Maria Iqbal', status: 'Active' },
      { id: 's9-b', name: 'Section B', room: 'R-402', capacity: 35, enrolled: 33, teacher: 'Mr. Danish Siddiqui', status: 'Active' },
      { id: 's9-c', name: 'Section C', room: 'R-403', capacity: 35, enrolled: 32, teacher: 'Mrs. Huma Aslam', status: 'Active' },
    ],
  },
  {
    id: 'cls-10',
    name: 'Grade 10',
    coordinator: 'Mr. Salman Khan',
    session: '2026 - 2027',
    sections: [
      { id: 's10-a', name: 'Section A', room: 'R-404', capacity: 35, enrolled: 33, teacher: 'Mr. Salman Khan', status: 'Active' },
      { id: 's10-b', name: 'Section B', room: 'R-405', capacity: 35, enrolled: 32, teacher: 'Mrs. Rubina Anwar', status: 'Active' },
      { id: 's10-c', name: 'Section C', room: 'R-406', capacity: 35, enrolled: 32, teacher: 'Mr. Fahad Mirza', status: 'Active' },
    ],
  },
  {
    id: 'cls-11',
    name: 'Grade 11',
    coordinator: 'Mrs. Saba Tariq',
    session: '2026 - 2027',
    sections: [
      { id: 's11-a', name: 'Section A', room: 'R-501', capacity: 32, enrolled: 29, teacher: 'Mrs. Saba Tariq', status: 'Active' },
      { id: 's11-b', name: 'Section B', room: 'R-502', capacity: 32, enrolled: 29, teacher: 'Mr. Kamran Younus', status: 'Active' },
      { id: 's11-c', name: 'Section C', room: 'R-503', capacity: 32, enrolled: 28, teacher: 'Miss Bushra Arif', status: 'Active' },
    ],
  },
  {
    id: 'cls-12',
    name: 'Grade 12',
    coordinator: 'Mr. Farhan Waqas',
    session: '2026 - 2027',
    sections: [
      { id: 's12-a', name: 'Section A', room: 'R-504', capacity: 30, enrolled: 28, teacher: 'Mr. Farhan Waqas', status: 'Active' },
      { id: 's12-b', name: 'Section B', room: 'R-505', capacity: 30, enrolled: 28, teacher: 'Mrs. Tayyaba Saeed', status: 'Active' },
      { id: 's12-c', name: 'Section C', room: 'R-506', capacity: 30, enrolled: 28, teacher: 'Mr. Noman Akram', status: 'Active' },
    ],
  },
];

// Mock data for secondary tabs (Subjects, Class Schedule, Course Planner)
const SUBJECTS_MOCK = [
  { code: 'ENG-101', name: 'English Language', dept: 'Languages', grades: 'Grade 1 – 12', type: 'Core' },
  { code: 'MTH-102', name: 'Mathematics', dept: 'Sciences', grades: 'Grade 1 – 12', type: 'Core' },
  { code: 'SCI-201', name: 'General Science', dept: 'Sciences', grades: 'Grade 1 – 8', type: 'Core' },
  { code: 'PHY-301', name: 'Physics', dept: 'Sciences', grades: 'Grade 9 – 12', type: 'Elective' },
  { code: 'CSC-105', name: 'Computer Science', dept: 'Technology', grades: 'Grade 3 – 12', type: 'Core' },
  { code: 'URD-103', name: 'Urdu Literature', dept: 'Languages', grades: 'Grade 1 – 12', type: 'Core' },
];

const SCHEDULE_MOCK = [
  { time: '08:00 – 08:45', mon: 'Mathematics (R-101)', tue: 'English (R-101)', wed: 'Science (Lab 1)', thu: 'Mathematics (R-101)', fri: 'Urdu (R-101)' },
  { time: '08:45 – 09:30', mon: 'English (R-101)', tue: 'Mathematics (R-101)', wed: 'Computer (IT-1)', thu: 'Science (Lab 1)', fri: 'Islamiyat (R-101)' },
  { time: '09:30 – 10:15', mon: 'Science (Lab 1)', tue: 'Urdu (R-101)', wed: 'Mathematics (R-101)', thu: 'English (R-101)', fri: 'Assembly / Activity' },
  { time: '10:45 – 11:30', mon: 'Computer (IT-1)', tue: 'Science (Lab 1)', wed: 'English (R-101)', thu: 'Urdu (R-101)', fri: 'Mathematics (R-101)' },
];

const PLANNER_MOCK = [
  { unit: 'Unit 1: Number Systems & Algebra', subject: 'Mathematics', grade: 'Grade 8', progress: 92, status: 'On Track' },
  { unit: 'Unit 2: Comprehension & Essay Writing', subject: 'English Language', grade: 'Grade 9', progress: 78, status: 'In Progress' },
  { unit: 'Unit 3: Forces, Motion & Energy', subject: 'Physics', grade: 'Grade 10', progress: 65, status: 'In Progress' },
  { unit: 'Unit 4: Algorithms & Flowcharts', subject: 'Computer Science', grade: 'Grade 7', progress: 100, status: 'Completed' },
];

export default function App() {
  const navigate = useNavigate();
  // Navigation & layout state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [academicsMenuOpen, setAcademicsMenuOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('classes');
  const [selectedCampus, setSelectedCampus] = useState('Main Campus');
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [academicSession, setAcademicSession] = useState('2026 - 2027');
  const [sessionMenuOpen, setSessionMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Core data & expand state
  const [classesData, setClassesData] = useState(INITIAL_CLASSES);
  const [expandedIds, setExpandedIds] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [globalSearch, setGlobalSearch] = useState('');
  const [openMenuClassId, setOpenMenuClassId] = useState(null);

  // Modal states
  const [classModalOpen, setClassModalOpen] = useState(false);
  const [editingClass, setEditingClass] = useState(null);
  const [classForm, setClassForm] = useState({ name: '', coordinator: '', session: '2026 - 2027' });
  const [classErrors, setClassErrors] = useState({});

  const [sectionModalOpen, setSectionModalOpen] = useState(false);
  const [targetClassForSection, setTargetClassForSection] = useState(null);
  const [editingSection, setEditingSection] = useState(null);
  const [sectionForm, setSectionForm] = useState({
    name: '',
    room: '',
    capacity: '35',
    enrolled: '0',
    teacher: '',
    status: 'Active',
  });
  const [sectionErrors, setSectionErrors] = useState({});

  const [viewClass, setViewClass] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null); // { type: 'class' | 'section', classItem, section? }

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
    const closeMenus = () => {
      setOpenMenuClassId(null);
      setSessionMenuOpen(false);
    };
    if (openMenuClassId !== null || sessionMenuOpen) {
      window.addEventListener('click', closeMenus);
      return () => window.removeEventListener('click', closeMenus);
    }
  }, [openMenuClassId, sessionMenuOpen]);

  // Dynamic KPI totals computed directly from state
  const kpiTotals = useMemo(() => {
    const totalClasses = classesData.length;
    const totalSections = classesData.reduce((sum, c) => sum + c.sections.length, 0);
    const totalStudents = classesData.reduce(
      (sum, c) => sum + c.sections.reduce((s, sec) => s + Number(sec.enrolled || 0), 0),
      0
    );
    return { totalClasses, totalSections, totalStudents };
  }, [classesData]);

  // Filtered classes & sections based on live search
  const filteredClasses = useMemo(() => {
    const q = (searchQuery || globalSearch).trim().toLowerCase();
    if (!q) return classesData;
    return classesData.filter((cls) => {
      const classMatch =
        cls.name.toLowerCase().includes(q) || cls.coordinator.toLowerCase().includes(q);
      const sectionMatch = cls.sections.some(
        (sec) =>
          sec.name.toLowerCase().includes(q) ||
          sec.room.toLowerCase().includes(q) ||
          sec.teacher.toLowerCase().includes(q)
      );
      return classMatch || sectionMatch;
    });
  }, [classesData, searchQuery, globalSearch]);

  const toggleExpandRow = (id) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleExpandAll = () => {
    setExpandedIds(filteredClasses.map((c) => c.id));
    showToast('All classes expanded.');
  };

  const handleCollapseAll = () => {
    setExpandedIds([]);
    showToast('All classes collapsed.');
  };

  // CSV Export
  const handleExportCsv = () => {
    const headers = ['Class', 'Coordinator', 'Session', 'Section', 'Room No.', 'Capacity', 'Enrolled', 'Section Teacher', 'Status'];
    const lines = [headers.join(',')];
    classesData.forEach((cls) => {
      if (cls.sections.length === 0) {
        lines.push([`"${cls.name}"`, `"${cls.coordinator}"`, cls.session, '', '', '', '', '', ''].join(','));
      } else {
        cls.sections.forEach((sec) => {
          lines.push(
            [
              `"${cls.name}"`,
              `"${cls.coordinator}"`,
              cls.session,
              `"${sec.name}"`,
              sec.room,
              sec.capacity,
              sec.enrolled,
              `"${sec.teacher}"`,
              sec.status,
            ].join(',')
          );
        });
      }
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vertexia_classes_sections_${academicSession.replace(/\s+/g, '')}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Exported Classes & Sections data to CSV.');
  };

  // Class CRUD handlers
  const openAddClassModal = () => {
    setEditingClass(null);
    setClassForm({ name: '', coordinator: '', session: academicSession });
    setClassErrors({});
    setClassModalOpen(true);
  };

  const openEditClassModal = (cls) => {
    setEditingClass(cls);
    setClassForm({ name: cls.name, coordinator: cls.coordinator, session: cls.session });
    setClassErrors({});
    setClassModalOpen(true);
  };

  const handleSaveClass = (e) => {
    e.preventDefault();
    const errs = {};
    if (!classForm.name.trim()) errs.name = 'Class name is required.';
    if (!classForm.coordinator.trim()) errs.coordinator = 'Coordinator teacher is required.';
    setClassErrors(errs);
    if (Object.keys(errs).length > 0) return;

    if (editingClass) {
      setClassesData((prev) =>
        prev.map((c) => (c.id === editingClass.id ? { ...c, ...classForm } : c))
      );
      showToast(`Updated ${classForm.name} successfully.`);
    } else {
      const newClass = {
        id: `cls-${Date.now()}`,
        name: classForm.name.trim(),
        coordinator: classForm.coordinator.trim(),
        session: classForm.session,
        sections: [],
      };
      setClassesData((prev) => [...prev, newClass]);
      showToast(`Created ${newClass.name} successfully.`);
    }
    setClassModalOpen(false);
  };

  const handleDuplicateClass = (cls) => {
    const copyId = `cls-${Date.now()}`;
    const duplicate = {
      ...cls,
      id: copyId,
      name: `${cls.name} (Copy)`,
      sections: cls.sections.map((s, idx) => ({ ...s, id: `${copyId}-s${idx}` })),
    };
    setClassesData((prev) => [...prev, duplicate]);
    showToast(`Duplicated ${cls.name}.`);
  };

  // Section CRUD handlers
  const openAddSectionModal = (cls) => {
    setTargetClassForSection(cls);
    setEditingSection(null);
    const nextLetter = String.fromCharCode(65 + cls.sections.length);
    setSectionForm({
      name: `Section ${nextLetter}`,
      room: '',
      capacity: '35',
      enrolled: '0',
      teacher: cls.coordinator,
      status: 'Active',
    });
    setSectionErrors({});
    setSectionModalOpen(true);
  };

  const openEditSectionModal = (cls, sec) => {
    setTargetClassForSection(cls);
    setEditingSection(sec);
    setSectionForm({
      name: sec.name,
      room: sec.room,
      capacity: String(sec.capacity),
      enrolled: String(sec.enrolled),
      teacher: sec.teacher,
      status: sec.status,
    });
    setSectionErrors({});
    setSectionModalOpen(true);
  };

  const handleSaveSection = (e) => {
    e.preventDefault();
    const errs = {};
    if (!sectionForm.name.trim()) errs.name = 'Section name is required.';
    if (!sectionForm.room.trim()) errs.room = 'Room number is required.';
    if (!sectionForm.teacher.trim()) errs.teacher = 'Section teacher is required.';
    const cap = Number(sectionForm.capacity);
    const enr = Number(sectionForm.enrolled);
    if (Number.isNaN(cap) || cap <= 0) errs.capacity = 'Enter a valid capacity.';
    if (Number.isNaN(enr) || enr < 0) errs.enrolled = 'Enter a valid count.';
    setSectionErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setClassesData((prev) =>
      prev.map((cls) => {
        if (cls.id !== targetClassForSection.id) return cls;
        if (editingSection) {
          return {
            ...cls,
            sections: cls.sections.map((s) =>
              s.id === editingSection.id
                ? { ...s, ...sectionForm, capacity: cap, enrolled: enr }
                : s
            ),
          };
        }
        return {
          ...cls,
          sections: [
            ...cls.sections,
            {
              id: `sec-${Date.now()}`,
              ...sectionForm,
              capacity: cap,
              enrolled: enr,
            },
          ],
        };
      })
    );

    if (!expandedIds.includes(targetClassForSection.id)) {
      setExpandedIds((prev) => [...prev, targetClassForSection.id]);
    }
    showToast(
      editingSection
        ? `Updated ${sectionForm.name} in ${targetClassForSection.name}.`
        : `Added ${sectionForm.name} to ${targetClassForSection.name}.`
    );
    setSectionModalOpen(false);
  };

  // Delete confirmation handler
  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.type === 'class') {
      setClassesData((prev) => prev.filter((c) => c.id !== deleteTarget.classItem.id));
      setExpandedIds((prev) => prev.filter((id) => id !== deleteTarget.classItem.id));
      showToast(`Deleted ${deleteTarget.classItem.name}.`);
    } else if (deleteTarget.type === 'section') {
      setClassesData((prev) =>
        prev.map((cls) =>
          cls.id === deleteTarget.classItem.id
            ? {
                ...cls,
                sections: cls.sections.filter((s) => s.id !== deleteTarget.section.id),
              }
            : cls
        )
      );
      showToast(`Deleted ${deleteTarget.section.name} from ${deleteTarget.classItem.name}.`);
    }
    setDeleteTarget(null);
  };

  const activeTabLabel =
    MODULE_TABS.find((t) => t.id === activeTab)?.label || 'Classes & Sections';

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

      {/* Dark Slate Sidebar (#0F172A) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0F172A] text-slate-300 flex flex-col shrink-0 transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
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

        {/* Navigation Links with Expanded Academics Submenu */}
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
                        const isActiveSub = activeTab === sub.id;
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
                                ? 'bg-teal-500/15 text-teal-300'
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
        {/* Top White Header Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen((o) => !o)}
              className="p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden cursor-pointer"
              aria-label="Toggle sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap">
              <span className="hover:text-slate-700 cursor-pointer">Home</span>
              <span className="text-slate-300">/</span>
              <span className="hover:text-slate-700 cursor-pointer">Academics</span>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">{activeTabLabel}</span>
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
                      <p className="text-slate-500 mt-0.5">Grade 8 Section B moved to R-308.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">New Coordinator Assigned</p>
                      <p className="text-slate-500 mt-0.5">Mrs. Saba Tariq assigned to Grade 11.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Session Sync Complete</p>
                      <p className="text-slate-500 mt-0.5">1,248 students enrolled across 36 sections.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => showToast('Academics module help guide ready.')}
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
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                Classes &amp; Sections
              </h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Manage academic classes, create sections, and configure class details.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Academic Session Dropdown */}
              <div className="relative" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => setSessionMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg shadow-2xs transition-colors cursor-pointer"
                >
                  <span>Academic Session</span>
                  <ChevronDown className="w-4 h-4 text-slate-500" />
                </button>
                {sessionMenuOpen && (
                  <div className="absolute right-0 mt-1.5 w-44 bg-white border border-[#E2E8F0] rounded-xl shadow-xl z-30 py-1 text-xs">
                    {SESSIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => {
                          setAcademicSession(s);
                          setSessionMenuOpen(false);
                          showToast(`Switched to academic session ${s}.`);
                        }}
                        className={`w-full text-left px-3 py-2 flex items-center justify-between cursor-pointer ${
                          academicSession === s
                            ? 'bg-teal-50 text-[#0D9488] font-semibold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{s}</span>
                        {academicSession === s && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={handleExportCsv}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg shadow-2xs transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4 text-slate-600" />
                <span>Export</span>
              </button>
              <button
                onClick={openAddClassModal}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-sm transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add Class</span>
              </button>
            </div>
          </div>

          {/* 4 KPI Summary Cards (Dynamically computed) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Total Classes</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {kpiTotals.totalClasses}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Total Sections</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {kpiTotals.totalSections}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Total Students</div>
                <div className="text-2xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {kpiTotals.totalStudents.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E2E8F0] p-4 shadow-2xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-medium text-slate-500">Academic Session</div>
                <div className="text-xl font-bold text-[#0F172A] tracking-tight mt-0.5">
                  {academicSession}
                </div>
              </div>
            </div>
          </div>

          {/* Module Tabs Bar */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs p-1.5 grid grid-cols-2 md:grid-cols-4 gap-1.5">
            {MODULE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                onClick={() => navigate(
  tab.id === 'classes' ? '/classes' :
  tab.id === 'subjects' ? '/subjects' :
  tab.id === 'schedule' ? '/class-schedule' :
  '/course-planner'
)}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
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

          {/* Active Tab Content */}
          {activeTab === 'classes' && (
            <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
              {/* Table Toolbar */}
              <div className="p-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search class or section..."
                    className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0D9488]/25 focus:border-[#0D9488]"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleExpandAll}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5 text-slate-500" />
                    <span>Expand All</span>
                  </button>
                  <button
                    onClick={handleCollapseAll}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                  >
                    <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                    <span>Collapse All</span>
                  </button>
                </div>
              </div>

              {/* Expandable Classes & Sections Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[820px]">
                  <thead>
                    <tr className="bg-slate-50/80 border-b border-[#E2E8F0] text-xs font-semibold text-slate-600">
                      <th className="py-3 pl-4 pr-2 w-10"></th>
                      <th className="py-3 px-3">Class</th>
                      <th className="py-3 px-3 text-center">No. of Sections</th>
                      <th className="py-3 px-3 text-center">Total Students</th>
                      <th className="py-3 px-3">Class Teacher (Coordinator)</th>
                      <th className="py-3 pr-4 pl-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]/80 text-[13px]">
                    {filteredClasses.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-14 text-center">
                          <div className="flex flex-col items-center gap-2 text-slate-500">
                            <GraduationCap className="w-9 h-9 text-slate-300" />
                            <p className="font-semibold text-[#0F172A]">No classes or sections found</p>
                            <p className="text-xs">Try another keyword or clear your search filter.</p>
                            <button
                              onClick={() => {
                                setSearchQuery('');
                                setGlobalSearch('');
                              }}
                              className="mt-2 px-4 py-1.5 text-xs font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                            >
                              Clear Search
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filteredClasses.map((cls) => {
                        const isExpanded = expandedIds.includes(cls.id);
                        const classTotalStudents = cls.sections.reduce(
                          (sum, s) => sum + Number(s.enrolled || 0),
                          0
                        );

                        return (
                          <React.Fragment key={cls.id}>
                            <tr
                              className={`transition-colors ${
                                isExpanded ? 'bg-teal-50/30' : 'hover:bg-slate-50/80'
                              }`}
                            >
                              <td className="py-3 pl-4 pr-2">
                                <button
                                  onClick={() => toggleExpandRow(cls.id)}
                                  aria-label={`Toggle ${cls.name} sections`}
                                  className="p-1 rounded-md text-slate-500 hover:text-[#0D9488] hover:bg-teal-50 transition-colors cursor-pointer"
                                >
                                  <ChevronDown
                                    className={`w-4 h-4 transition-transform ${
                                      isExpanded ? 'rotate-180 text-[#0D9488]' : ''
                                    }`}
                                  />
                                </button>
                              </td>
                              <td className="py-3 px-3">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                                    <GraduationCap className="w-4 h-4" />
                                  </div>
                                  <span className="font-bold text-[#0F172A]">{cls.name}</span>
                                </div>
                              </td>
                              <td className="py-3 px-3 text-center font-semibold text-slate-700">
                                {cls.sections.length}
                              </td>
                              <td className="py-3 px-3 text-center font-semibold text-[#0F172A]">
                                {classTotalStudents}
                              </td>
                              <td className="py-3 px-3">
                                <div className="flex items-center gap-2 text-slate-700">
                                  <User className="w-4 h-4 text-slate-400 shrink-0" />
                                  <span>{cls.coordinator}</span>
                                </div>
                              </td>
                              <td className="py-3 pr-4 pl-3 text-right">
                                <div className="inline-flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => openEditClassModal(cls)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                                  >
                                    <Pencil className="w-3.5 h-3.5 text-slate-500" />
                                    <span>Edit</span>
                                  </button>
                                  <button
                                    onClick={() => openAddSectionModal(cls)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#0F172A] bg-white hover:bg-teal-50 hover:text-[#0D9488] hover:border-teal-200 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>Add Section</span>
                                  </button>
                                  <div className="relative">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setOpenMenuClassId((cur) => (cur === cls.id ? null : cls.id));
                                      }}
                                      aria-label="More actions"
                                      className="p-1.5 rounded-lg text-slate-500 hover:text-[#0F172A] hover:bg-slate-100 cursor-pointer"
                                    >
                                      <MoreVertical className="w-4 h-4" />
                                    </button>
                                    {openMenuClassId === cls.id && (
                                      <div
                                        onClick={(e) => e.stopPropagation()}
                                        className="absolute right-0 mt-1 w-44 bg-white border border-[#E2E8F0] rounded-xl shadow-xl z-30 py-1 text-xs text-left"
                                      >
                                        <button
                                          onClick={() => {
                                            setViewClass(cls);
                                            setOpenMenuClassId(null);
                                          }}
                                          className="w-full px-3 py-2 flex items-center gap-2 text-slate-700 hover:bg-slate-50 cursor-pointer"
                                        >
                                          <Eye className="w-3.5 h-3.5 text-slate-500" />
                                          <span>View Details</span>
                                        </button>
                                        <button
                                          onClick={() => {
                                            handleDuplicateClass(cls);
                                            setOpenMenuClassId(null);
                                          }}
                                          className="w-full px-3 py-2 flex items-center gap-2 text-slate-700 hover:bg-slate-50 cursor-pointer"
                                        >
                                          <Copy className="w-3.5 h-3.5 text-slate-500" />
                                          <span>Duplicate Class</span>
                                        </button>
                                        <button
                                          onClick={() => {
                                            setDeleteTarget({ type: 'class', classItem: cls });
                                            setOpenMenuClassId(null);
                                          }}
                                          className="w-full px-3 py-2 flex items-center gap-2 text-rose-600 hover:bg-rose-50 cursor-pointer"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                          <span>Delete Class</span>
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </td>
                            </tr>

                            {/* Expanded Indented Sections Sub-table */}
                            {isExpanded && (
                              <tr className="bg-slate-50/70">
                                <td colSpan={6} className="p-0">
                                  <div className="px-6 sm:px-12 py-4 border-t border-[#E2E8F0]/70">
                                    {cls.sections.length === 0 ? (
                                      <div className="py-6 text-center text-xs text-slate-500 bg-white rounded-lg border border-dashed border-slate-300">
                                        No sections added yet for {cls.name}.{' '}
                                        <button
                                          onClick={() => openAddSectionModal(cls)}
                                          className="text-[#0D9488] font-semibold hover:underline cursor-pointer"
                                        >
                                          + Add Section
                                        </button>
                                      </div>
                                    ) : (
                                      <div className="bg-white rounded-lg border border-[#E2E8F0] overflow-hidden shadow-2xs">
                                        <table className="w-full text-left border-collapse text-xs">
                                          <thead>
                                            <tr className="bg-slate-50 border-b border-[#E2E8F0] text-slate-600 font-semibold">
                                              <th className="py-2.5 px-4">Section Name</th>
                                              <th className="py-2.5 px-3">Room No.</th>
                                              <th className="py-2.5 px-3 text-center">Capacity</th>
                                              <th className="py-2.5 px-3 text-center">Enrolled Students</th>
                                              <th className="py-2.5 px-3">Section Teacher</th>
                                              <th className="py-2.5 px-3">Status</th>
                                              <th className="py-2.5 px-4 text-right">Actions</th>
                                            </tr>
                                          </thead>
                                          <tbody className="divide-y divide-slate-100">
                                            {cls.sections.map((sec) => (
                                              <tr key={sec.id} className="hover:bg-slate-50/60">
                                                <td className="py-2.5 px-4 font-semibold text-[#0F172A]">
                                                  {sec.name}
                                                </td>
                                                <td className="py-2.5 px-3 text-slate-600 font-mono">
                                                  {sec.room}
                                                </td>
                                                <td className="py-2.5 px-3 text-center text-slate-600">
                                                  {sec.capacity}
                                                </td>
                                                <td className="py-2.5 px-3 text-center font-semibold text-[#0F172A]">
                                                  {sec.enrolled}
                                                </td>
                                                <td className="py-2.5 px-3 text-slate-700">
                                                  {sec.teacher}
                                                </td>
                                                <td className="py-2.5 px-3">
                                                  <span
                                                    className={`inline-flex px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                                                      sec.status === 'Active'
                                                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                                                        : 'bg-amber-50 text-amber-700 border border-amber-200/80'
                                                    }`}
                                                  >
                                                    {sec.status}
                                                  </span>
                                                </td>
                                                <td className="py-2.5 px-4 text-right">
                                                  <div className="inline-flex items-center gap-1">
                                                    <button
                                                      onClick={() => openEditSectionModal(cls, sec)}
                                                      title="Edit Section"
                                                      className="p-1.5 rounded-md text-slate-500 hover:text-sky-600 hover:bg-sky-50 cursor-pointer"
                                                    >
                                                      <Pencil className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                      onClick={() =>
                                                        setDeleteTarget({
                                                          type: 'section',
                                                          classItem: cls,
                                                          section: sec,
                                                        })
                                                      }
                                                      title="Delete Section"
                                                      className="p-1.5 rounded-md text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                                    >
                                                      <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                  </div>
                                                </td>
                                              </tr>
                                            ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Secondary Tab: Subjects */}
          {activeTab === 'subjects' && (
            <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">Subjects Catalog</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Core and elective subjects assigned across grades for {academicSession}.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('classes')}
                  className="text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                >
                  Back to Classes &amp; Sections
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-[#E2E8F0] text-xs font-semibold text-slate-600">
                      <th className="py-3 px-6">Code</th>
                      <th className="py-3 px-4">Subject Name</th>
                      <th className="py-3 px-4">Department</th>
                      <th className="py-3 px-4">Assigned Grades</th>
                      <th className="py-3 px-6">Type</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-[13px]">
                    {SUBJECTS_MOCK.map((subj) => (
                      <tr key={subj.code} className="hover:bg-slate-50/70">
                        <td className="py-3 px-6 font-mono text-xs font-semibold text-[#0D9488]">
                          {subj.code}
                        </td>
                        <td className="py-3 px-4 font-semibold text-[#0F172A]">{subj.name}</td>
                        <td className="py-3 px-4 text-slate-600">{subj.dept}</td>
                        <td className="py-3 px-4 text-slate-600">{subj.grades}</td>
                        <td className="py-3 px-6">
                          <span
                            className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              subj.type === 'Core'
                                ? 'bg-teal-50 text-[#0D9488] border border-teal-200/80'
                                : 'bg-sky-50 text-sky-700 border border-sky-200/80'
                            }`}
                          >
                            {subj.type}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Secondary Tab: Class Schedule */}
          {activeTab === 'schedule' && (
            <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">Weekly Class Schedule</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Sample timetable view for Grade 1 — Section A ({academicSession}).
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('classes')}
                  className="text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                >
                  Back to Classes &amp; Sections
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs min-w-[720px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-[#E2E8F0] text-slate-600 font-semibold">
                      <th className="py-3 px-6">Time Slot</th>
                      <th className="py-3 px-4">Monday</th>
                      <th className="py-3 px-4">Tuesday</th>
                      <th className="py-3 px-4">Wednesday</th>
                      <th className="py-3 px-4">Thursday</th>
                      <th className="py-3 px-4">Friday</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {SCHEDULE_MOCK.map((row) => (
                      <tr key={row.time} className="hover:bg-slate-50/70">
                        <td className="py-3 px-6 font-semibold text-[#0F172A] whitespace-nowrap flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#0D9488]" />
                          {row.time}
                        </td>
                        <td className="py-3 px-4 text-slate-700">{row.mon}</td>
                        <td className="py-3 px-4 text-slate-700">{row.tue}</td>
                        <td className="py-3 px-4 text-slate-700">{row.wed}</td>
                        <td className="py-3 px-4 text-slate-700">{row.thu}</td>
                        <td className="py-3 px-4 text-slate-700">{row.fri}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Secondary Tab: Course Planner */}
          {activeTab === 'planner' && (
            <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-bold text-[#0F172A]">Course Planner &amp; Syllabus</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Curriculum completion tracking for {academicSession}.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('classes')}
                  className="text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                >
                  Back to Classes &amp; Sections
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {PLANNER_MOCK.map((item) => (
                  <div
                    key={item.unit}
                    className="border border-[#E2E8F0] rounded-xl p-4 bg-slate-50/50 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-[#0F172A]">{item.unit}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {item.subject} &bull; {item.grade}
                        </p>
                      </div>
                      <span
                        className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
                          item.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                            : item.status === 'On Track'
                            ? 'bg-teal-50 text-[#0D9488] border border-teal-200/80'
                            : 'bg-amber-50 text-amber-700 border border-amber-200/80'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                        <span>Progress</span>
                        <span>{item.progress}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#0D9488]"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add / Edit Class Modal */}
      {classModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-[#0F172A]">
                  {editingClass ? 'Edit Class' : 'Add New Class'}
                </h2>
              </div>
              <button
                onClick={() => setClassModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveClass} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Class Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={classForm.name}
                  onChange={(e) => setClassForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Grade 13"
                  className={inputClass(classErrors.name)}
                />
                {classErrors.name && (
                  <p className="text-[11px] text-rose-500 mt-1">{classErrors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Coordinator Teacher <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={classForm.coordinator}
                  onChange={(e) => setClassForm((f) => ({ ...f, coordinator: e.target.value }))}
                  placeholder="e.g. Miss Sarah Ahmed"
                  className={inputClass(classErrors.coordinator)}
                />
                {classErrors.coordinator && (
                  <p className="text-[11px] text-rose-500 mt-1">{classErrors.coordinator}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                  Academic Session
                </label>
                <select
                  value={classForm.session}
                  onChange={(e) => setClassForm((f) => ({ ...f, session: e.target.value }))}
                  className={inputClass(false)}
                >
                  {SESSIONS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setClassModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  {editingClass ? 'Save Changes' : 'Create Class'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add / Edit Section Modal */}
      {sectionModalOpen && targetClassForSection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-[#0F172A]">
                  {editingSection ? 'Edit Section' : 'Add Section'} — {targetClassForSection.name}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Configure room assignment, capacity, and section teacher.
                </p>
              </div>
              <button
                onClick={() => setSectionModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSaveSection} className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Section Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={sectionForm.name}
                    onChange={(e) => setSectionForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="e.g. Section D"
                    className={inputClass(sectionErrors.name)}
                  />
                  {sectionErrors.name && (
                    <p className="text-[11px] text-rose-500 mt-1">{sectionErrors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Room No. <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={sectionForm.room}
                    onChange={(e) => setSectionForm((f) => ({ ...f, room: e.target.value }))}
                    placeholder="e.g. R-108"
                    className={inputClass(sectionErrors.room)}
                  />
                  {sectionErrors.room && (
                    <p className="text-[11px] text-rose-500 mt-1">{sectionErrors.room}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Capacity <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={sectionForm.capacity}
                    onChange={(e) => setSectionForm((f) => ({ ...f, capacity: e.target.value }))}
                    className={inputClass(sectionErrors.capacity)}
                  />
                  {sectionErrors.capacity && (
                    <p className="text-[11px] text-rose-500 mt-1">{sectionErrors.capacity}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Enrolled Students <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={sectionForm.enrolled}
                    onChange={(e) => setSectionForm((f) => ({ ...f, enrolled: e.target.value }))}
                    className={inputClass(sectionErrors.enrolled)}
                  />
                  {sectionErrors.enrolled && (
                    <p className="text-[11px] text-rose-500 mt-1">{sectionErrors.enrolled}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Section Teacher <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={sectionForm.teacher}
                    onChange={(e) => setSectionForm((f) => ({ ...f, teacher: e.target.value }))}
                    placeholder="Teacher name"
                    className={inputClass(sectionErrors.teacher)}
                  />
                  {sectionErrors.teacher && (
                    <p className="text-[11px] text-rose-500 mt-1">{sectionErrors.teacher}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0F172A] mb-1">Status</label>
                  <select
                    value={sectionForm.status}
                    onChange={(e) => setSectionForm((f) => ({ ...f, status: e.target.value }))}
                    className={inputClass(false)}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSectionModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  {editingSection ? 'Save Section' : 'Add Section'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Class Details Modal */}
      {viewClass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <h2 className="text-base font-bold text-[#0F172A]">{viewClass.name} — Details</h2>
              <button
                onClick={() => setViewClass(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <dl className="bg-slate-50 rounded-xl border border-[#E2E8F0] p-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">Coordinator</dt>
                  <dd className="font-semibold text-[#0F172A]">{viewClass.coordinator}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Academic Session</dt>
                  <dd className="font-semibold text-[#0F172A]">{viewClass.session}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Sections</dt>
                  <dd className="font-semibold text-[#0F172A]">{viewClass.sections.length}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Total Students</dt>
                  <dd className="font-semibold text-[#0D9488]">
                    {viewClass.sections.reduce((sum, s) => sum + Number(s.enrolled || 0), 0)}
                  </dd>
                </div>
              </dl>
              <div className="flex justify-end">
                <button
                  onClick={() => setViewClass(null)}
                  className="px-4 py-2 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Destructive Delete Confirmation Dialog */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-sm p-6">
            <div className="w-11 h-11 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">Confirm Deletion</h3>
            <p className="text-sm text-slate-500 mt-1.5">
              {deleteTarget.type === 'class'
                ? `Are you sure you want to delete ${deleteTarget.classItem.name} and all its ${deleteTarget.classItem.sections.length} section(s)?`
                : `Are you sure you want to delete ${deleteTarget.section.name} from ${deleteTarget.classItem.name}?`}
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