export const CONTACT_PHONE = '7988628102';
export const WHATSAPP_NUMBER = '917988628102';
export const BRAND_NAME = 'CLASSYARI';
export const BRAND_TAGLINE = 'Complete Education & Classroom Technology Solutions.';
export const DEVELOPED_BY = 'Chingari Creation';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const IMAGES = {
  heroClassroom: '/src/assets/images/hero_smart_classroom_1796015662861.jpg',
  smartBoardPanel: '/src/assets/images/smart_classroom_panel_1796015663596.jpg',
  teachingStudio: '/src/assets/images/teaching_studio_setup_1796015664410.jpg',
  aboutCampus: '/src/assets/images/about_edtech_campus_1796015664605.jpg',
  auditoriumDisplay: '/src/assets/images/portfolio_auditorium_display_1796015664640.jpg',
  educatorStudio: '/src/assets/images/portfolio_educator_studio_1796015664965.jpg',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Hardware Solutions', href: '#hardware' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact Us', href: '#contact' },
];

export const SCHOOL_SOFTWARE_FEATURES: string[] = [
  'Online Admission Management',
  'Automatic Admission Number Generation',
  'Student Information Management',
  'Teacher Management',
  'Staff Management',
  'Attendance Management',
  'Fee Collection Management',
  'Online Fee Records',
  'Examination Management',
  'Result Generation',
  'Class & Section Management',
  'Timetable Management',
  'Homework Management',
  'Parent Portal',
  'Student Portal',
  'Teacher Portal',
  'Accountant Panel',
  'Admin Dashboard',
  'Reports & Analytics',
  'SMS & Notification Integration',
  'Mobile Responsive Dashboard',
];

export type LoginPanelRole = 'Admin' | 'Teacher' | 'Accountant' | 'Parent' | 'Student';

export interface DemoMetric {
  label: string;
  value: string;
  note: string;
}

export interface DemoRow {
  col1: string;
  col2: string;
  col3: string;
  status: string;
}

export interface LoginPanelDemo {
  role: LoginPanelRole;
  portalTitle: string;
  summary: string;
  metrics: DemoMetric[];
  tableHeaders: [string, string, string, string];
  rows: DemoRow[];
}

export const LOGIN_PANEL_DEMOS: LoginPanelDemo[] = [
  {
    role: 'Admin',
    portalTitle: 'Principal & Institution Admin Portal',
    summary: 'Centralized oversight of admissions, daily attendance, staff scheduling, fees, and examination cycles.',
    metrics: [
      { label: 'Sample Enrollment', value: '642', note: 'Active Academic Year' },
      { label: 'Daily Attendance', value: '94.2%', note: 'Classes I to XII' },
      { label: 'Staff Present', value: '38 / 40', note: 'Teaching & Admin' },
      { label: 'Pending Admissions', value: '14', note: 'Auto ID Ready' },
    ],
    tableHeaders: ['Adm. No.', 'Student Name', 'Class & Section', 'Record Status'],
    rows: [
      { col1: 'CLY-2026-0142', col2: 'Aarav Sharma', col3: 'Class IX - A', status: 'Verified' },
      { col1: 'CLY-2026-0143', col2: 'Ananya Verma', col3: 'Class VII - B', status: 'Verified' },
      { col1: 'CLY-2026-0144', col2: 'Rohan Deshmukh', col3: 'Class XI - Science', status: 'Pending Fee' },
      { col1: 'CLY-2026-0145', col2: 'Meera Nair', col3: 'Class V - A', status: 'Verified' },
    ],
  },
  {
    role: 'Teacher',
    portalTitle: 'Faculty & Class Teacher Portal',
    summary: 'Mark class attendance in seconds, upload daily homework, enter exam marks, and review timetable slots.',
    metrics: [
      { label: 'Assigned Classes', value: '5', note: 'Mathematics & Science' },
      { label: 'Attendance Marked', value: '100%', note: 'Updated Today' },
      { label: 'Homework Active', value: '3', note: 'Due This Week' },
      { label: 'Marks Entry', value: 'Term II', note: 'Unit Test Open' },
    ],
    tableHeaders: ['Period', 'Class & Section', 'Subject Module', 'Session Status'],
    rows: [
      { col1: '09:00 AM', col2: 'Class X - A', col3: 'Quadratic Equations', status: 'Completed' },
      { col1: '10:15 AM', col2: 'Class IX - B', col3: 'Laws of Motion', status: 'In Progress' },
      { col1: '11:30 AM', col2: 'Class VIII - A', col3: 'Linear Graphs', status: 'Scheduled' },
      { col1: '01:30 PM', col2: 'Class X - B', col3: 'Lab Assessment', status: 'Scheduled' },
    ],
  },
  {
    role: 'Accountant',
    portalTitle: 'Fee Collection & Accounts Panel',
    summary: 'Track tuition receipts, quarterly fee dues, online fee records, and automated payment reminders.',
    metrics: [
      { label: 'Sample Monthly Collection', value: '₹4,82,500', note: 'Receipts Generated' },
      { label: 'Cleared Accounts', value: '518', note: 'Term Quarter II' },
      { label: 'Pending Dues', value: '124', note: 'SMS Reminder Ready' },
      { label: 'Digital Receipts', value: '100%', note: 'Instant PDF Slip' },
    ],
    tableHeaders: ['Receipt ID', 'Student Name', 'Fee Head', 'Payment Status'],
    rows: [
      { col1: 'RCP-4091', col2: 'Kabir Malhotra', col3: 'Q2 Tuition & Lab', status: 'Paid' },
      { col1: 'RCP-4092', col2: 'Ishita Joshi', col3: 'Q2 Tuition Fee', status: 'Paid' },
      { col1: 'RCP-4093', col2: 'Devansh Patel', col3: 'Transport & Tuition', status: 'Due' },
      { col1: 'RCP-4094', col2: 'Sanya Kapoor', col3: 'Annual Exam Fee', status: 'Paid' },
    ],
  },
  {
    role: 'Parent',
    portalTitle: 'Parent Communication & Tracking Portal',
    summary: 'Real-time visibility into child attendance, homework alerts, fee receipts, notices, and report cards.',
    metrics: [
      { label: 'Attendance Term', value: '96.5%', note: '2 Days Absent' },
      { label: 'Homework Tasks', value: '2 Due', note: 'Science & English' },
      { label: 'Fee Status', value: 'Cleared', note: 'Q2 Receipt Saved' },
      { label: 'Upcoming Exam', value: '12 Dec', note: 'Half-Yearly Schedule' },
    ],
    tableHeaders: ['Date', 'Update Category', 'Details', 'Notice State'],
    rows: [
      { col1: 'Today', col2: 'Attendance', col3: 'Marked Present at 08:25 AM', status: 'Confirmed' },
      { col1: 'Today', col2: 'Homework', col3: 'Chapter 6 Exercise Uploaded', status: 'New' },
      { col1: 'Yesterday', col2: 'Fee Record', col3: 'Receipt RCP-4091 Issued', status: 'Archived' },
      { col1: '26 Nov', col2: 'Circular', col3: 'PTM Scheduled for Saturday', status: 'Read' },
    ],
  },
  {
    role: 'Student',
    portalTitle: 'Student Academic & Timetable Portal',
    summary: 'Access daily class timetable, homework submissions, examination schedules, and digital marksheets.',
    metrics: [
      { label: 'Attendance Rate', value: '96.5%', note: 'Current Session' },
      { label: 'Assignments', value: '4 / 5', note: 'Submitted on Time' },
      { label: 'Class Section', value: 'IX - A', note: 'Roll No. 18' },
      { label: 'Last Assessment', value: '88.4%', note: 'Unit Test I' },
    ],
    tableHeaders: ['Subject', 'Assigned Work', 'Submission Date', 'Work Status'],
    rows: [
      { col1: 'Mathematics', col2: 'Coordinate Geometry Set 3', col3: '02 Dec', status: 'Pending' },
      { col1: 'Physics', col2: 'Velocity-Time Graph Lab', col3: '30 Nov', status: 'Submitted' },
      { col1: 'English', col2: 'Formal Letter Draft', col3: '04 Dec', status: 'Pending' },
      { col1: 'Computer Sci.', col2: 'Algorithm Flowchart', col3: '28 Nov', status: 'Evaluated' },
    ],
  },
];

export const TEACHING_APP_FEATURES: string[] = [
  'Online Live Classes',
  'Recorded Video Lectures',
  'Course Management',
  'Student Management',
  'Online Examinations',
  'Digital Study Materials',
  'PDF Notes',
  'Homework & Assignments',
  'Teacher Dashboard',
  'Student Dashboard',
  'Progress Tracking',
  'Online Learning Platform',
];

export const SMART_CLASSROOM_PRODUCTS: string[] = [
  'MAXHUB Interactive Flat Panel',
  'BenQ Interactive Smart Board',
  'Samsung Interactive Display',
  'Interactive Digital Board',
  'Smart Touch Display',
  '4K Interactive Panel',
  'Digital Podium',
  'Projector & Projection Screen',
];

export const SMART_CLASSROOM_SERVICES: string[] = [
  'Smart Board Supply',
  'Professional Installation',
  'Wall Mounting & Floor Stand',
  'Interactive Panel Configuration',
  'Classroom Integration',
  'Teacher Training',
  'Software Configuration',
  'After-Sales Technical Support',
];

export const SMART_CLASSROOM_CUSTOMERS: string[] = [
  'Schools',
  'Colleges',
  'Universities',
  'Coaching Institutes',
];

export const STUDIO_CATEGORIES: string[] = [
  'Basic Teaching Studio',
  'Professional Teaching Studio',
  'Advanced Recording Studio',
  'Educational Video Recording Setup',
  'Live Streaming Studio',
];

export const STUDIO_EQUIPMENT: string[] = [
  'Professional Cameras',
  'Microphones',
  'Audio Systems',
  'Studio Lighting',
  'Green Screen',
  'Background Setup',
  'Video Recording Setup',
  'Live Streaming Equipment',
  'Complete Studio Installation',
];

export interface PricingPlan {
  id: string;
  name: string;
  categoryLabel: string;
  price: string;
  period: string;
  setupNote: string;
  suitability: string;
  featured?: boolean;
  perStudentRate?: number;
  setupFeeAmount?: number;
  highlights: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'erp-basic',
    name: 'School Management Software',
    categoryLabel: 'Basic Plan',
    price: '₹8',
    period: 'per student / month',
    setupNote: 'One-Time Setup Fee: ₹5,000',
    suitability: 'Core school ERP for daily admissions, attendance, fees, and examinations.',
    perStudentRate: 8,
    setupFeeAmount: 5000,
    highlights: [
      'Online Admission & Auto Admission No.',
      'Student, Teacher & Staff Management',
      'Attendance & Fee Collection Records',
      'Exam, Result & Timetable Management',
      'Admin, Teacher & Accountant Panels',
    ],
  },
  {
    id: 'erp-complete',
    name: 'Software + LMS Complete',
    categoryLabel: 'All-in-One Plan',
    price: '₹10',
    period: 'per student / month',
    setupNote: 'One-Time Setup Fee: ₹5,000',
    suitability: 'Complete digital campus: School ERP + LMS Online Classes + Parent & Student Login.',
    featured: true,
    perStudentRate: 10,
    setupFeeAmount: 5000,
    highlights: [
      'Everything in Basic School ERP',
      'LMS Online Live Classes & Recordings',
      'Dedicated Parent Login & Student Portal',
      'Homework, PDF Notes & Online Exams',
      'All 5 Login Panels + Mobile Dashboard',
    ],
  },
  {
    id: 'school-app',
    name: 'School Application',
    categoryLabel: 'Mobile & Teaching App',
    price: '₹2,000',
    period: 'per month',
    setupNote: 'Dedicated Institution Learning App',
    suitability: 'Ideal for schools and coaching institutes running digital learning & classes.',
    highlights: [
      'Online Live Classes & Recorded Lectures',
      'Course & Batch Student Management',
      'Digital Study Materials & PDF Notes',
      'Homework, Assignments & Online Tests',
      'Dedicated Teacher & Student Dashboards',
    ],
  },
  {
    id: 'school-website',
    name: 'School Website',
    categoryLabel: 'One-Time Package',
    price: '₹7,000',
    period: 'one-time',
    setupNote: 'Complete Responsive Website Setup',
    suitability: 'Professional institutional web presence built for admissions and parent trust.',
    highlights: [
      'Mobile-First Modern School Design',
      'Online Admission Enquiry Integration',
      'Notices, Circulars & Academic Pages',
      'Gallery, Faculty & Campus Showcase',
      'Direct Portal Login & WhatsApp Links',
    ],
  },
];

export type PortfolioCategory =
  | 'All'
  | 'School Management Software'
  | 'Educational Mobile Applications'
  | 'Smart Classroom Installation'
  | 'Interactive Digital Board Projects'
  | 'Teaching Studio Setup'
  | 'Educational Website Development';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  label: 'Concept Project' | 'Sample Design';
  institutionType: string;
  summary: string;
  deliverables: string[];
  image?: string;
  visualType: 'photo' | 'erp-ui' | 'mobile-ui' | 'web-ui';
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'School Management Software',
  'Educational Mobile Applications',
  'Smart Classroom Installation',
  'Interactive Digital Board Projects',
  'Teaching Studio Setup',
  'Educational Website Development',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'erp-campus-suite',
    title: 'Unified K-12 Campus Administration Suite',
    category: 'School Management Software',
    label: 'Sample Design',
    institutionType: 'K-12 Schools & Academies',
    summary:
      'Multi-role web portal uniting online admission workflows, automatic admission numbering, fee ledger tracking, and automated report card generation.',
    deliverables: ['5 Role-Based Portals', 'Fee & Receipt Engine', 'Exam Result Module'],
    visualType: 'erp-ui',
  },
  {
    id: 'smart-hall-installation',
    title: 'University & Coaching Lecture Hall Modernization',
    category: 'Smart Classroom Installation',
    label: 'Concept Project',
    institutionType: 'Colleges & Coaching Institutes',
    summary:
      'End-to-end classroom AV integration pairing ceiling-mounted projectors, motorized screens, digital podiums, and interactive flat panels.',
    deliverables: ['Wall & Floor Mounting', 'Digital Podium Setup', 'Faculty Training'],
    image: IMAGES.auditoriumDisplay,
    visualType: 'photo',
  },
  {
    id: 'interactive-4k-board',
    title: '75-Inch 4K Interactive Digital Board Deployment',
    category: 'Interactive Digital Board Projects',
    label: 'Concept Project',
    institutionType: 'Senior Secondary Schools',
    summary:
      'High-brightness 4K interactive touch display configured with annotation software, wireless screen sharing, and dual-OS classroom readiness.',
    deliverables: ['MAXHUB / BenQ / Samsung Options', 'Panel Configuration', 'After-Sales Support'],
    image: IMAGES.smartBoardPanel,
    visualType: 'photo',
  },
  {
    id: 'educator-mobile-app',
    title: 'Online Live Class & Student Assessment App',
    category: 'Educational Mobile Applications',
    label: 'Sample Design',
    institutionType: 'Coaching Institutes & Educators',
    summary:
      'Structured mobile learning interface for live classes, recorded video lectures, downloadable PDF notes, and chapter-wise progress tracking.',
    deliverables: ['Live & Recorded Classes', 'Online Exams', 'PDF Study Notes'],
    visualType: 'mobile-ui',
  },
  {
    id: 'studio-broadcast-rig',
    title: 'Acoustic Educator Recording & Live Streaming Studio',
    category: 'Teaching Studio Setup',
    label: 'Concept Project',
    institutionType: 'Educators & Online Academies',
    summary:
      'Turnkey studio environment combining 4K camera rig, dual softbox lighting, acoustic wall treatment, green screen backdrop, and broadcast audio.',
    deliverables: ['Camera & Lighting Setup', 'Green Screen & Audio', 'Streaming Configuration'],
    image: IMAGES.educatorStudio,
    visualType: 'photo',
  },
  {
    id: 'institution-web-portal',
    title: 'Responsive School & College Official Web Presence',
    category: 'Educational Website Development',
    label: 'Sample Design',
    institutionType: 'Schools, Colleges & Universities',
    summary:
      'Clean institutional website layout structured around online admission enquiries, academic circulars, faculty directories, and portal login routing.',
    deliverables: ['Admission Enquiry Flow', 'Notice Board Architecture', 'Mobile-First Design'],
    visualType: 'web-ui',
  },
];

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Complete Education Technology Solutions',
    description:
      'Software platforms, learning apps, smart boards, and teaching studios coordinated under one dedicated technology partner.',
  },
  {
    number: '02',
    title: 'Affordable Software Plans',
    description:
      'Transparent per-student monthly ERP pricing and clear one-time website packages without hidden charges or inflated bundles.',
  },
  {
    number: '03',
    title: 'Modern Digital Infrastructure',
    description:
      'Interactive 4K flat panels, digital podiums, and studio-grade audio-visual setups built for daily classroom reliability.',
  },
  {
    number: '04',
    title: 'Mobile-Friendly Solutions',
    description:
      'Every software dashboard and teaching portal adapts smoothly to smartphones, tablets, and desktop workstations.',
  },
  {
    number: '05',
    title: 'Professional Installation Support',
    description:
      'Structured supply, wall mounting, floor stands, panel calibration, and practical hands-on training for teachers.',
  },
  {
    number: '06',
    title: 'Technology for Every Educational Institution',
    description:
      'Built to serve K-12 schools, degree colleges, universities, coaching centers, and independent subject educators.',
  },
  {
    number: '07',
    title: 'Customised Solutions',
    description:
      'Configurations tailored to your institution size, classroom layout, academic workflow, and budget priorities.',
  },
  {
    number: '08',
    title: 'Dedicated Enquiry Support',
    description:
      'Direct phone and WhatsApp consultation from requirement scoping through deployment and after-sales assistance.',
  },
];

export interface ErpModuleCategory {
  id: string;
  number: string;
  title: string;
  modules: string[];
}

export const ERP_MODULE_CATEGORIES: ErpModuleCategory[] = [
  {
    id: 'academic',
    number: '01',
    title: 'Academic',
    modules: [
      'Student Management',
      'Teacher Management',
      'Parent Management',
      'Admissions',
      'Batch Management',
      'Attendance',
      'Timetable',
      'Homework',
      'Assignments',
      'Study Material',
      'Library',
      'Certificates',
      'Transfer Certificate',
      'ID Cards',
    ],
  },
  {
    id: 'finance',
    number: '02',
    title: 'Finance',
    modules: [
      'Fee Management',
      'Online Payments',
      'Payroll',
      'Accounting',
      'Expense Management',
      'Scholarships',
      'Receipts',
      'Due Reports',
    ],
  },
  {
    id: 'examination',
    number: '03',
    title: 'Examination',
    modules: [
      'Online Exams',
      'Offline Exams',
      'MCQ Tests',
      'Subjective Exams',
      'OMR Support',
      'Question Bank',
      'Results',
      'Report Card',
      'Rank List',
      'Test Series',
    ],
  },
  {
    id: 'communication',
    number: '04',
    title: 'Communication',
    modules: [
      'SMS Notifications',
      'WhatsApp Notifications',
      'Email Notifications',
      'Parent App',
      'Student App',
      'Teacher App',
      'Broadcast',
      'Templates',
    ],
  },
  {
    id: 'administration',
    number: '05',
    title: 'Administration',
    modules: [
      'Dashboard',
      'Reports',
      'Analytics',
      'Role Management',
      'Permissions',
      'Multi Branch',
      'Cloud Backup',
      'Security',
      'Audit Logs',
      'Website Builder',
    ],
  },
];

export const WITHOUT_CLASSYARI: string[] = [
  'Manual attendance on registers',
  'Excel-based fee records',
  'Paper report cards',
  'No automated notifications',
  'Manual admission process',
  'Paper-based examinations',
  'No parent communication app',
  'Multiple disconnected software',
  'No real-time analytics',
  'Risk of data loss',
];

export const WITH_CLASSYARI: string[] = [
  'One-click digital attendance',
  'Online fee collection & receipts',
  'Digital report cards & transcripts',
  'SMS & WhatsApp automation',
  'Online admission portal',
  'Online examination system',
  'Parent & Teacher mobile apps',
  'One integrated platform',
  'Real-time dashboard & analytics',
  'Automatic cloud backup',
];

export const PLATFORM_HIGHLIGHTS = [
  { id: 'cloud', title: 'Cloud Based' },
  { id: 'secure', title: 'Highly Secure' },
  { id: 'fast', title: 'Lightning Fast' },
  { id: 'scalable', title: 'Scalable' },
  { id: 'mobile', title: 'Mobile Apps' },
  { id: 'backup', title: 'Auto Backup' },
  { id: 'branch', title: 'Multi Branch' },
  { id: 'rbac', title: 'Role Based Access' },
  { id: 'whatsapp', title: 'WhatsApp API' },
  { id: 'support', title: 'Expert Support' },
] as const;
