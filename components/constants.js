// Internstellar Design Tokens
export const COLORS = {
  purple:      '#6B5ACD',
  purpleDark:  '#5746B9',
  purpleLight: '#B5ABF2',
  purplePale:  '#ECEAFF',
  yellow:      '#FFD700',
  yellowDark:  '#E6C200',
  black:       '#1A1A2E',
  gray:        '#6B6A7A',
  grayLight:   '#F4F3FF',
  white:       '#FFFFFF',
  success:     '#22C55E',
  danger:      '#EF4444',
};

export const FONTS = {
  regular: 'System',
  bold:    'System',
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────

export const TASKS = [
  {
    id: 1, company: 'TechStart Moldova', logo: '🏢',
    title: 'React Landing Page', level: 'Junior',
    xp: 120, tags: ['React', 'CSS', 'Figma'],
    deadline: '3 days', applicants: 8, type: 'Web Dev', match: 97,
  },
  {
    id: 2, company: 'BrandBoost', logo: '🎨',
    title: 'Social Media Kit Design', level: 'Beginner',
    xp: 80, tags: ['Figma', 'Illustrator'],
    deadline: '5 days', applicants: 14, type: 'Design', match: 91,
  },
  {
    id: 3, company: 'DataFlow', logo: '📊',
    title: 'Python Data Script', level: 'Intermediate',
    xp: 200, tags: ['Python', 'Pandas'],
    deadline: '7 days', applicants: 5, type: 'Data', match: 85,
  },
  {
    id: 4, company: 'EduTech RO', logo: '📚',
    title: 'Mobile UI Mockup', level: 'Junior',
    xp: 150, tags: ['Figma', 'UX'],
    deadline: '4 days', applicants: 11, type: 'Design', match: 93,
  },
  {
    id: 5, company: 'FinanceHub', logo: '💰',
    title: 'Dashboard Components', level: 'Intermediate',
    xp: 180, tags: ['React', 'Tailwind'],
    deadline: '6 days', applicants: 3, type: 'Web Dev', match: 88,
  },
];

export const NOTIFICATIONS = [
  { id: 1, icon: '✅', text: 'TechStart Moldova accepted your application!', time: '2m ago', unread: true },
  { id: 2, icon: '💬', text: 'New message from BrandBoost', time: '1h ago', unread: true },
  { id: 3, icon: '⭐', text: 'You earned 120 XP for completing a task!', time: '3h ago', unread: false },
  { id: 4, icon: '🎯', text: '5 new tasks match your profile', time: '1d ago', unread: false },
];

export const CHATS = [
  {
    id: 1, company: 'TechStart Moldova', logo: '🏢', unread: 2,
    messages: [
      { id: 1, from: 'them', text: 'Hi! We reviewed your application.', time: '10:30' },
      { id: 2, from: 'me',   text: "Thank you! I'm very excited about this opportunity.", time: '10:32' },
      { id: 3, from: 'them', text: 'Great work! Can you start Monday?', time: '10:45' },
    ],
  },
  {
    id: 2, company: 'BrandBoost', logo: '🎨', unread: 1,
    messages: [
      { id: 1, from: 'them', text: 'Please send your portfolio link', time: '1h ago' },
    ],
  },
  {
    id: 3, company: 'EduTech RO', logo: '📚', unread: 0,
    messages: [
      { id: 1, from: 'them', text: 'We reviewed your submission ✓', time: '2d ago' },
    ],
  },
];

export const PORTFOLIO = [
  { id: 1, title: 'E-commerce Landing Page', company: 'TechStart', tags: ['React', 'CSS'],      xp: 120, status: 'Completed'  },
  { id: 2, title: 'Brand Identity Kit',       company: 'BrandBoost', tags: ['Figma'],            xp: 80,  status: 'In Review'  },
  { id: 3, title: 'Dashboard UI',             company: 'FinanceHub', tags: ['React', 'Tailwind'], xp: 150, status: 'In Progress' },
];

export const CANDIDATES = [
  { id: 1, name: 'Alex Popescu',   level: 'Level 5', skills: ['React', 'Figma'],    match: 97, xp: 1240, status: 'Applied'     },
  { id: 2, name: 'Maria Ionescu',  level: 'Level 4', skills: ['Python', 'SQL'],     match: 89, xp: 980,  status: 'Applied'     },
  { id: 3, name: 'Andrei Rusu',    level: 'Level 6', skills: ['React', 'Node.js'],  match: 94, xp: 1580, status: 'Shortlisted' },
];
