export const fallbackSkills = [
  { id: 1, name: 'Python', category: 'LANG', proficiency: 92 },
  { id: 2, name: 'JavaScript', category: 'LANG', proficiency: 85 },
  { id: 3, name: 'Django', category: 'FRAME', proficiency: 95 },
  { id: 4, name: 'React', category: 'FRAME', proficiency: 80 },
  { id: 5, name: 'Node.js', category: 'FRAME', proficiency: 75 },
  { id: 6, name: 'RESTful API Design', category: 'FRAME', proficiency: 90 },
  { id: 7, name: 'WebSockets', category: 'FRAME', proficiency: 78 },
  { id: 8, name: 'HTML / CSS', category: 'LANG', proficiency: 88 },
  { id: 9, name: 'PostgreSQL', category: 'DATA', proficiency: 82 },
  { id: 10, name: 'MySQL', category: 'DATA', proficiency: 80 },
  { id: 11, name: 'NumPy', category: 'DATA', proficiency: 70 },
  { id: 12, name: 'Docker', category: 'TOOL', proficiency: 78 },
  { id: 13, name: 'Git / GitHub', category: 'TOOL', proficiency: 90 },
  { id: 14, name: 'Object-Oriented Programming', category: 'TOOL', proficiency: 88 },
]

export const fallbackProjects = [
  {
    id: 1, title: 'ERP Management', slug: 'erp-management', year: 2026, status: 'LIVE',
    tagline: 'Full invoice-to-ledger ERP system for manufacturing operations.',
    tech_stack: ['React', 'Django', 'PostgreSQL', 'HTML/CSS/JS'],
    highlights: [
      'Built with Django + PostgreSQL for backend data integrity, React/HTML/CSS/JS on the frontend.',
      'Automated invoice creation, customer due tracking, production entry, and raw-material deduction.',
      'Stock updates, product returns, payment ledger, and detailed sales/stock/production/due reporting.',
      'Role-based authentication, printable receipts, and optional SMS gateway for real-time customer notifications.',
      'Designed for modular expansion into analytics, dashboard charts, and profit/loss calculation.',
    ],
    featured: true,
  },
  {
    id: 2, title: 'nn-fund Management', slug: 'nn-fund-management', year: 2026, status: 'LIVE',
    tagline: 'Odoo-based fund accounting module for tracking multi-project cash flow.',
    tech_stack: ['Odoo Module', 'Python', 'XML', 'Docker'],
    highlights: [
      'Fund Accounts: tracks unassigned, held, and assigned balances across bank/cash accounts.',
      'Incoming Funds: records and confirms receipts with deduplication on transaction references.',
      'Fund Allocation & Requisition: assigns unassigned funds to projects, then request/spend workflow.',
      'Bill Control: links bills to approved requisitions and enforces remaining billable amounts.',
      'Fund Transfer: moves funds between projects with a full audit trail.',
    ],
    featured: true,
  },
  {
    id: 3, title: 'Pocket Coach', slug: 'pocket-coach', year: 2026, status: 'PROTO',
    tagline: 'Hardware-integrated posture coach that physically intervenes, not just reminds.',
    tech_stack: ['Python', 'Raspberry Pi 5', 'Django', 'HTML/CSS', 'YOLOv8'],
    highlights: [
      'Fuses real-time pose estimation, inertial sensing, and ultrasonic proximity detection into one posture score.',
      'Physically intervenes via a lumbar support servo, RGB status LED, screen privacy flap, and keyboard blocker.',
      'Triggers on poor posture, unsafe screen proximity, or excessive sitting time.',
      'Logs every reading to a Django REST backend for analytics and remote notification.',
    ],
    featured: true,
  },
  {
    id: 4, title: 'Uninav', slug: 'uninav', year: 2025, status: 'ARCH',
    tagline: 'Campus navigation and management platform for students and faculty.',
    tech_stack: ['Django', 'HTML/CSS/JS', 'Google Maps API', 'WebSockets', 'Gemini 1.5'],
    highlights: [
      'Location-based navigation across campus with integrated Google Maps API.',
      'Class scheduling, announcements, and faculty-student interaction tools.',
      'Real-time chat over WebSockets, backed by a Node.js service calling Gemini 1.5.',
      'Built for accessibility and modular expansion.',
    ],
    featured: false,
  },
  {
    id: 5, title: 'Happy Ninja Store', slug: 'happy-ninja-store', year: 2025, status: 'ARCH',
    tagline: 'Django e-commerce storefront with cart, search, and category browsing.',
    tech_stack: ['Django', 'HTML/CSS/JS', 'SQLite'],
    highlights: [
      'Product, Category, and ProductImage models with a server-rendered Django template dashboard.',
      'Session-based shopping cart and AJAX-powered product search and category browsing.',
      'No REST API or checkout/payment flow yet — a foundation for a full storefront.',
    ],
    featured: false,
  },
  {
    id: 6, title: 'YOLOv8 Real-Time Object Detection', slug: 'yolov8-object-detection', year: 2025, status: 'ARCH',
    tagline: 'Custom-trained real-time object detection pipeline.',
    tech_stack: ['Python', 'PyTorch', 'YOLOv8', 'NumPy'],
    highlights: [
      'Detects multiple objects in real time from video streams or still images.',
      'Trained on a custom dataset for targeted use cases like safety monitoring or surveillance.',
      'Full pipeline: preprocessing, inference, and visualization scripts.',
      'Optimized to run at speed on moderate hardware.',
    ],
    featured: false,
  },
  {
    id: 7, title: 'GNN Android Malware Detection', slug: 'gnn-android-malware-detection', year: 2026, status: 'RSRCH',
    tagline: 'Behavioral graph neural network that classifies malware by intent, not raw API names.',
    tech_stack: ['Python', 'GraphSAGE', 'SAGPooling', 'GNN'],
    highlights: [
      'Abstracts obfuscated API calls into human-readable intent categories before classification.',
      '3-layer GNN architecture using GraphSAGE + SAGPooling, lightweight enough for mobile inference.',
      'Resistant to obfuscation and interpretable — unlike black-box detectors.',
    ],
    featured: true,
  },
]

export const fallbackEducation = [
  {
    id: 1,
    institution: 'United International University (UIU)',
    credential: 'B.Sc. in Computer Science and Engineering',
    start_year: 2021,
    end_year: 2026,
  },
]
