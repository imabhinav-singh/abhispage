# Abhinav Singh — Portfolio

Personal portfolio site, built to showcase frontend engineering work and take on
freelance projects.

**Live site:** _add your deployed URL here_

## Stack

- React 18 + TypeScript
- Vite
- CSS Modules
- No external UI libraries — every component, layout, and animation is hand-built

## Structure

```
src/
  components/   One component + co-located CSS Module per section (Nav, Hero, Experience, Projects, Skills, Education, Footer)
  data/         Resume content as typed data (portfolio.ts) — edit this file to update the site's copy
  hooks/        useReveal (scroll-in animation), useCountUp (animated stat counters)
  types/        Shared TypeScript interfaces for all content
```

Content lives entirely in `src/data/portfolio.ts`, separate from presentation — updating
experience, projects, or skills means editing one typed data file, not hunting through JSX.

## Running locally

```bash
npm install
npm run dev       # start dev server
npm run build     # type-check + production build to dist/
npm run preview   # preview the production build locally
```

## Deployment

Connected to Netlify via `netlify.toml` (build command `npm run build`, publish directory
`dist`) — pushing to the main branch triggers an automatic rebuild and deploy.
