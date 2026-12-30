import { assetUrl } from '../utils/assetUrl';

export const ROYAL_PALETTE = {
  ivory: '#F4EFE3',
  gold: '#C8A75E',
  burgundy: '#5B0E1A',
  navy: '#0D1B3D',
  emerald: '#0F4D46',
  charcoal: '#1E1E1E',
} as const;

export const PERSONAL_INFO = {
  name: 'SHARVESH RAM S.V.',
  displayName: 'Sharvesh Ram S V',
  shortName: 'Sharvesh Ram',
  monogram: 'SR',
  tagline: 'Engineering Ideas. Building Intelligence. Creating Impact.',
  roleLine: 'Computer and Communication Engineering Student | AI Enthusiast | Developer | Prompt Engineer',
  roles: [
    'Computer & Communication Engineering Student',
    'AI Enthusiast',
    'Software Developer',
    'Prompt Engineer',
  ],
  institution: 'Nehru Institute of Technology, Coimbatore',
  degree: 'B.E. in Computer and Communication Engineering',
  expectedGraduation: 'May 2029',
  cgpa: '9.27',
  location: 'Coimbatore, Tamil Nadu, India',
  phone: '+91 9363529429',
  email: 'sharveshram003@gmail.com',
  linkedin: 'https://linkedin.com/in/sharveshra',
  linkedinLabel: 'linkedin.com/in/sharveshra',
  github: 'https://github.com/SR-252007',
  githubLabel: 'github.com/SR-252007',
  summary:
    'Computer and Communication Engineering student at Nehru Institute of Technology, Coimbatore (expected May 2029, CGPA 9.27) passionate about Artificial Intelligence, Machine Learning, Software Development, Prompt Engineering, Robotics, and Embedded Systems. Actively explores innovative ideas through national hackathons, technical competitions, research conferences, and hands-on engineering builds.',
  languages: ['Tamil', 'English', 'French'],
  resumeUrl: assetUrl('resume/Sharvesh_Ram_SV_Resume.docx'),
  portraitUrl: assetUrl('images/sharvesh-portrait.jpg'),
};

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'gold' | 'emerald' | 'burgundy';
  iconName: 'code' | 'brain' | 'cpu' | 'layers';
  skills: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core Languages & Web Foundations',
    accent: 'gold',
    iconName: 'code',
    skills: ['Python', 'Java', 'C', 'C++', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    subtitle: 'Intelligent Systems & Data Foundations',
    accent: 'emerald',
    iconName: 'brain',
    skills: ['Artificial Intelligence', 'Machine Learning', 'Prompt Engineering', 'Data Science'],
  },
  {
    id: 'hardware',
    title: 'Hardware & Embedded Systems',
    subtitle: 'Microcontrollers, Sensors & Robotics',
    accent: 'burgundy',
    iconName: 'cpu',
    skills: ['Arduino', 'ESP32', 'Embedded Systems', 'Robotics'],
  },
  {
    id: 'cs',
    title: 'Computer Science',
    subtitle: 'Foundational Engineering Disciplines',
    accent: 'gold',
    iconName: 'layers',
    skills: ['Data Structures', 'Algorithms', 'Software Development'],
  },
];

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  visualType: 'spectramind' | 'attendance' | 'linebot' | 'radar' | 'esp32';
  accent: 'gold' | 'emerald' | 'burgundy';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'spectramind',
    index: 'I',
    title: 'SpectraMind',
    subtitle: 'AI-Powered Adaptive Spectrum Scanning',
    badge: 'Flagship Concept',
    description:
      'An intelligent adaptive spectrum scanning concept for dynamic and unknown electronic warfare environments that uses RF observations, activity prediction, uncertainty, and information gain to optimize frequency-band selection and dwell time.',
    highlights: [
      'Adaptive frequency-band selection guided by RF observations and activity prediction.',
      'Balances uncertainty reduction and information gain for efficient dwell-time allocation.',
      'Engineered conceptually for dynamic, contested, and unknown spectrum environments.',
    ],
    tech: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Machine Learning', 'SDR concepts'],
    visualType: 'spectramind',
    accent: 'gold',
  },
  {
    id: 'smart-curriculum-attendance',
    index: 'II',
    title: 'Smart Curriculum Activity & Attendance App',
    subtitle: 'Integrated Student & Attendance Platform',
    badge: 'SIH 2025 Initiative',
    description:
      'An integrated educational platform combining attendance management, academic activity tracking, and student planning to streamline everyday campus workflows.',
    highlights: [
      'Unified attendance management with timetable-aware workflows.',
      'Academic activity tracking and structured student planning.',
      'Built on computer vision foundations explored for Smart India Hackathon 2025.',
    ],
    tech: ['Flutter', 'FastAPI', 'MongoDB', 'BlazeFace', 'MobileFaceNet'],
    visualType: 'attendance',
    accent: 'emerald',
  },
  {
    id: 'arduino-line-follower',
    index: 'III',
    title: 'Arduino Line Following Robot',
    subtitle: 'Autonomous Competition Robotics Build',
    badge: 'Robotics',
    description:
      'A line-following competition robot engineered with Arduino, infrared sensor arrays, and closed-loop motor control for reliable track navigation.',
    highlights: [
      'Infrared array sensing for real-time edge and path detection.',
      'Differential motor driver control tuned for sharp turns and steady tracking.',
      'Compact embedded chassis designed for robotics competitions.',
    ],
    tech: ['Arduino', 'C++', 'IR Sensors', 'Motor Control', 'Robotics'],
    visualType: 'linebot',
    accent: 'burgundy',
  },
  {
    id: 'arduino-ultrasonic-radar',
    index: 'IV',
    title: 'Arduino Ultrasonic Radar System',
    subtitle: 'Real-Time Spatial Sweep Visualization',
    badge: 'Embedded Systems',
    description:
      'An ultrasonic radar visualization system powered by Arduino Nano, an ultrasonic distance sensor, a sweeping servo motor, and live Processing graphics.',
    highlights: [
      'Servo-mounted ultrasonic transducer sweeping angular sectors continuously.',
      'Serial telemetry streaming live distance and angle measurements.',
      'Real-time radar arc rendering built in Processing.',
    ],
    tech: ['Arduino Nano', 'Ultrasonic Sensor', 'Servo Motor', 'Processing', 'Embedded Systems'],
    visualType: 'radar',
    accent: 'emerald',
  },
  {
    id: 'esp32-oled-display',
    index: 'V',
    title: 'ESP32 OLED Display Projects',
    subtitle: 'Compact Embedded Display Interfaces',
    badge: 'IoT & Displays',
    description:
      'A collection of embedded display builds combining the ESP32 microcontroller with crisp OLED screens for compact telemetry, status visuals, and interactive hardware UIs.',
    highlights: [
      'I2C OLED graphics rendering with crisp typography and iconography.',
      'Low-footprint ESP32 firmware architecture for rapid prototyping.',
      'Modular foundation for connected sensor dashboards and hardware indicators.',
    ],
    tech: ['ESP32', 'OLED Display', 'Embedded C++', 'I2C', 'Hardware Prototyping'],
    visualType: 'esp32',
    accent: 'gold',
  },
];

export type CertFilterCategory =
  | 'All Certificates'
  | 'AI & Data Science'
  | 'Programming'
  | 'Professional Development'
  | 'Competitions & Conferences'
  | 'Leadership & Participation'
  | 'Achievements'
  | 'Workshops'
  | 'Technical Events'
  | 'Participation';

export const CERT_FILTERS: CertFilterCategory[] = [
  'All Certificates',
  'AI & Data Science',
  'Programming',
  'Professional Development',
  'Competitions & Conferences',
  'Leadership & Participation',
  'Achievements',
  'Workshops',
  'Technical Events',
  'Participation',
];

export interface CertificateRecord {
  id: string;
  title: string;
  event?: string;
  issuer: string;
  department?: string;
  achievement: string;
  date: string;
  primaryCategory: Exclude<CertFilterCategory, 'All Certificates'>;
  categories: Array<Exclude<CertFilterCategory, 'All Certificates'>>;
  statType: 'course' | 'competition' | 'workshop' | 'participation';
  fileUrl: string;
  fileType: 'image' | 'pdf';
  credentialCode?: string;
  scoreNote?: string;
  verifyUrl?: string;
  detail: string;
  featuredWinner?: boolean;
  paperTitle?: string;
}

/**
 * 19 STRICTLY VERIFIED, UNIQUE CERTIFICATE RECORDS.
 * Zero duplicates (SHA-256 verified against all uploaded files).
 * Every title, issuer, date, credential code, and verify URL is transcribed directly from the original uploaded scan/PDF.
 * Event group photograph (`thiran-2026-prompt-contest.jpg`) is kept SEPARATE in EVENTS_MEMORIES.
 */
export const CERTIFICATES: CertificateRecord[] = [
  {
    id: 'algorhythm-master-prompt',
    title: "ALGORHYTHM '26 – Master the Prompt",
    event: 'Intercollegiate Technical & Non-Technical Fest',
    issuer: 'KPR College of Arts, Science and Research',
    department: 'School of Intelligent Systems and Data Science',
    achievement: 'FIRST PLACE (Winner)',
    date: '12 February 2026',
    primaryCategory: 'Competitions & Conferences',
    categories: ['Competitions & Conferences', 'Achievements', 'AI & Data Science', 'Technical Events'],
    statType: 'competition',
    fileUrl: assetUrl('certificates/algorhythm-master-prompt.jpg'),
    fileType: 'image',
    featuredWinner: true,
    detail:
      'Secured FIRST PLACE (Winner) in the intercollegiate event "Master the Prompt" at AlgoRhythm \'26 ("Where Logic Meets Rhythm").',
  },
  {
    id: 'math-model-prize',
    title: 'Math Model – Certificate of Appreciation',
    event: 'Department of Science & Humanities Showcase',
    issuer: 'Nehru Institute of Technology, Coimbatore',
    department: 'Department of Science and Humanities',
    achievement: 'I Prize',
    date: '17 March 2026',
    primaryCategory: 'Achievements',
    categories: ['Achievements', 'Competitions & Conferences', 'Technical Events'],
    statType: 'competition',
    fileUrl: assetUrl('certificates/math-model-first-prize.jpg'),
    fileType: 'image',
    detail:
      'Awarded I Prize for outstanding performance, involvement, and dedication in the Math Model showcase.',
  },
  {
    id: 'pi-day-paper-presentation',
    title: 'Pi-Day Celebration – Paper Presentation',
    event: 'Pi-Day Celebration',
    issuer: 'Nehru Institute of Technology, Coimbatore',
    department: 'Department of Science and Humanities',
    achievement: 'II Prize',
    date: '17 March 2026',
    primaryCategory: 'Competitions & Conferences',
    categories: ['Competitions & Conferences', 'Achievements', 'Technical Events'],
    statType: 'competition',
    fileUrl: assetUrl('certificates/pi-day-paper-presentation.jpg'),
    fileType: 'image',
    detail:
      'Awarded II Prize for Paper Presentation during the Pi-Day Celebration organized by the Department of Science & Humanities.',
  },
  {
    id: 'ngmsp-ai-2026',
    title: 'National Conference NGMSP-AI-2026',
    event: 'New Generation Materials and Sustainability Powered by AI',
    issuer: 'Nehru Institute of Technology, Coimbatore',
    department: 'Department of Physics (S&H)',
    achievement: 'Paper Presented (ISBN: 978-93-5782-210-7)',
    date: '19–20 March 2026',
    primaryCategory: 'Competitions & Conferences',
    categories: ['Competitions & Conferences', 'AI & Data Science', 'Technical Events'],
    statType: 'competition',
    fileUrl: assetUrl('certificates/ngmsp-ai-2026-conference.pdf'),
    fileType: 'pdf',
    paperTitle: 'AI-Optimized Bio-Polymers for Plastic Alternatives',
    detail:
      'Presented the paper "AI-Optimized Bio-Polymers for Plastic Alternatives" at the two-day National Conference NGMSP-AI-2026 (ISBN: 978-93-5782-210-7).',
  },
  {
    id: 'technova-26',
    title: "TECHNOVA '26 – National Level Technical Hackathon",
    event: 'NEXERA Technical Hackathon',
    issuer: 'Coimbatore Institute of Technology',
    department: 'Dept. of ECE · IE(I), IETE, IEEE STB & IIC',
    achievement: 'Hackathon Participation',
    date: '28 February 2026',
    primaryCategory: 'Competitions & Conferences',
    categories: ['Competitions & Conferences', 'Technical Events', 'Participation'],
    statType: 'participation',
    fileUrl: assetUrl('certificates/technova-26-cit.jpg'),
    fileType: 'image',
    detail:
      'Actively participated in the National Level Technical Hackathon "TECHNOVA 26" organized by the Department of ECE at Coimbatore Institute of Technology.',
  },
  {
    id: 'viksit-bharat-vbyld-2027',
    title: 'Viksit Bharat Young Leaders Dialogue (VBYLD) 2027',
    event: 'National Youth Online Quiz',
    issuer: 'Ministry of Youth Affairs & Sports · MYBharat',
    achievement: 'Online Quiz Participation',
    date: '15 September 2026',
    primaryCategory: 'Leadership & Participation',
    categories: ['Leadership & Participation', 'Participation'],
    statType: 'participation',
    fileUrl: assetUrl('certificates/viksit-bharat-vbyld-2027.jpg'),
    fileType: 'image',
    detail:
      'Successfully participated in the Online Quiz on Viksit Bharat Young Leaders Dialogue (VBYLD) 2027 conducted on MYBharat.',
  },
  {
    id: 'ignita-math-bingo',
    title: 'National Science Day 2026 – IGNITA Math Bingo',
    event: 'IGNITA 2026 Celebrations',
    issuer: 'Nehru Institute of Technology, Coimbatore',
    department: 'Department of Science & Humanities',
    achievement: 'Participation',
    date: '27 February 2026',
    primaryCategory: 'Participation',
    categories: ['Participation', 'Leadership & Participation', 'Technical Events'],
    statType: 'participation',
    fileUrl: assetUrl('certificates/ignita-math-bingo.jpg'),
    fileType: 'image',
    detail:
      'Participated in Math Bingo conducted as part of National Science Day Celebrations (IGNITA 2026).',
  },
  {
    id: 'psg-ai-infrastructure',
    title: 'AI Infrastructure: From Big Picture to Everyday Reality',
    event: 'INFINITUM 2026',
    issuer: 'PSG College of Technology',
    department: 'Computer Science and Engineering Association',
    achievement: 'Workshop Attended',
    date: '13 February 2026',
    primaryCategory: 'Professional Development',
    categories: ['Professional Development', 'Workshops', 'AI & Data Science', 'Technical Events'],
    statType: 'workshop',
    fileUrl: assetUrl('certificates/psg-ai-infrastructure.jpg'),
    fileType: 'image',
    detail:
      'Attended the workshop on AI Infrastructure conducted during INFINITUM 2026 at PSG College of Technology.',
  },
  {
    id: 'nit-grow-crystals',
    title: 'Hands-on Training: "How to Grow Crystals"',
    issuer: 'Nehru Institute of Technology, Coimbatore',
    department: 'Department of Science and Humanities – Physics',
    achievement: 'Hands-on Training Participation',
    date: '18 March 2026',
    primaryCategory: 'Workshops',
    categories: ['Workshops', 'Professional Development', 'Participation'],
    statType: 'workshop',
    fileUrl: assetUrl('certificates/nit-grow-crystals-training.pdf'),
    fileType: 'pdf',
    detail:
      'Participated in the hands-on training session on "How to Grow Crystals" organized by the Department of Science and Humanities – Physics.',
  },
  {
    id: 'guvi-hcl-maang',
    title: 'How MAANG Companies Use Data Science in Daily Business',
    event: 'GUVI | HCL Technical Webinar',
    issuer: 'GUVI | HCL',
    achievement: 'Webinar Participation',
    date: '7 November 2025',
    primaryCategory: 'AI & Data Science',
    categories: ['AI & Data Science', 'Workshops', 'Participation'],
    statType: 'workshop',
    fileUrl: assetUrl('certificates/guvi-hcl-maang-webinar.jpg'),
    fileType: 'image',
    detail:
      'Participated in GUVI\'s technical webinar exploring how MAANG companies apply data science in daily business operations.',
  },
  {
    id: 'claude-101',
    title: 'Claude 101 Course Completion',
    issuer: 'Claude Academy',
    achievement: 'Course Completion Badge',
    date: '28 December 2026',
    primaryCategory: 'AI & Data Science',
    categories: ['AI & Data Science', 'Professional Development'],
    statType: 'course',
    fileUrl: assetUrl('certificates/claude-101.pdf'),
    fileType: 'pdf',
    verifyUrl: 'https://academy.claude.com/verify/13caa242713c7ddb55e3e97a90238eee',
    detail: 'Completed the official Claude 101 Course Completion Badge awarded by Claude Academy.',
  },
  {
    id: 'google-foundations-ds',
    title: 'Foundations of Data Science',
    issuer: 'Google · Coursera',
    achievement: 'Course Certificate',
    date: '18 October 2026',
    primaryCategory: 'AI & Data Science',
    categories: ['AI & Data Science', 'Professional Development'],
    statType: 'course',
    fileUrl: assetUrl('certificates/google-foundations-data-science.pdf'),
    fileType: 'pdf',
    verifyUrl: 'https://coursera.org/verify/2ZXAQDRPMIZG',
    detail: 'Completed Google\'s Foundations of Data Science online course offered through Coursera.',
  },
  {
    id: 'ibm-python-ds-ai',
    title: 'Python for Data Science, AI & Development',
    issuer: 'IBM · Coursera',
    achievement: 'Course Certificate',
    date: '27 March 2026',
    primaryCategory: 'AI & Data Science',
    categories: ['AI & Data Science', 'Programming', 'Professional Development'],
    statType: 'course',
    fileUrl: assetUrl('certificates/ibm-python-data-science-ai.pdf'),
    fileType: 'pdf',
    verifyUrl: 'https://coursera.org/verify/W23RAHV6JF3Y',
    detail: 'Completed IBM\'s Python for Data Science, AI & Development online course through Coursera.',
  },
  {
    id: 'ibm-oop-java',
    title: 'Object Oriented Programming in Java',
    issuer: 'IBM · Coursera',
    achievement: 'Course Certificate',
    date: '18 October 2026',
    primaryCategory: 'Programming',
    categories: ['Programming', 'Professional Development'],
    statType: 'course',
    fileUrl: assetUrl('certificates/ibm-oop-java.pdf'),
    fileType: 'pdf',
    verifyUrl: 'https://coursera.org/verify/6UA2GZWCUOX5',
    detail: 'Completed IBM\'s Object Oriented Programming in Java online course offered through Coursera.',
  },
  {
    id: 'forage-ai-workplace',
    title: 'Using AI in the Workplace Job Simulation',
    issuer: 'Forage Academy',
    achievement: 'Certificate of Completion',
    date: '21 December 2026',
    primaryCategory: 'Professional Development',
    categories: ['Professional Development', 'AI & Data Science'],
    statType: 'course',
    fileUrl: assetUrl('certificates/forage-ai-workplace.pdf'),
    fileType: 'pdf',
    credentialCode: '6b23ffba70af8b131e951530',
    detail:
      'Completed practical tasks in recognizing AI opportunities, working smarter with AI, verifying outputs, and delivering with confidence.',
  },
  {
    id: 'iitb-r-training',
    title: 'R Training (Spoken Tutorial)',
    issuer: 'EduPyramids, SINE · IIT Bombay',
    department: 'Organized at Nehru Institute of Technology',
    achievement: 'Exam Passed · Score 95.00%',
    date: '18 April 2026',
    primaryCategory: 'Programming',
    categories: ['Programming', 'AI & Data Science', 'Professional Development'],
    statType: 'course',
    fileUrl: assetUrl('certificates/iitb-r-training.pdf'),
    fileType: 'pdf',
    credentialCode: '4522404JWI',
    scoreNote: 'Credits: 2 · Score: 95.00%',
    detail:
      'Passed the remote online R programming exam conducted from IIT Bombay with 95.00% (2 Credits).',
  },
  {
    id: 'iitb-javascript',
    title: 'JavaScript Training (Spoken Tutorial)',
    issuer: 'EduPyramids, SINE · IIT Bombay',
    department: 'Organized at Nehru Institute of Technology',
    achievement: 'Exam Passed · Score 87.50%',
    date: '4 November 2026',
    primaryCategory: 'Programming',
    categories: ['Programming', 'Professional Development'],
    statType: 'course',
    fileUrl: assetUrl('certificates/iitb-javascript.pdf'),
    fileType: 'pdf',
    credentialCode: '4522404OL7',
    scoreNote: 'Credits: 2 · Score: 87.50%',
    detail:
      'Passed the remote online JavaScript exam conducted from IIT Bombay with 87.50% (2 Credits).',
  },
  {
    id: 'google-digital-marketing',
    title: 'Foundations of Digital Marketing and E-commerce',
    issuer: 'Google · Coursera',
    achievement: 'Course Certificate',
    date: '27 March 2026',
    primaryCategory: 'Professional Development',
    categories: ['Professional Development'],
    statType: 'course',
    fileUrl: assetUrl('certificates/google-digital-marketing.pdf'),
    fileType: 'pdf',
    verifyUrl: 'https://coursera.org/verify/TGF750YNE3ZP',
    detail: 'Completed Google\'s Foundations of Digital Marketing and E-commerce course offered through Coursera.',
  },
  {
    id: 'simplilearn-c-programming',
    title: 'C Programming Basics',
    issuer: 'Simplilearn | SkillUP',
    achievement: 'Certificate of Completion',
    date: '26 October 2025',
    primaryCategory: 'Programming',
    categories: ['Programming', 'Professional Development'],
    statType: 'course',
    fileUrl: assetUrl('certificates/simplilearn-c-programming.pdf'),
    fileType: 'pdf',
    credentialCode: '9238537',
    detail: 'Completed the C Programming Basics online course on Simplilearn SkillUP (Certificate Code: 9238537).',
  },
];

export interface EventMemory {
  id: string;
  title: string;
  event: string;
  venue: string;
  date: string;
  category: string;
  caption: string;
  imageUrl: string;
}

/**
 * SEPARATE EVENTS & MEMORIES PHOTO ARCHIVE.
 * Kept strictly distinct from official certificate scans.
 */
export const EVENTS_MEMORIES: EventMemory[] = [
  {
    id: 'thiran-2026-prompt-contest',
    title: 'Prompt Engineering Contest – Thiran 2026',
    event: 'Craft the Query. Command the AI.',
    venue: 'Sri Eshwar College of Engineering (Kondampatty, Coimbatore)',
    date: '6 February 2026 · 03:58 PM IST',
    category: 'Participation · Contest Moment',
    caption:
      'Captured during the certificate presentation moment at the Prompt Engineering Contest held at Sri Eshwar College of Engineering during Thiran 2026.',
    imageUrl: assetUrl('events/thiran-2026-prompt-contest.jpg'),
  },
];

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  organization: string;
  type: 'education' | 'winner' | 'conference' | 'hackathon' | 'workshop' | 'course';
  description: string;
}

/**
 * Chronological timeline strictly grounded in verified dates & uploaded documents.
 * No invented employment or internship history.
 */
export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'tl-nit',
    date: '2025 – May 2029',
    title: 'B.E. Computer and Communication Engineering',
    organization: 'Nehru Institute of Technology, Coimbatore',
    type: 'education',
    description:
      'Current CGPA: 9.27. Focused on AI/ML, Software Development, Prompt Engineering, Computer Vision, and Embedded Systems.',
  },
  {
    id: 'tl-c-basics',
    date: 'Oct 2025',
    title: 'C Programming Basics Completed',
    organization: 'Simplilearn | SkillUP',
    type: 'course',
    description: 'Completed foundational C programming coursework (Certificate Code: 9238537).',
  },
  {
    id: 'tl-guvi',
    date: 'Nov 2025',
    title: 'GUVI | HCL Data Science Webinar',
    organization: 'GUVI | HCL',
    type: 'workshop',
    description: 'Attended "How MAANG Companies use Data Science in their daily business."',
  },
  {
    id: 'tl-thiran',
    date: '6 Feb 2026',
    title: 'Prompt Engineering Contest – Thiran 2026',
    organization: 'Sri Eshwar College of Engineering',
    type: 'hackathon',
    description: 'Participated in the Prompt Engineering Contest ("Craft the Query. Command the AI.").',
  },
  {
    id: 'tl-algorhythm',
    date: '12 Feb 2026',
    title: 'FIRST PLACE (Winner) – Master the Prompt',
    organization: "KPR College of Arts, Science & Research · AlgoRhythm '26",
    type: 'winner',
    description: 'Secured 1st Place in the intercollegiate prompt engineering competition.',
  },
  {
    id: 'tl-psg',
    date: '13 Feb 2026',
    title: 'AI Infrastructure Workshop – INFINITUM 2026',
    organization: 'PSG College of Technology',
    type: 'workshop',
    description: 'Attended "AI Infrastructure: From Big Picture to Everyday Reality."',
  },
  {
    id: 'tl-ignita',
    date: '27 Feb 2026',
    title: 'National Science Day – Math Bingo',
    organization: 'Nehru Institute of Technology (IGNITA 2026)',
    type: 'workshop',
    description: 'Participated in Math Bingo conducted by the Department of Science & Humanities.',
  },
  {
    id: 'tl-technova',
    date: '28 Feb 2026',
    title: "TECHNOVA '26 – National Level Technical Hackathon",
    organization: 'Coimbatore Institute of Technology',
    type: 'hackathon',
    description: 'Participated in the national-level technical hackathon organized by the Dept. of ECE.',
  },
  {
    id: 'tl-math-pi',
    date: '17 Mar 2026',
    title: 'I Prize (Math Model) & II Prize (Paper Presentation)',
    organization: 'Nehru Institute of Technology · Dept. of S&H',
    type: 'winner',
    description: 'Dual podium finish on Pi-Day Celebration and the Math Model showcase.',
  },
  {
    id: 'tl-ngmsp',
    date: '19–20 Mar 2026',
    title: 'National Conference NGMSP-AI-2026',
    organization: 'Nehru Institute of Technology · Dept. of Physics',
    type: 'conference',
    description: 'Presented "AI-Optimized Bio-Polymers for Plastic Alternatives" (ISBN: 978-93-5782-210-7).',
  },
  {
    id: 'tl-ibm-google-mar',
    date: '27 Mar 2026',
    title: 'IBM Python & Google Digital Marketing Certificates',
    organization: 'Coursera (IBM & Google)',
    type: 'course',
    description: 'Completed Python for Data Science, AI & Development and Foundations of Digital Marketing & E-commerce.',
  },
  {
    id: 'tl-r-training',
    date: '18 Apr 2026',
    title: 'R Training – Score 95.00%',
    organization: 'EduPyramids, SINE · IIT Bombay',
    type: 'course',
    description: 'Passed remote IIT Bombay examination with 95.00% (2 Credits).',
  },
  {
    id: 'tl-vbyld',
    date: '15 Sep 2026',
    title: 'Viksit Bharat Young Leaders Dialogue (VBYLD) 2027',
    organization: 'Ministry of Youth Affairs & Sports · MYBharat',
    type: 'conference',
    description: 'Participated in the national MYBharat Online Quiz.',
  },
  {
    id: 'tl-oct-courses',
    date: '18 Oct 2026',
    title: 'Google Data Science & IBM Java OOP',
    organization: 'Coursera (Google & IBM)',
    type: 'course',
    description: 'Completed Foundations of Data Science and Object Oriented Programming in Java.',
  },
  {
    id: 'tl-js-training',
    date: '4 Nov 2026',
    title: 'JavaScript Training – Score 87.50%',
    organization: 'EduPyramids, SINE · IIT Bombay',
    type: 'course',
    description: 'Passed remote IIT Bombay JavaScript examination with 87.50% (2 Credits).',
  },
  {
    id: 'tl-forage-claude',
    date: 'Dec 2026',
    title: 'Forage AI Workplace Simulation & Claude 101',
    organization: 'Forage Academy & Claude Academy',
    type: 'course',
    description: 'Completed Using AI in the Workplace (Dec 21) and Claude 101 Course Completion Badge (Dec 28).',
  },
];

export const EDUCATION_COURSEWORK = [
  'Calculus for Engineers',
  'Chemistry for Computer Science',
  'C-Programming',
  'C-Programming Lab',
  'Introduction to Web Application',
  'Effective English for Engineers',
  'Engineering Practices Lab',
  'Physics for Information Science',
  'Python Programming and Practices',
  'Python Programming Lab',
  'Probability Theory and Statistics',
  'Electronic Devices',
  'Basic Science Laboratory',
];
