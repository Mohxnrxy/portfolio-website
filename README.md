# Personal Portfolio Website

A React and TypeScript portfolio presenting my AI and Data Science background, projects and professional experience.

**Live website:** [mohanraj-dev.vercel.app](https://mohanraj-dev.vercel.app/)

## Implementation

- Vite and React 18 with TypeScript, Tailwind CSS and reusable Radix/shadcn UI components.
- Portfolio page composed of navigation, hero, about, projects, contact and footer sections.
- GSAP animations and a preloader.
- EmailJS contact form; delivery depends on valid EmailJS configuration.
- Floating chat widget with keyword-based replies. It is a rule-based demonstration, not an LLM service.

## Local development

Use Node.js 22, as specified in package.json and .nvmrc.

```bash
git clone https://github.com/Mohxnrxy/portfolio-website.git
cd portfolio-website
npm install
npm run dev
```

## Build and checks

```bash
npm run lint
npm run build
npm run preview
```

## Source layout

| Path | Responsibility |
| --- | --- |
| src/pages/Index.tsx | Portfolio page entry |
| src/components/Portfolio.tsx | Page composition |
| src/components/Projects.tsx | Project presentation |
| src/components/Contact.tsx | Contact form |
| src/components/Chatbot.tsx | Rule-based chat widget |
| public/ | Static assets |
| vercel.json | Deployment and SPA rewrites |

Vercel uses npm install, npm run build and the dist output directory. SPA rewrites support client-side navigation. For a fork, configure your own EmailJS service/template and replace placeholder contact information in the chat widget. Do not embed private credentials in client-side code.

**Author:** [Mohan Raj](https://github.com/Mohxnrxy)
