# Srishti Sharma — Portfolio

A responsive single-page developer portfolio for Srishti Sharma. Built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

The production build is written to `dist/`.

## Content

All portfolio content is kept in `src/data/`:

- `profile.js` — name, role, bio, location, email, phone, and social links
- `navigation.js` — navigation labels and section links
- `skills.js` — skill groups and technologies
- `experience.js` — internships and work experience
- `projects.js` — projects, filters, tech stacks, and optional links
- `education.js` — education, coursework, and certifications

To add a project link, set `repo` or `demo` in `src/data/projects.js`. Only verified URLs are included; empty links are hidden and the project modal reports that the project is not published yet. Social links live in `profile.js`.

## CV

Replace `public/Srishti-Sharma-CV.pdf` to update the downloadable CV. The filename is referenced in `src/data/profile.js`.

## Contact form

By default, the form validates the fields and opens a prefilled email using the visitor's mail app.

To submit to an API instead, copy `.env.example` to `.env` and set:

```bash
VITE_CONTACT_ENDPOINT=https://your-endpoint.example/contact
```

The endpoint receives a JSON `POST` with `name`, `email`, `subject`, and `message`.

## Project previews

Projects use custom React illustrations by default. To use a screenshot instead, add an image under `public/projects/` and set `image` in the project's data entry.

## Accessibility and themes

- Dark mode is the default; light and dark themes are persisted in local storage.
- Reduced-motion preferences are respected.
- The layout is checked for keyboard navigation, focus states, mobile overflow, and responsive breakpoints.
