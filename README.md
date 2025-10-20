# Intoduction

Personal developer portfolio built with Next.js. It showcases selected web applications, project case studies, and contact details to help collaborators, recruiters, and fellow developers quickly evaluate skills and get in touch.

Tagline: Code. Build. Ship.

---

## Features

- Clean, responsive Next.js frontend
- Sections for hero, projects, about, and contact
- Accessible images and fast-loading pages
- Easy to customize and deploy (Vercel recommended)

## Tech stack

- Next.js (React + SSR/SSG)
- TypeScript
- PostCSS (project contains `postcss.config.mjs`) — Tailwind-ready if you choose to enable it

## Project structure

- `src/pages` — Next.js page routes
- `src/components` — Reusable UI components (hero, navbar, projects, contact, footer, etc.)
- `public/images` — Static images and screenshots
- `src/styles` — Global CSS

## Local development (Windows / cmd)

1. Install dependencies

```cmd
npm install
```

2. Run the dev server

```cmd
npm run dev
```

Open http://localhost:3000 in your browser.

## Build

```cmd
npm run build
npm run start
```

## Deployment

Deploy to Vercel for best results. Connect your GitHub repository and enable automatic deploys on push to the main branch.

## Customization

- Update site title, meta description, and favicons in `src/pages/_document.tsx` or in the app head
- Add or remove projects in `src/components/projects.tsx`
- Replace images in `public/images`

## Contributing

This is a personal portfolio — contributions are optional. For fixes or suggestions, open an issue or send a pull request.

## License

This project is open for personal reuse. Add a license file if you want to specify terms (MIT is common for portfolios).

## Contact

Harsh — update `src/components/contact.tsx` with your preferred email and social links.
