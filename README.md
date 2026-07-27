# Lumina Academy — Next.js Website

This project was generated from a set of Stitch-exported static HTML mockups
(Homepage, Programs, Gallery, Login/Signup, Notifications, Video Library, Blog,
Book Your Seat, Contact Us) and rebuilt as a real **Next.js 14 (App Router)**
application with working client-side routing, a shared Tailwind design system,
and the original micro-interactions reimplemented in React.

## Requirements

- Node.js 18.18+ (Node 20 LTS recommended)
- npm 9+

## Getting started

1. Unzip the project and open the folder in VS Code.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the dev server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Routes

| Page                  | Route             |
| ---------------------- | ------------------ |
| Home                    | `/`                 |
| Programs                | `/programs`         |
| Gallery & Success Stories | `/gallery`        |
| Login / Sign Up         | `/login`            |
| Notifications            | `/notifications`    |
| Video Library            | `/video-library`    |
| Blog                     | `/blog`             |
| Book Your Seat           | `/book-seat`        |
| Contact Us                | `/contact`          |

Navigation links in each page's header/footer use Next.js `<Link>` components,
so moving between pages is instant, client-side navigation — no full page reloads.

## Project structure

```
lumina-academy/
├── app/
│   ├── layout.jsx          # Root layout (fonts, global styles, <html>/<body>)
│   ├── globals.css         # Tailwind directives + shared custom CSS (glass cards, gradients, animations, etc.)
│   ├── page.jsx             # Home
│   ├── programs/page.jsx
│   ├── gallery/page.jsx
│   ├── login/page.jsx
│   ├── notifications/page.jsx
│   ├── video-library/page.jsx
│   ├── blog/page.jsx
│   ├── book-seat/page.jsx
│   └── contact/page.jsx
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Notes on the conversion

- All 9 pages shared the same Material Design–style color palette, spacing
  scale, and font tokens (defined per-page in the original HTML via inline
  Tailwind config). These were merged into a single `tailwind.config.js` so
  every page has access to the full design system (`bg-surface-container`,
  `text-primary`, `font-display-lg`, etc.).
- Each page's small vanilla-JS interactions (accordion on Contact, tab
  switching on Login/Signup, seat selection on Book Your Seat, testimonial
  carousel on Gallery, notification filtering/dismissal, horizontal scroll on
  Video Library, hover glow on Home/Programs) were rewritten as React
  `useEffect` hooks inside client components (`"use client"`), preserving the
  original look and feel.
- Images are loaded directly from their original hosted URLs
  (`lh3.googleusercontent.com`), which is already allow-listed in
  `next.config.js`. Swap in your own images/CDN whenever you're ready.
- This was scaffolded quickly from static mockups — you may want to add real
  form handling (the email/contact/booking forms currently don't submit
  anywhere), authentication for the Login/Signup page, and a CMS or database
  for Blog/Programs/Gallery content.

## Build for production

```bash
npm run build
npm start
```
