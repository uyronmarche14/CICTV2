📘 CICT Page – Frontend Documentation

1. Project Overview

The CICT Page is the official digital hub of the College of Information and Communications Technology (CICT). It will serve as the public-facing website for:

Latest news & announcements (dynamic, updated by admins/orgs).

About page: vision, mission, history, faculty info.

Events section: academic events, seminars, student org activities.

Organization highlights: student orgs & adviser updates.

The frontend will be a responsive, accessible, and user-friendly site built with Next.js, React, Tailwind CSS, TypeScript.

2. Goals & Requirements
   Functional Requirements (Frontend)

Landing Page – modern hero section, quick links, highlight carousel.

About Page – static content, faculty/staff cards, mission/vision.

News & Announcements Page – dynamic posts (retrieved via API).

Events Page – timeline of events, upcoming vs. past events.

Organizations Page – list of recognized orgs, logos, adviser names.

Login Page (for Admins/Orgs) – simple login form redirect to CMS backend.

Dynamic Content Rendering – fetch data from backend (Supabase/Express API).

Responsive Design – works on desktop, tablet, mobile.

Non-Functional Requirements

Performance (load < 2s, optimized images).

Accessibility (WCAG 2.1 AA).

SEO (meta tags, OG tags for social share).

Scalable architecture (components reusable, clean file structure).

3. Tech Stack (Frontend)

Framework: Next.js 14 (App Router)

Language: TypeScript

Styling: Tailwind CSS + ShadCN/UI + Framer Motion (animations)

State Management: Zustand (for minimal global states like theme, auth)

Forms & Validation: React Hook Form + Zod

Testing: Jest (unit) + Playwright (E2E)

Deployment: Vercel (CI/CD)

4. Frontend Architecture
   File Structure (MVP Version)
   frontend/
   ├── app/
   │ ├── (public)/
   │ │ ├── page.tsx # Landing Page
   │ │ ├── about/page.tsx # About Page
   │ │ ├── news/page.tsx # News & Announcements
   │ │ ├── events/page.tsx # Events
   │ │ ├── orgs/page.tsx # Student Organizations
   │ ├── (auth)/
   │ │ └── login/page.tsx # Admin/Org Login
   │ └── layout.tsx # Global layout
   ├── components/
   │ ├── ui/ # ShadCN UI primitives
   │ ├── common/ # Navbar, Footer, Hero, etc.
   │ ├── news/ # News cards, list, filters
   │ ├── events/ # Event timeline component
   │ ├── orgs/ # Org list, org card
   ├── lib/
   │ ├── api.ts # API fetch helpers
   │ ├── utils.ts # Utility functions
   │ └── validation.ts # Zod schemas
   ├── public/ # Static assets (logos, icons)
   ├── styles/ # Global Tailwind + overrides
   ├── tests/ # Jest + Playwright

5. UI Components (Key)

Navbar (dynamic highlighting active page)

Hero Section (landing highlights, call to action)

News Card (title, date, author/org, image, excerpt)

Event Timeline Component (vertical timeline w/ badges for past/upcoming)

Org Card (logo, org name, adviser, description)

Footer (links, socials, copyright)

6. API Integration

Frontend will consume APIs from backend (Express + Supabase):

GET /api/news → fetch all news posts

GET /api/events → fetch events

GET /api/orgs → fetch org details

POST /api/login → authenticate admin/org

7. Roles & Access (Frontend View)

Public Users: Can view landing, about, news, events, orgs.

Admin/Org Users: Can log in → redirected to CMS backend (not handled in frontend).

8. Deployment & Maintenance

Deployment: Vercel connected to GitHub main branch (CI/CD).

Branching Strategy:

main → production

dev → staging

feature branches → per developer task

Monitoring: Vercel Analytics + Sentry (for error tracking).

Testing: Automated Jest + Playwright runs on PRs.

9. Project Timeline (Frontend)
   Phase Task Duration
   Week 1 Setup Next.js, Tailwind, Git repo 1 week
   Week 2 Landing + Navbar + Footer 1 week
   Week 3 About + News page UI 1 week
   Week 4 Events + Orgs pages UI 1 week
   Week 5 API integration (dynamic data) 1 week
   Week 6 Testing + SEO + Deployment 1 week
