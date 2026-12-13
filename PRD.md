# Product Requirements Document (PRD)
## Project: TaskFlow — SaaS Landing Page (Premium Portfolio)

### 1. Project Overview & Goal
Build a high-converting, premium, Dark Mode landing page for a fictional SaaS productivity app called "TaskFlow". This is a portfolio piece designed to attract startup founders and showcase the developer's UI/UX and frontend skills (Cyber Yagami). 

### 2. Technical Stack & Strict Requirements
- **Framework:** React 19 (Vite).
- **Styling:** Tailwind CSS (Do NOT use raw HTML/CSS files, everything must be built using React components and Tailwind utility classes).
- **Icons:** Use `lucide-react`.
- **Skill Requirement:** You MUST activate and strictly follow the `ui-ux-pro-max` skill for this build.
- **Architecture:** Create separate React components in `src/components/` for each section.
- **Action:** All primary CTA buttons must link to `/TaskFlow-Demo.pdf` with the `download` attribute.

### 3. Visual Design System
- **Theme:** Premium Dark Mode.
- **Background:** Deep Dark Blue (`#0F172A`).
- **Text:** White (`#FFFFFF`) and Light Gray (`#94A3B8`).
- **Accent Color:** Tech Blue (`#3B82F6`).
- **Typography:** `Inter` (Google Fonts).
- **Effects:** Glassmorphism (frosted glass cards with `backdrop-blur-md`, `bg-white/5`, and thin `border-white/10` borders). Smooth hover transitions. NO harsh shadows or neon glows.

### 4. Page Sections & Layout

**4.1. Navbar**
- Logo: "TaskFlow" (Bold, White).
- Links: Features, Pricing, FAQ.
- CTA Button: "Get Started" (Tech Blue background).

**4.2. Hero Section (CRITICAL)**
- **Layout:** Two columns on desktop (Left: Text, Right: Visual). One column on mobile.
- **Visual (Fake App UI):** Instead of an image, build a CSS-only fake dashboard using React/Tailwind. It should include:
  - A sidebar with fake items (Dashboard, Tasks, Settings).
  - Main area with 3 fake task cards (e.g., "Design new landing page", "Fix API bug", "Review PR").
  - Fake checkboxes and a progress bar.
  - **3D Effect:** Apply `transform: perspective(1000px) rotateY(-10deg) rotateX(5deg)` and a soft blue glow behind it to make it look like a floating 3D window.

**4.3. Features Section**
- 3 Glassmorphism cards with `lucide-react` icons (e.g., CheckSquare, Clock, Users).
- Titles: "Zero Clutter", "Smart Deadlines", "Seamless Sync".

**4.4. Pricing Section**
- 3 Cards: Starter ($0), Pro ($12/mo), Agency ($29/mo).
- Highlight the "Pro" card with a Tech Blue border.

**4.5. Testimonials**
- 2 minimal quotes from fictional users (Glassmorphism cards).

**4.6. Footer**
- Disclaimer text (see Content file) and a link to Cyber Yagami Portfolio.