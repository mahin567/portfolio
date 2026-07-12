from django.core.management.base import BaseCommand
from api.models import Skill, Project, EducationEntry


SKILLS = [
    ('Python', 'LANG', 92, 1),
    ('JavaScript', 'LANG', 85, 2),
    ('Django', 'FRAME', 95, 3),
    ('React', 'FRAME', 80, 4),
    ('Node.js', 'FRAME', 75, 5),
    ('RESTful API Design', 'FRAME', 90, 6),
    ('WebSockets', 'FRAME', 78, 7),
    ('HTML / CSS', 'LANG', 88, 8),
    ('PostgreSQL', 'DATA', 82, 9),
    ('MySQL', 'DATA', 80, 10),
    ('NumPy', 'DATA', 70, 11),
    ('Docker', 'TOOL', 78, 12),
    ('Git / GitHub', 'TOOL', 90, 13),
    ('Object-Oriented Programming', 'TOOL', 88, 14),
]

PROJECTS = [
    dict(
        title='ERP Management', slug='erp-management', year=2026, status='LIVE',
        tagline='Full invoice-to-ledger ERP system for manufacturing operations.',
        tech_stack=['React', 'Django', 'PostgreSQL', 'HTML/CSS/JS'],
        highlights=[
            'Built with Django + PostgreSQL for backend data integrity, React/HTML/CSS/JS on the frontend.',
            'Automated invoice creation, customer due tracking, production entry, and raw-material deduction.',
            'Stock updates, product returns, payment ledger, and detailed sales/stock/production/due reporting.',
            'Role-based authentication, printable receipts, and optional SMS gateway for real-time customer notifications.',
            'Designed for modular expansion into analytics, dashboard charts, and profit/loss calculation.',
        ],
        featured=True, order=1,
    ),
    dict(
        title='nn-fund Management', slug='nn-fund-management', year=2026, status='LIVE',
        tagline='Odoo-based fund accounting module for tracking multi-project cash flow.',
        tech_stack=['Odoo Module', 'Python', 'XML', 'Docker'],
        highlights=[
            'Fund Accounts: tracks unassigned, held, and assigned balances across bank/cash accounts.',
            'Incoming Funds: records and confirms receipts with deduplication on transaction references.',
            'Fund Allocation & Requisition: assigns unassigned funds to projects, then request/spend workflow.',
            'Bill Control: links bills to approved requisitions and enforces remaining billable amounts.',
            'Fund Transfer: moves funds between projects with a full audit trail.',
        ],
        featured=True, order=2,
    ),
    dict(
        title='Pocket Coach', slug='pocket-coach', year=2026, status='PROTO',
        tagline='Hardware-integrated posture coach that physically intervenes, not just reminds.',
        tech_stack=['Python', 'Raspberry Pi 5', 'Django', 'HTML/CSS', 'YOLOv8'],
        highlights=[
            'Fuses real-time pose estimation, inertial sensing, and ultrasonic proximity detection into one posture score.',
            'Physically intervenes via a lumbar support servo, RGB status LED, screen privacy flap, and keyboard blocker.',
            'Triggers on poor posture, unsafe screen proximity, or excessive sitting time — acting on the environment, not just alerting.',
            'Logs every reading to a Django REST backend for analytics and remote notification.',
        ],
        featured=True, order=3,
    ),
    dict(
        title='Uninav', slug='uninav', year=2025, status='ARCH',
        tagline='Campus navigation and management platform for students and faculty.',
        tech_stack=['Django', 'HTML/CSS/JS', 'Google Maps API', 'WebSockets', 'Gemini 1.5'],
        highlights=[
            'Location-based navigation across campus with integrated Google Maps API.',
            'Class scheduling, announcements, and faculty-student interaction tools.',
            'Real-time chat over WebSockets, backed by a Node.js service calling Gemini 1.5.',
            'Built for accessibility and modular expansion.',
        ],
        featured=False, order=4,
    ),
    dict(
        title='Happy Ninja Store', slug='happy-ninja-store', year=2025, status='ARCH',
        tagline='Django e-commerce storefront with cart, search, and category browsing.',
        tech_stack=['Django', 'HTML/CSS/JS', 'SQLite'],
        highlights=[
            'Product, Category, and ProductImage models with a server-rendered Django template dashboard.',
            'Session-based shopping cart and AJAX-powered product search and category browsing.',
            'No REST API or checkout/payment flow yet — a foundation for a full storefront.',
        ],
        featured=False, order=5,
    ),
    dict(
        title='YOLOv8 Real-Time Object Detection', slug='yolov8-object-detection', year=2025, status='ARCH',
        tagline='Custom-trained real-time object detection pipeline.',
        tech_stack=['Python', 'PyTorch', 'YOLOv8', 'NumPy'],
        highlights=[
            'Detects multiple objects in real time from video streams or still images.',
            'Trained on a custom dataset for targeted use cases like safety monitoring or surveillance.',
            'Full pipeline: preprocessing, inference, and visualization scripts.',
            'Optimized to run at speed on moderate hardware.',
        ],
        featured=False, order=6,
    ),
    dict(
        title='GNN Android Malware Detection', slug='gnn-android-malware-detection', year=2026, status='RSRCH',
        tagline='Behavioral graph neural network that classifies malware by intent, not raw API names.',
        tech_stack=['Python', 'GraphSAGE', 'SAGPooling', 'GNN'],
        highlights=[
            'Abstracts obfuscated API calls into human-readable intent categories (e.g. "Sends Data to Web") before classification.',
            '3-layer GNN architecture using GraphSAGE + SAGPooling, lightweight enough for mobile inference.',
            'Resistant to obfuscation and interpretable — unlike black-box detectors that break when API names are renamed.',
        ],
        featured=True, order=7,
    ),
]

EDUCATION = [
    dict(
        institution='United International University (UIU)',
        credential='B.Sc. in Computer Science and Engineering',
        start_year=2021, end_year=2026, order=1,
    ),
]


class Command(BaseCommand):
    help = 'Seed the database with resume content (idempotent — safe to re-run).'

    def handle(self, *args, **options):
        for name, category, proficiency, order in SKILLS:
            Skill.objects.update_or_create(
                name=name,
                defaults=dict(category=category, proficiency=proficiency, order=order),
            )
        self.stdout.write(self.style.SUCCESS(f'Seeded {len(SKILLS)} skills.'))

        for data in PROJECTS:
            slug = data.pop('slug')
            Project.objects.update_or_create(slug=slug, defaults=data)
        self.stdout.write(self.style.SUCCESS(f'Seeded {len(PROJECTS)} projects.'))

        for data in EDUCATION:
            EducationEntry.objects.update_or_create(
                institution=data['institution'], defaults=data,
            )
        self.stdout.write(self.style.SUCCESS(f'Seeded {len(EDUCATION)} education entries.'))
