# Sankarshan Mule — Personal Developer Portfolio

A modern, high-craft personal developer portfolio built with **React, TypeScript, Vite, Tailwind CSS, Motion, GSAP ScrollTrigger, and Lenis**. Designed with a zinc-black and electric indigo/violet editorial aesthetic, interactive 3D tilt cards, a flowing aurora canvas, and a data-driven architecture.

---

## ✨ Highlights

- **Cinematic Hero & Aurora Canvas**: Interactive multi-ribbon aurora background (`AuroraCanvas`), 3D perspective word-by-word kinetic headline (`KineticText`), and a live-switchable **Architecture Spec Card** (`Agent Runtime`, `Cloud & IaC`, `Backend APIs`).
- **Interactive Tech Stack**: Categorized skills with a 4-layer **Stack Synergy Flow** (`Client → Service → Persistence → Cloud & IaC`), sliding spring filter tabs, custom icons, and hover tooltips.
- **Animated Internship Timeline**: Scroll-driven vertical progress timeline built with **GSAP ScrollTrigger** detailing the 16-week AWS Cloud / DevOps internship at **Persevex**.
- **Flagship & Featured Projects**: Dedicated full-width presentation for **AgesOS** alongside **Terraform AWS Infrastructure Automation**, **Containerized Flask Application**, **API Guardrails**, **Samtagat**, and **TaskFlow**, complete with custom architectural previews and an interactive detail modal.
- **Direct Emailing System**: Topic-based message composer supporting both `mailto:` + Gmail Web compose and optional form endpoint delivery (`Formspree` / `Web3Forms` / custom API).
- **Accessible Motion Engine**: Custom magnetic cursor (automatically disabled on touch devices), Lenis smooth scrolling, top scroll progress indicator, and full `prefers-reduced-motion` support.

---

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| **Framework** | React 19, TypeScript, Vite |
| **Styling** | Tailwind CSS v4, Custom CSS Tokens |
| **Animations** | Motion (Framer Motion), GSAP + ScrollTrigger, Lenis, HTML5 Canvas |
| **Icons & Fonts** | Lucide React, SimpleIcons, Syne, Plus Jakarta Sans, JetBrains Mono |
| **Linting** | Oxlint |

---

## 📁 Project Structure

```text
src/
├── animations/
│   └── variants.ts          # Shared Motion easing and reveal variants
├── components/
│   ├── About/               # Editorial bio, education & technical focus
│   ├── Certifications/      # Verified skill track cards
│   ├── Contact/             # Direct channels & interactive email composer
│   ├── Cursor/              # Custom magnetic cursor (desktop fine-pointer)
│   ├── Experience/          # GSAP ScrollTrigger internship timeline
│   ├── Footer/              # Minimal footer with dynamic year & back-to-top
│   ├── Hero/                # Aurora canvas, kinetic headline & spec card
│   ├── Navbar/              # Sticky glass navbar & mobile drawer
│   ├── NotFound/            # Custom 404 route view
│   ├── Preloader/           # Introductory boot sequence
│   ├── Projects/            # Flagship AgesOS showcase, cards & detail modal
│   ├── Skills/              # Filterable Tech Stack & Stack Synergy Flow
│   └── UI/                  # TiltCard, MagneticButton, KineticText, Marquee
├── data/
│   ├── personal.ts          # Personal info, education, experience & email config
│   ├── projects.ts          # Project metadata, highlights & repository links
│   └── skills.ts            # Categorized skills & role descriptions
└── hooks/
    ├── useLenis.ts          # Lenis smooth scroll + GSAP ticker sync
    └── useReducedMotion.ts  # Accessibility & touch-device detection
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `v18+` (tested with `v22.20.0`)
- **npm** `v9+`

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/Sankarshan77/Portfolio.git
cd Portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Scripts

```bash
npm run dev      # Start Vite dev server
npm run lint     # Run Oxlint checks
npm run build    # Type-check with tsc and build production bundle to dist/
npm run preview  # Preview the production build locally
```

---

## ⚙️ Configuration

All personal information, project entries, and skills are decoupled from UI components in `src/data/`:

- **`src/data/personal.ts`**: Update `email`, `contactFormEndpoint` (to enable direct `POST` form submission via Formspree/Web3Forms), `resumeUrl` (e.g. `/resume.pdf` placed in `public/`), or `availability`.
- **`src/data/projects.ts`**: Add, reorder, or edit featured projects and GitHub/live URLs.
- **`src/data/skills.ts`**: Customize skill categories and items.

---

## 📬 Contact

- **Name**: Sankarshan Mule
- **Location**: Pune, Maharashtra, India
- **Email**: sanku.mule@gmail.com
- **GitHub**: [github.com/Sankarshan77](https://github.com/Sankarshan77)
- **LinkedIn**: [linkedin.com/in/sankarshan-mule](https://www.linkedin.com/in/sankarshan-mule/)
