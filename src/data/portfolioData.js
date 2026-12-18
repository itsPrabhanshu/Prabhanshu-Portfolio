import employeeImg from '../assets/projects/employee-management.svg'
import inventoryImg from '../assets/projects/inventory-management.svg'
import libraryImg from '../assets/projects/library-management.svg'
import mailImg from '../assets/projects/mail-management.svg'

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

export const profile = {
  name: 'Prabhanshu Paliwal',
  heroName: 'PRABHANSHU PALIWAL',
  title: 'WEB DEVELOPER',
  headline:
    'Building clean, dependable web interfaces and structured software solutions.',
  introParagraph1:
    'I build web experiences and practical software solutions with a focus on clean interfaces, structured code and purposeful functionality.',
  introParagraph2:
    'Working across modern frontend development, WordPress e-commerce and database-driven .NET applications, I combine technical problem-solving with a strong eye for visual detail.',
  email: 'prabhanshupaliwal21@gmail.com',
  github: 'https://github.com/itsprabhanshu',
  linkedin: 'https://linkedin.com/in/prabhanshu-paliwal-729348405',
}

export const aboutParagraphs = [
  'My work sits at the intersection of structured software development and practical digital media. With a foundation in C, C#, JavaScript, React, Tailwind CSS, and .NET, I focus on writing clear, maintainable code and building interfaces that feel calm and effortless to use.',
  'Alongside software development, I manage WordPress e-commerce websites—handling storefront updates, product organization, and day-to-day site reliability—and bring prior freelance experience in creative video editing, which sharpened my sense of pacing, visual hierarchy, and attention to detail.',
]

export const aboutPillars = [
  {
    label: 'Technical Foundation',
    detail:
      'Combining programming fundamentals, modern frontend technologies and .NET application development with database management and structured problem-solving.',
    hoverFill: '#D9DCE8',
  },
  {
    label: 'E-commerce Management',
    detail:
      'Hands-on WordPress store administration, content updates, and keeping online storefronts organized.',
    hoverFill: '#D4DFE9',
  },
  {
    label: 'Creative Experience',
    detail:
      'Creative video editing background that informs clean layout rhythm, clarity, and user flow.',
    hoverFill: '#DCE3D8',
  },
]

export const experiences = [
  {
    role: 'E-commerce Website Management (WordPress)',
    type: 'Freelance',
    period: '2025 – Present',
    summary:
      'Managing and maintaining WordPress-based e-commerce websites, keeping product catalogs, pages, and site content accurate, structured, and up to date.',
    highlights: [
      'WordPress store administration and regular product & page updates',
      'Maintaining clean layout consistency across product listings and content sections',
      'Supporting day-to-day website operations and content organization',
    ],
  },
  {
    role: 'Freelance Video Editor',
    type: 'Freelance',
    period: '2023 – 2024',
    summary:
      'Edited video content for freelance projects, focusing on visual storytelling, clean transitions, pacing, and polished final delivery.',
    highlights: [
      'Structured raw footage into cohesive, engaging edits',
      'Applied consistent pacing, timing, and visual attention to detail',
      'Delivered edits aligned with project requirements and creative direction',
    ],
  },
]

export const projects = [
  {
    id: '01',
    title: 'Library Management System',
    image: libraryImg,
    imageAlt: 'Minimal editorial illustration of books on a shelf and an open borrowed book',
    description:
      'Desktop system for managing book inventories, member records, and borrowing workflows.',
    features: [
      'Book & member CRUD operations',
      'Issue and return record tracking',
      'MS Access database integration',
    ],
    stack: ['.NET', 'C#', 'MS Access'],
  },
  {
    id: '02',
    title: 'Mail Management System',
    image: mailImg,
    imageAlt: 'Minimal editorial illustration of layered envelopes and organized mail folders',
    description:
      'Structured application for logging, organizing, and retrieving mail records cleanly.',
    features: [
      'Mail entry creation and updates',
      'Relational storage with MySQL',
      'Structured .NET & C# workflow',
    ],
    stack: ['.NET', 'C#', 'MySQL'],
  },
  {
    id: '03',
    title: 'Inventory Management System',
    image: inventoryImg,
    imageAlt: 'Minimal editorial illustration of stacked storage boxes and organized stock items',
    description:
      'Stock-tracking application for maintaining product records and monitoring item quantities.',
    features: [
      'Product catalog & stock updates',
      'Full CRUD workflows in C#',
      'MS Access database management',
    ],
    stack: ['.NET', 'C#', 'MS Access'],
  },
  {
    id: '04',
    title: 'Employee Management System',
    image: employeeImg,
    imageAlt: 'Minimal editorial illustration of structured employee profile cards',
    description:
      'Management application for storing, updating, and organizing employee records.',
    features: [
      'Employee record CRUD operations',
      'Object-oriented C# architecture',
      'Clean .NET desktop interface',
    ],
    stack: ['.NET', 'C#'],
  },
]

export const skillGroups = [
  {
    category: 'Programming',
    items: ['C', 'C#', 'JavaScript'],
  },
  {
    category: 'Web',
    items: [
      'HTML',
      'CSS',
      'React',
      'WordPress',
      'Tailwind CSS',
      'Bootstrap CSS',
    ],
  },
  {
    category: 'Frameworks',
    items: ['.NET', 'ASP.NET MVC Core (Basic)'],
  },
  {
    category: 'Databases',
    items: ['SQL', 'MySQL', 'MS Access'],
  },
  {
    category: 'Core Concepts',
    items: [
      'Data Structures',
      'Linked Lists',
      'OOP Basics',
      'CRUD Operations',
      'Database Management',
    ],
  },
]

export const certification = {
  label: 'Professional Training',
  title: 'Training in Web Development & .NET',
  issuer: 'Vidhya Institute of Information and Technology',
  period: 'October 2025 – February 2026',
  summary:
    'Focused hands-on training covering web development fundamentals alongside .NET application development and database-backed workflows.',
}
