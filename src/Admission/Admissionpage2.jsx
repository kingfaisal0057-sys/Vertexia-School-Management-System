import React, { useState, useRef } from 'react';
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
  ArrowLeft,
  ArrowRight,
  User,
  MapPin,
  RefreshCw,
  Upload,
  Trash2,
  Save,
  Check,
  FileText,
  GraduationCap,
  ShieldCheck,
  Phone,
  Edit3,
  Sparkles,
} from 'lucide-react';

// Sidebar navigation in exact required order (Communication completely removed)
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, hasSub: false },
  { id: 'admissions', label: 'Admissions', icon: UserPlus, hasSub: false },
  { id: 'students', label: 'Students', icon: Users, hasSub: false },
  { id: 'parents', label: 'Parents & Guardians', icon: UserCheck, hasSub: false },
  { id: 'academics', label: 'Academics', icon: BookOpen, hasSub: true },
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
const GRADES = Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`);
const SESSIONS = ['2026 - 2027', '2025 - 2026', '2027 - 2028'];
const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 'Multan'];

const STEPS = [
  { id: 1, label: 'Student Details' },
  { id: 2, label: 'Parent/Guardian' },
  { id: 3, label: 'Academic Info' },
  { id: 4, label: 'Documents' },
  { id: 5, label: 'Review & Submit' },
];

const INITIAL_FORM_DATA = {
  // Step 1: Student Information
  fullName: 'Ali Hassan',
  gender: 'Male',
  dob: '2018-03-15',
  bFormNo: '42101-1234567-1',
  religion: 'Islam',
  nationality: 'Pakistani',
  placeOfBirth: 'Karachi',
  bloodGroup: 'O+',
  photoUrl: null,
  // Step 1: Admission Information
  admissionNo: 'ADM-1249',
  admissionDate: '2026-12-17',
  session: '2026 - 2027',
  className: 'Grade 3',
  section: 'A',
  // Step 1: Address Information
  address: 'House No. 45, Block B, Gulshan-e-Iqbal',
  city: 'Karachi',
  area: 'Gulshan-e-Iqbal',
  postalCode: '75300',
  // Step 2: Parent / Guardian (matching screenshot defaults)
  sameAsGuardian: false,
  fatherName: 'Muhammad Khan',
  fatherRelation: 'Father',
  fatherCnic: '42101-1234567-1',
  fatherPhone: '0300-1234567',
  fatherEmail: 'm.khan@email.com',
  fatherOccupation: 'Businessman',
  fatherOrganization: 'Khan Traders',
  motherName: 'Ayesha Khan',
  motherRelation: 'Mother',
  motherCnic: '42101-7654321-2',
  motherPhone: '0301-9876543',
  motherEmail: 'ayesha.khan@email.com',
  motherOccupation: 'Housewife',
  // Step 2: Separate Guardian Toggle
  hasOtherGuardian: false,
  guardianName: '',
  guardianRelation: 'Uncle',
  guardianCnic: '',
  guardianPhone: '',
  guardianEmail: '',
  guardianOccupation: '',
  // Step 3: Academic Info
  previousSchool: 'Beaconhouse Primary School',
  previousClass: 'Grade 2',
  tcNumber: 'TC-2026-882',
  rollNo: '14',
  admissionType: 'New Admission',
  feeDiscount: 'None',
  transportRequired: false,
  hostelRequired: false,
  // Step 4: Documents
  documents: [
    { id: 'bform', label: 'B-Form / Birth Certificate', required: true, fileName: 'ali_hassan_bform.pdf', size: '420 KB', uploaded: true },
    { id: 'cnic', label: "Father's CNIC Copy", required: true, fileName: 'father_cnic_copy.pdf', size: '310 KB', uploaded: true },
    { id: 'slc', label: 'Previous School Leaving Certificate', required: false, fileName: '', size: '', uploaded: false },
    { id: 'photos', label: 'Passport Size Photographs (4)', required: true, fileName: '', size: '', uploaded: false },
    { id: 'vaccination', label: 'Vaccination Card', required: false, fileName: '', size: '', uploaded: false },
  ],
  // Step 5: Declaration
  declarationAccepted: false,
};

export default function App() {
  // Layout state
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('admissions');
  const [selectedCampus, setSelectedCampus] = useState('Main Campus');
  const [campusMenuOpen, setCampusMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  // Wizard state — opens directly on Step 2: Parent/Guardian with Step 1 completed
  const [currentStep, setCurrentStep] = useState(2);
  const [maxCompletedStep, setMaxCompletedStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const photoInputRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleAutoGenerateId = () => {
    const rand = Math.floor(1250 + Math.random() * 850);
    const newId = `ADM-${rand}`;
    updateField('admissionNo', newId);
    showToast(`Generated new Admission No: ${newId}`);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPG, PNG).', 'error');
      return;
    }
    const url = URL.createObjectURL(file);
    updateField('photoUrl', url);
    showToast('Student photo uploaded successfully.');
  };

  const handlePhotoRemove = () => {
    updateField('photoUrl', null);
    if (photoInputRef.current) photoInputRef.current.value = '';
    showToast('Student photo removed.');
  };

  const handleDocumentUpload = (docId) => {
    const mockFileNames = {
      bform: 'ali_hassan_bform.pdf',
      cnic: 'father_cnic_copy.pdf',
      slc: 'school_leaving_cert.pdf',
      photos: 'passport_photos.zip',
      vaccination: 'vaccination_card.pdf',
    };
    const mockSizes = {
      bform: '420 KB',
      cnic: '310 KB',
      slc: '580 KB',
      photos: '1.2 MB',
      vaccination: '295 KB',
    };
    setFormData((prev) => ({
      ...prev,
      documents: prev.documents.map((d) =>
        d.id === docId
          ? { ...d, uploaded: true, fileName: mockFileNames[docId] || 'document.pdf', size: mockSizes[docId] || '350 KB' }
          : d
      ),
    }));
    showToast('Document uploaded successfully.');
  };

  const handleDocumentRemove = (docId) => {
    setFormData((prev) => ({
      ...prev,
      documents: prev.documents.map((d) =>
        d.id === docId ? { ...d, uploaded: false, fileName: '', size: '' } : d
      ),
    }));
    showToast('Document removed.');
  };

  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required.';
      if (!formData.gender) newErrors.gender = 'Gender is required.';
      if (!formData.dob) newErrors.dob = 'Date of birth is required.';
      if (!formData.religion) newErrors.religion = 'Religion is required.';
      if (!formData.admissionNo.trim()) newErrors.admissionNo = 'Admission No. is required.';
      if (!formData.admissionDate) newErrors.admissionDate = 'Admission date is required.';
      if (!formData.session) newErrors.session = 'Academic session is required.';
      if (!formData.className) newErrors.className = 'Class is required.';
      if (!formData.section) newErrors.section = 'Section is required.';
      if (!formData.address.trim()) newErrors.address = 'Residential address is required.';
      if (!formData.city) newErrors.city = 'City is required.';
    } else if (step === 2) {
      if (!formData.fatherName.trim()) newErrors.fatherName = 'Full name is required.';
      if (!formData.fatherRelation) newErrors.fatherRelation = 'Relation is required.';
      if (!formData.fatherCnic.trim()) newErrors.fatherCnic = 'CNIC No. is required.';
      if (!formData.fatherPhone.trim()) newErrors.fatherPhone = 'Mobile No. is required.';
      if (!formData.motherName.trim()) newErrors.motherName = 'Full name is required.';
      if (!formData.motherRelation) newErrors.motherRelation = 'Relation is required.';
      if (formData.hasOtherGuardian && !formData.guardianName.trim()) {
        newErrors.guardianName = "Guardian's full name is required.";
      }
    } else if (step === 5) {
      if (!formData.declarationAccepted) {
        newErrors.declarationAccepted = 'Please confirm the declaration before submitting.';
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) {
      showToast('Please fix the highlighted required fields.', 'error');
      return;
    }
    if (currentStep < 5) {
      setMaxCompletedStep((prev) => Math.max(prev, currentStep));
      setCurrentStep((s) => s + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setMaxCompletedStep(5);
      setIsSubmitted(true);
      showToast(`Admission ${formData.admissionNo} submitted successfully!`);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSaveDraft = () => {
    try {
      localStorage.setItem('vertexia_admission_draft', JSON.stringify(formData));
    } catch {
      // Ignore storage errors in restricted previews
    }
    showToast('Admission saved as draft.');
  };

  const handleResetWizard = () => {
    setFormData({
      ...INITIAL_FORM_DATA,
      admissionNo: `ADM-${Math.floor(1250 + Math.random() * 850)}`,
    });
    setCurrentStep(1);
    setMaxCompletedStep(0);
    setErrors({});
    setIsSubmitted(false);
    setCancelDialogOpen(false);
    showToast('Form reset for a new admission.');
  };

  const getNextButtonLabel = () => {
    if (currentStep === 1) return 'Next: Parent/Guardian';
    if (currentStep === 2) return 'Next: Academic Info';
    if (currentStep === 3) return 'Next: Documents';
    if (currentStep === 4) return 'Next: Review & Submit';
    return 'Submit Admission';
  };

  const inputClass = (hasError) =>
    `w-full px-3 py-2 text-sm bg-white border rounded-lg text-[#0F172A] transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-rose-400 focus:ring-rose-200 focus:border-rose-500'
        : 'border-[#E2E8F0] focus:ring-[#0D9488]/25 focus:border-[#0D9488]'
    }`;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex font-sans antialiased">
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
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveNav(item.id);
                  setSidebarOpen(false);
                  if (item.id !== 'admissions') {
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
              <span className="hover:text-slate-700 cursor-pointer">Admissions</span>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-[#0F172A]">New Admission</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-end max-w-2xl">
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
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
                      <p className="font-semibold text-[#0F172A]">Draft Auto-Save Enabled</p>
                      <p className="text-slate-500 mt-0.5">Use Save as Draft anytime to preserve progress.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Session 2026 - 2027</p>
                      <p className="text-slate-500 mt-0.5">New admissions open for Grades 1–10.</p>
                    </div>
                    <div className="px-4 py-3 hover:bg-slate-50">
                      <p className="font-semibold text-[#0F172A]">Document Verification</p>
                      <p className="text-slate-500 mt-0.5">B-Form and CNIC copies required.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => showToast('New Admission Wizard Help opened.')}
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
        <main className="flex-1 p-4 sm:p-6 pb-24 max-w-[1600px] w-full mx-auto space-y-5">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">New Admission</h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Register a new student and create an admission record.
              </p>
            </div>
            <button
              onClick={() => setCancelDialogOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg shadow-2xs transition-colors self-start sm:self-auto cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-slate-600" />
              <span>Back to Admissions</span>
            </button>
          </div>

          {isSubmitted ? (
            /* Success Confirmation State */
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs p-8 sm:p-12 text-center max-w-2xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-teal-50 text-[#0D9488] flex items-center justify-center mx-auto mb-5 ring-8 ring-teal-50/50">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="text-2xl font-bold text-[#0F172A]">Admission Submitted Successfully!</h2>
              <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
                <span className="font-semibold text-[#0F172A]">{formData.fullName}</span> has been registered under{' '}
                <span className="font-semibold text-[#0F172A]">{selectedCampus}</span> for session{' '}
                <span className="font-semibold text-[#0F172A]">{formData.session}</span>.
              </p>
              <div className="mt-6 inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-slate-50 border border-[#E2E8F0]">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Admission No.</span>
                <span className="text-lg font-bold text-[#0D9488]">{formData.admissionNo}</span>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={handleResetWizard}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-[#0D9488] text-white hover:bg-[#0F766E] transition-colors cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" /> Register Another Student
                </button>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  View Summary
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* 5-Step Horizontal Stepper Bar */}
              <div className="bg-white rounded-xl border border-[#E2E8F0] px-4 sm:px-8 py-4 shadow-2xs overflow-x-auto">
                <div className="flex items-center justify-between min-w-[600px]">
                  {STEPS.map((step, idx) => {
                    const isActive = currentStep === step.id;
                    const isCompleted = currentStep > step.id || maxCompletedStep >= step.id;
                    const isClickable = step.id <= maxCompletedStep + 1;
                    return (
                      <React.Fragment key={step.id}>
                        <button
                          type="button"
                          onClick={() => {
                            if (isClickable) {
                              setCurrentStep(step.id);
                              setErrors({});
                            }
                          }}
                          className={`flex flex-col items-center gap-1.5 group transition-opacity ${
                            isClickable ? 'cursor-pointer' : 'cursor-not-allowed opacity-60'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                              isActive
                                ? 'bg-[#0D9488] text-white ring-4 ring-teal-50 shadow-sm'
                                : isCompleted
                                ? 'bg-[#0D9488] text-white'
                                : 'bg-white border-2 border-slate-300 text-slate-500'
                            }`}
                          >
                            {isCompleted && !isActive ? <Check className="w-4 h-4" /> : step.id}
                          </div>
                          <span
                            className={`text-xs whitespace-nowrap ${
                              isActive
                                ? 'font-bold text-[#0D9488]'
                                : isCompleted
                                ? 'font-semibold text-[#0F172A]'
                                : 'font-medium text-slate-500'
                            }`}
                          >
                            {step.label}
                          </span>
                        </button>
                        {idx < STEPS.length - 1 && (
                          <div className="flex-1 h-[2px] mx-3 -mt-5 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full bg-[#0D9488] transition-all duration-300 ${
                                currentStep > step.id ? 'w-full' : 'w-0'
                              }`}
                            />
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              {/* STEP 1: Student Details */}
              {currentStep === 1 && (
                <div className="space-y-5">
                  {/* Two-column grid: Left ~65% (8 cols), Right ~35% (4 cols) */}
                  <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                    {/* Left Card: Student Information */}
                    <div className="xl:col-span-8 bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
                      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                          <User className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="text-sm font-bold text-[#0F172A]">Student Information</h2>
                          <p className="text-xs text-slate-500">Enter the student's personal and basic information.</p>
                        </div>
                      </div>

                      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                            Full Name <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => updateField('fullName', e.target.value)}
                            className={inputClass(errors.fullName)}
                            placeholder="Enter full name"
                          />
                          {errors.fullName && <p className="text-[11px] text-rose-500 mt-1">{errors.fullName}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                            Gender <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={formData.gender}
                            onChange={(e) => updateField('gender', e.target.value)}
                            className={inputClass(errors.gender)}
                          >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                            Date of Birth <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="date"
                            value={formData.dob}
                            onChange={(e) => updateField('dob', e.target.value)}
                            className={inputClass(errors.dob)}
                          />
                          {errors.dob && <p className="text-[11px] text-rose-500 mt-1">{errors.dob}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">B-Form No.</label>
                          <input
                            type="text"
                            value={formData.bFormNo}
                            onChange={(e) => updateField('bFormNo', e.target.value)}
                            className={inputClass(false)}
                            placeholder="42101-1234567-1"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                            Religion <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={formData.religion}
                            onChange={(e) => updateField('religion', e.target.value)}
                            className={inputClass(errors.religion)}
                          >
                            <option value="Islam">Islam</option>
                            <option value="Christianity">Christianity</option>
                            <option value="Hinduism">Hinduism</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Nationality</label>
                          <select
                            value={formData.nationality}
                            onChange={(e) => updateField('nationality', e.target.value)}
                            className={inputClass(false)}
                          >
                            <option value="Pakistani">Pakistani</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Place of Birth</label>
                          <input
                            type="text"
                            value={formData.placeOfBirth}
                            onChange={(e) => updateField('placeOfBirth', e.target.value)}
                            className={inputClass(false)}
                            placeholder="e.g. Karachi"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Blood Group</label>
                          <select
                            value={formData.bloodGroup}
                            onChange={(e) => updateField('bloodGroup', e.target.value)}
                            className={inputClass(false)}
                          >
                            {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                              <option key={bg} value={bg}>{bg}</option>
                            ))}
                          </select>
                        </div>

                        {/* Student Photo Upload */}
                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Student Photo</label>
                          <div className="flex items-center gap-3">
                            <div className="w-16 h-16 rounded-lg bg-slate-100 border border-[#E2E8F0] overflow-hidden flex items-center justify-center shrink-0">
                              {formData.photoUrl ? (
                                <img src={formData.photoUrl} alt="Student" className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full bg-teal-50 text-[#0D9488] flex items-center justify-center text-base font-bold">
                                  {formData.fullName
                                    .split(' ')
                                    .filter(Boolean)
                                    .slice(0, 2)
                                    .map((n) => n[0].toUpperCase())
                                    .join('') || 'AH'}
                                </div>
                              )}
                            </div>
                            <div className="flex flex-col gap-1.5 flex-1">
                              <input
                                ref={photoInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handlePhotoUpload}
                                className="hidden"
                              />
                              <button
                                type="button"
                                onClick={() => photoInputRef.current?.click()}
                                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                              >
                                <Upload className="w-3.5 h-3.5 text-slate-500" />
                                Upload Photo
                              </button>
                              <button
                                type="button"
                                onClick={handlePhotoRemove}
                                className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Card: Admission Information */}
                    <div className="xl:col-span-4 bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
                      <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                          <UserPlus className="w-5 h-5" />
                        </div>
                        <div>
                          <h2 className="text-sm font-bold text-[#0F172A]">Admission Information</h2>
                          <p className="text-xs text-slate-500">Enter admission and class details.</p>
                        </div>
                      </div>

                      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                            Admission No. <span className="text-rose-500">*</span>
                          </label>
                          <div className="relative flex items-center">
                            <input
                              type="text"
                              value={formData.admissionNo}
                              onChange={(e) => updateField('admissionNo', e.target.value)}
                              className={`${inputClass(errors.admissionNo)} pr-9 font-semibold`}
                            />
                            <button
                              type="button"
                              onClick={handleAutoGenerateId}
                              title="Auto-generate Admission No."
                              className="absolute right-2 p-1 rounded-md text-slate-500 hover:text-[#0D9488] hover:bg-teal-50 transition-colors cursor-pointer"
                            >
                              <RefreshCw className="w-4 h-4" />
                            </button>
                          </div>
                          {errors.admissionNo && <p className="text-[11px] text-rose-500 mt-1">{errors.admissionNo}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                            Admission Date <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="date"
                            value={formData.admissionDate}
                            onChange={(e) => updateField('admissionDate', e.target.value)}
                            className={inputClass(errors.admissionDate)}
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                            Academic Session <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={formData.session}
                            onChange={(e) => updateField('session', e.target.value)}
                            className={inputClass(errors.session)}
                          >
                            {SESSIONS.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                            Class <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={formData.className}
                            onChange={(e) => updateField('className', e.target.value)}
                            className={inputClass(errors.className)}
                          >
                            {GRADES.map((g) => (
                              <option key={g} value={g}>{g}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                            Section <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={formData.section}
                            onChange={(e) => updateField('section', e.target.value)}
                            className={inputClass(errors.section)}
                          >
                            <option value="A">A</option>
                            <option value="B">B</option>
                            <option value="C">C</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Full-width Address Information Card */}
                  <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-sm font-bold text-[#0F172A]">Address Information</h2>
                        <p className="text-xs text-slate-500">Student's current residential address.</p>
                      </div>
                    </div>

                    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                          Address <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.address}
                          onChange={(e) => updateField('address', e.target.value)}
                          className={inputClass(errors.address)}
                          placeholder="House, Street, Block"
                        />
                        {errors.address && <p className="text-[11px] text-rose-500 mt-1">{errors.address}</p>}
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                          City <span className="text-rose-500">*</span>
                        </label>
                        <select
                          value={formData.city}
                          onChange={(e) => updateField('city', e.target.value)}
                          className={inputClass(errors.city)}
                        >
                          {CITIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Area / Town</label>
                        <input
                          type="text"
                          value={formData.area}
                          onChange={(e) => updateField('area', e.target.value)}
                          className={inputClass(false)}
                          placeholder="e.g. Gulshan-e-Iqbal"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Postal Code</label>
                        <input
                          type="text"
                          value={formData.postalCode}
                          onChange={(e) => updateField('postalCode', e.target.value)}
                          className={inputClass(false)}
                          placeholder="75300"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Parent / Guardian */}
              {currentStep === 2 && (
                <div className="space-y-5">
                  <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
                    {/* Main Card Header */}
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <h2 className="text-sm font-bold text-[#0F172A]">Parent / Guardian Information</h2>
                        <p className="text-xs text-slate-500">Enter the parent or legal guardian's details.</p>
                      </div>
                    </div>

                    {/* Two-Column Responsive Grid */}
                    <div className="p-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
                      {/* Left Panel: Father / Guardian Information */}
                      <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden">
                        <div className="px-4 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 bg-slate-50/40">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                              <User className="w-4 h-4" />
                            </div>
                            <h3 className="text-sm font-bold text-[#0F172A]">Father / Guardian Information</h3>
                          </div>
                          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer select-none">
                            <input
                              type="checkbox"
                              checked={formData.sameAsGuardian}
                              onChange={(e) => {
                                const checked = e.target.checked;
                                updateField('sameAsGuardian', checked);
                                if (checked) updateField('hasOtherGuardian', false);
                              }}
                              className="w-4 h-4 rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488]"
                            />
                            <span>Same as Guardian</span>
                          </label>
                        </div>

                        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                              Full Name <span className="text-rose-500">*</span>
                            </label>
                            <input
                              type="text"
                              value={formData.fatherName}
                              onChange={(e) => updateField('fatherName', e.target.value)}
                              className={inputClass(errors.fatherName)}
                              placeholder="Enter full name"
                            />
                            {errors.fatherName && <p className="text-[11px] text-rose-500 mt-1">{errors.fatherName}</p>}
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                              Relation <span className="text-rose-500">*</span>
                            </label>
                            <select
                              value={formData.fatherRelation}
                              onChange={(e) => updateField('fatherRelation', e.target.value)}
                              className={inputClass(errors.fatherRelation)}
                            >
                              <option value="Father">Father</option>
                              <option value="Stepfather">Stepfather</option>
                              <option value="Legal Guardian">Legal Guardian</option>
                              <option value="Uncle">Uncle</option>
                            </select>
                            {errors.fatherRelation && <p className="text-[11px] text-rose-500 mt-1">{errors.fatherRelation}</p>}
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                              CNIC No. <span className="text-rose-500">*</span>
                            </label>
                            <input
                              type="text"
                              value={formData.fatherCnic}
                              onChange={(e) => updateField('fatherCnic', e.target.value)}
                              className={inputClass(errors.fatherCnic)}
                              placeholder="42101-1234567-1"
                            />
                            {errors.fatherCnic && <p className="text-[11px] text-rose-500 mt-1">{errors.fatherCnic}</p>}
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                              Mobile No. <span className="text-rose-500">*</span>
                            </label>
                            <input
                              type="text"
                              value={formData.fatherPhone}
                              onChange={(e) => updateField('fatherPhone', e.target.value)}
                              className={inputClass(errors.fatherPhone)}
                              placeholder="0300-1234567"
                            />
                            {errors.fatherPhone && <p className="text-[11px] text-rose-500 mt-1">{errors.fatherPhone}</p>}
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Email</label>
                            <input
                              type="email"
                              value={formData.fatherEmail}
                              onChange={(e) => updateField('fatherEmail', e.target.value)}
                              className={inputClass(false)}
                              placeholder="example@email.com"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Occupation</label>
                            <select
                              value={formData.fatherOccupation}
                              onChange={(e) => updateField('fatherOccupation', e.target.value)}
                              className={inputClass(false)}
                            >
                              <option value="Businessman">Businessman</option>
                              <option value="Salaried Employee">Salaried Employee</option>
                              <option value="Government Servant">Government Servant</option>
                              <option value="Doctor">Doctor</option>
                              <option value="Engineer">Engineer</option>
                              <option value="Teacher">Teacher</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Organization</label>
                            <input
                              type="text"
                              value={formData.fatherOrganization}
                              onChange={(e) => updateField('fatherOrganization', e.target.value)}
                              className={inputClass(false)}
                              placeholder="Enter organization / company name"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Right Panel: Mother Information */}
                      <div className="rounded-xl border border-[#E2E8F0] bg-white overflow-hidden">
                        <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-2.5 bg-slate-50/40">
                          <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-500 flex items-center justify-center shrink-0">
                            <User className="w-4 h-4" />
                          </div>
                          <h3 className="text-sm font-bold text-[#0F172A]">Mother Information</h3>
                        </div>

                        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                              Full Name <span className="text-rose-500">*</span>
                            </label>
                            <input
                              type="text"
                              value={formData.motherName}
                              onChange={(e) => updateField('motherName', e.target.value)}
                              className={inputClass(errors.motherName)}
                              placeholder="Enter full name"
                            />
                            {errors.motherName && <p className="text-[11px] text-rose-500 mt-1">{errors.motherName}</p>}
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                              Relation <span className="text-rose-500">*</span>
                            </label>
                            <select
                              value={formData.motherRelation}
                              onChange={(e) => updateField('motherRelation', e.target.value)}
                              className={inputClass(errors.motherRelation)}
                            >
                              <option value="Mother">Mother</option>
                              <option value="Stepmother">Stepmother</option>
                              <option value="Legal Guardian">Legal Guardian</option>
                            </select>
                            {errors.motherRelation && <p className="text-[11px] text-rose-500 mt-1">{errors.motherRelation}</p>}
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">CNIC No.</label>
                            <input
                              type="text"
                              value={formData.motherCnic}
                              onChange={(e) => updateField('motherCnic', e.target.value)}
                              className={inputClass(false)}
                              placeholder="42101-7654321-2"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Mobile No.</label>
                            <input
                              type="text"
                              value={formData.motherPhone}
                              onChange={(e) => updateField('motherPhone', e.target.value)}
                              className={inputClass(false)}
                              placeholder="0301-9876543"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Email</label>
                            <input
                              type="email"
                              value={formData.motherEmail}
                              onChange={(e) => updateField('motherEmail', e.target.value)}
                              className={inputClass(false)}
                              placeholder="example@email.com"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Occupation</label>
                            <input
                              type="text"
                              value={formData.motherOccupation}
                              onChange={(e) => updateField('motherOccupation', e.target.value)}
                              className={inputClass(false)}
                              placeholder="e.g. Housewife"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Guardian Toggle Card */}
                    <div className="px-5 pb-5">
                      <div className="rounded-xl border border-[#E2E8F0] bg-slate-50/50 overflow-hidden transition-all">
                        <div className="p-4 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0">
                              <Users className="w-5 h-5" />
                            </div>
                            <div>
                              <h3 className="text-sm font-bold text-[#0F172A]">
                                Guardian <span className="font-normal text-slate-500">(If different from parents)</span>
                              </h3>
                              <p className="text-xs text-slate-500">
                                Provide guardian details if the student is under someone else's care.
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            role="switch"
                            aria-checked={formData.hasOtherGuardian}
                            onClick={() => {
                              const nextVal = !formData.hasOtherGuardian;
                              updateField('hasOtherGuardian', nextVal);
                              if (nextVal) updateField('sameAsGuardian', false);
                            }}
                            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#0D9488]/30 ${
                              formData.hasOtherGuardian ? 'bg-[#0D9488]' : 'bg-slate-300'
                            }`}
                          >
                            <span
                              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                                formData.hasOtherGuardian ? 'translate-x-5' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>

                        {formData.hasOtherGuardian && (
                          <div className="px-4 pb-4 pt-3 border-t border-[#E2E8F0] bg-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <div>
                              <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">
                                Full Name <span className="text-rose-500">*</span>
                              </label>
                              <input
                                type="text"
                                value={formData.guardianName}
                                onChange={(e) => updateField('guardianName', e.target.value)}
                                className={inputClass(errors.guardianName)}
                                placeholder="Enter guardian full name"
                              />
                              {errors.guardianName && <p className="text-[11px] text-rose-500 mt-1">{errors.guardianName}</p>}
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Relation</label>
                              <select
                                value={formData.guardianRelation}
                                onChange={(e) => updateField('guardianRelation', e.target.value)}
                                className={inputClass(false)}
                              >
                                <option value="Uncle">Uncle</option>
                                <option value="Aunt">Aunt</option>
                                <option value="Grandparent">Grandparent</option>
                                <option value="Sibling">Sibling</option>
                                <option value="Other">Other</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">CNIC No.</label>
                              <input
                                type="text"
                                value={formData.guardianCnic}
                                onChange={(e) => updateField('guardianCnic', e.target.value)}
                                className={inputClass(false)}
                                placeholder="42101-XXXXXXX-X"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Mobile No.</label>
                              <input
                                type="text"
                                value={formData.guardianPhone}
                                onChange={(e) => updateField('guardianPhone', e.target.value)}
                                className={inputClass(false)}
                                placeholder="03XX-XXXXXXX"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Email</label>
                              <input
                                type="email"
                                value={formData.guardianEmail}
                                onChange={(e) => updateField('guardianEmail', e.target.value)}
                                className={inputClass(false)}
                                placeholder="guardian@email.com"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Occupation</label>
                              <input
                                type="text"
                                value={formData.guardianOccupation}
                                onChange={(e) => updateField('guardianOccupation', e.target.value)}
                                className={inputClass(false)}
                                placeholder="Enter occupation"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Academic Info */}
              {currentStep === 3 && (
                <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-[#0F172A]">Previous Academic & Facility Details</h2>
                      <p className="text-xs text-slate-500">Transfer history, discounts, transport, and hostel preferences.</p>
                    </div>
                  </div>
                  <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Previous School</label>
                      <input
                        type="text"
                        value={formData.previousSchool}
                        onChange={(e) => updateField('previousSchool', e.target.value)}
                        className={inputClass(false)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Previous Class</label>
                      <input
                        type="text"
                        value={formData.previousClass}
                        onChange={(e) => updateField('previousClass', e.target.value)}
                        className={inputClass(false)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Transfer Certificate No.</label>
                      <input
                        type="text"
                        value={formData.tcNumber}
                        onChange={(e) => updateField('tcNumber', e.target.value)}
                        className={inputClass(false)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Assigned Roll No.</label>
                      <input
                        type="text"
                        value={formData.rollNo}
                        onChange={(e) => updateField('rollNo', e.target.value)}
                        className={inputClass(false)}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Admission Type</label>
                      <select
                        value={formData.admissionType}
                        onChange={(e) => updateField('admissionType', e.target.value)}
                        className={inputClass(false)}
                      >
                        <option value="New Admission">New Admission</option>
                        <option value="Transfer">Transfer</option>
                        <option value="Re-Admission">Re-Admission</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F172A] mb-1.5">Fee Discount Category</label>
                      <select
                        value={formData.feeDiscount}
                        onChange={(e) => updateField('feeDiscount', e.target.value)}
                        className={inputClass(false)}
                      >
                        <option value="None">None</option>
                        <option value="Sibling Discount (10%)">Sibling Discount (10%)</option>
                        <option value="Merit Scholarship (25%)">Merit Scholarship (25%)</option>
                        <option value="Staff Child (50%)">Staff Child (50%)</option>
                      </select>
                    </div>
                  </div>
                  <div className="px-5 pb-5 flex flex-wrap gap-4">
                    <label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[#E2E8F0] bg-slate-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.transportRequired}
                        onChange={(e) => updateField('transportRequired', e.target.checked)}
                        className="w-4 h-4 rounded text-[#0D9488] focus:ring-[#0D9488]"
                      />
                      <div>
                        <div className="text-xs font-semibold text-[#0F172A]">Transport Required</div>
                        <div className="text-[11px] text-slate-500">Assign school bus route later</div>
                      </div>
                    </label>
                    <label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[#E2E8F0] bg-slate-50 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.hostelRequired}
                        onChange={(e) => updateField('hostelRequired', e.target.checked)}
                        className="w-4 h-4 rounded text-[#0D9488] focus:ring-[#0D9488]"
                      />
                      <div>
                        <div className="text-xs font-semibold text-[#0F172A]">Hostel Required</div>
                        <div className="text-[11px] text-slate-500">Boarding facility accommodation</div>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {/* STEP 4: Documents */}
              {currentStep === 4 && (
                <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-2xs overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-teal-50 text-[#0D9488] flex items-center justify-center">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-bold text-[#0F172A]">Required Admission Documents</h2>
                      <p className="text-xs text-slate-500">Upload scanned PDF, JPG, or PNG copies (mock uploader).</p>
                    </div>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {formData.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:bg-slate-50/70 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                              doc.uploaded ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
                            }`}
                          >
                            {doc.uploaded ? <CheckCircle2 className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#0F172A] flex items-center gap-2">
                              <span className="truncate">{doc.label}</span>
                              {doc.required && (
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-50 text-rose-600">
                                  Required
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {doc.uploaded ? `${doc.fileName} • ${doc.size}` : 'Not uploaded yet'}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {doc.uploaded ? (
                            <button
                              type="button"
                              onClick={() => handleDocumentRemove(doc.id)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Remove
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleDocumentUpload(doc.id)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg transition-colors cursor-pointer"
                            >
                              <Upload className="w-3.5 h-3.5" /> Upload File
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 5: Review & Submit */}
              {currentStep === 5 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-2xs">
                      <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-100">
                        <h3 className="text-sm font-bold text-[#0F172A]">Student & Admission Summary</h3>
                        <button
                          onClick={() => setCurrentStep(1)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                      </div>
                      <dl className="space-y-2 text-xs">
                        <div className="flex justify-between"><dt className="text-slate-500">Full Name</dt><dd className="font-semibold text-[#0F172A]">{formData.fullName}</dd></div>
                        <div className="flex justify-between"><dt className="text-slate-500">Admission No.</dt><dd className="font-semibold text-[#0D9488]">{formData.admissionNo}</dd></div>
                        <div className="flex justify-between"><dt className="text-slate-500">Class / Section</dt><dd className="font-semibold text-[#0F172A]">{formData.className} — {formData.section}</dd></div>
                        <div className="flex justify-between"><dt className="text-slate-500">Session</dt><dd className="font-semibold text-[#0F172A]">{formData.session}</dd></div>
                        <div className="flex justify-between"><dt className="text-slate-500">Gender / DOB</dt><dd className="font-semibold text-[#0F172A]">{formData.gender} • {formData.dob}</dd></div>
                        <div className="flex justify-between"><dt className="text-slate-500">Address</dt><dd className="font-semibold text-[#0F172A] text-right max-w-[220px] truncate">{formData.address}, {formData.city}</dd></div>
                      </dl>
                    </div>

                    <div className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-2xs">
                      <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-slate-100">
                        <h3 className="text-sm font-bold text-[#0F172A]">Guardian & Academic Summary</h3>
                        <button
                          onClick={() => setCurrentStep(2)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                      </div>
                      <dl className="space-y-2 text-xs">
                        <div className="flex justify-between"><dt className="text-slate-500">Father's Name</dt><dd className="font-semibold text-[#0F172A]">{formData.fatherName}</dd></div>
                        <div className="flex justify-between"><dt className="text-slate-500">Father's Phone</dt><dd className="font-semibold text-[#0F172A]">{formData.fatherPhone}</dd></div>
                        <div className="flex justify-between"><dt className="text-slate-500">Previous School</dt><dd className="font-semibold text-[#0F172A]">{formData.previousSchool || 'N/A'}</dd></div>
                        <div className="flex justify-between"><dt className="text-slate-500">Admission Type</dt><dd className="font-semibold text-[#0F172A]">{formData.admissionType}</dd></div>
                        <div className="flex justify-between"><dt className="text-slate-500">Facilities</dt><dd className="font-semibold text-[#0F172A]">{[formData.transportRequired && 'Transport', formData.hostelRequired && 'Hostel'].filter(Boolean).join(', ') || 'None'}</dd></div>
                        <div className="flex justify-between"><dt className="text-slate-500">Documents Uploaded</dt><dd className="font-semibold text-emerald-600">{formData.documents.filter((d) => d.uploaded).length} / {formData.documents.length}</dd></div>
                      </dl>
                    </div>
                  </div>

                  {/* Declaration Checkbox */}
                  <div className={`bg-white rounded-xl border p-5 shadow-2xs ${errors.declarationAccepted ? 'border-rose-400' : 'border-[#E2E8F0]'}`}>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.declarationAccepted}
                        onChange={(e) => updateField('declarationAccepted', e.target.checked)}
                        className="mt-0.5 w-4 h-4 rounded text-[#0D9488] focus:ring-[#0D9488]"
                      />
                      <div className="text-xs leading-relaxed text-slate-600">
                        <span className="font-bold text-[#0F172A] flex items-center gap-1.5 mb-0.5">
                          <ShieldCheck className="w-4 h-4 text-[#0D9488]" /> Admission Declaration
                        </span>
                        I confirm that all information provided above is accurate and verified against original documents submitted to <span className="font-semibold text-[#0F172A]">{selectedCampus}</span>.
                      </div>
                    </label>
                    {errors.declarationAccepted && (
                      <p className="text-[11px] text-rose-500 mt-2 ml-7">{errors.declarationAccepted}</p>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </main>

        {/* Sticky Bottom Action Bar */}
        {!isSubmitted && (
          <div className="sticky bottom-0 z-20 bg-white border-t border-[#E2E8F0] px-4 sm:px-6 py-3.5 shadow-[0_-4px_12px_rgba(15,23,42,0.04)]">
            <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleSaveDraft}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4 text-slate-500" />
                <span>Save as Draft</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setCancelDialogOpen(true)}
                  className="px-4 py-2 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-[#E2E8F0] rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={handlePrevious}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#0F172A] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-[#0D9488] hover:bg-[#0F766E] rounded-lg shadow-sm transition-colors cursor-pointer"
                >
                  <span>{getNextButtonLabel()}</span>
                  {currentStep < 5 ? <ArrowRight className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Cancel Confirmation Dialog */}
      {cancelDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl w-full max-w-sm p-6">
            <div className="w-11 h-11 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0F172A]">Discard New Admission?</h3>
            <p className="text-sm text-slate-500 mt-1.5">
              You have unsaved changes in this wizard. Are you sure you want to reset the form?
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                onClick={() => setCancelDialogOpen(false)}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-[#E2E8F0] text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Keep Editing
              </button>
              <button
                onClick={handleResetWizard}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
              >
                Reset Form
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#0F172A] text-white text-sm font-medium shadow-xl border border-slate-700">
          <CheckCircle2 className={`w-4 h-4 shrink-0 ${toast.type === 'error' ? 'text-rose-400' : 'text-teal-400'}`} />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}