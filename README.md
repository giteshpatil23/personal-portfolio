# Gitesh Patil — Personal Academic & Technical Portfolio (S&AI 2026)

Personal portfolio website for **Gitesh Prashant Patil**, First-Year B.Tech Computer Science and Engineering (AI & ML) student at **Newton School of Technology, Pune** (Batch 2026–2030).

Designed with a dark editorial aesthetic, superscript section indexing, rotating dotted-circle CTAs, and smooth scroll-triggered typography inspired by [terradactyl.xyz](https://terradactyl.xyz/).

## Sections

1. **01 — About Me**: Academic identity, technical interests, and learning objectives.
2. **02 — Technical Skills**: Categorised capabilities distinguishing demonstrated skills, developing skills, and areas of interest, each linked to verifiable GitHub evidence.
3. **03 — S&AI Open-Source Contributions**: Individual, verifiable documentation for all **10 submitted pull requests** (`R18-T001` through `R18-T010`, PRs `#83`–`#95`) in [`S-AI-Projects/learning-area`](https://github.com/S-AI-Projects/learning-area).
4. **04 — Selected Technical Projects**: Case studies for **VEDHA** (Personal AI Assistant prototype), **SpringSage** (Academic Team Project — PS 26240), **NEXORA**, and **LLM Pipeline Explorer**.
5. **05 — Education & Achievements**: Verified academic details and technical accomplishments.
6. **06 — Contact**: Direct links to GitHub, LinkedIn, and email.

## Tech Stack

- **React 19** + **Vite**
- **GSAP** + **ScrollTrigger** & **Lenis** (with `prefers-reduced-motion` support)
- **Lucide React** icons
- **Modern CSS** with central design tokens (`src/styles/tokens.css`)

## Architecture

All personal, skill, contribution, project, education, achievement, and contact data is decoupled from UI components inside `src/data/`:

```text
src/
├── animations/useScrollAnimations.js
├── components/{DottedCircleCta,Footer,Navbar,SectionHeader}.jsx
├── data/{achievements,contact,contributions,education,profile,projects,skills}.js
├── sections/{About,Contact,Contributions,Education,Hero,Projects,Skills}Section.jsx
└── styles/{tokens,global}.css
```

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel / GitHub Pages)

- **Vercel**: Connect `https://github.com/giteshpatil23/personal-portfolio` in Vercel; framework preset **Vite**, build command `npm run build`, output directory `dist`.
- **GitHub Pages**: Build with `npm run build` and publish the `dist/` directory.
