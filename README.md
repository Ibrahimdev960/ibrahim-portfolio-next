# Ibrahim Khan — Portfolio

A premium, production-ready personal portfolio for **Ibrahim Khan**, Software Engineer & Full-Stack Developer.

Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Dark "ink & brass" theme, fully responsive, SEO-optimised and accessible.

## Stack

- Next.js 14 · React · TypeScript
- Tailwind CSS (custom token system)
- Framer Motion (reduced-motion aware)
- Local Geist + Google Bricolage Grotesque fonts (self-hosted via `next/font`)
- A validated contact API route (`/api/contact`) with optional email delivery

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

## Editing content

All site content lives in **`src/lib/data.ts`** — profile, skills, projects, experience,
education, services and social links. Every fact is drawn from Ibrahim's CV; nothing is invented.
Update this one file to change any copy, add projects, or fix links.

Project screenshots are in `public/projects/`, the portrait in `public/img/profile.png`,
and the downloadable résumé is `public/Ibrahim-Khan-CV.pdf`.

## Contact form

The form posts to `/api/contact`, which validates input server-side and includes a honeypot
for spam. By default it accepts and logs submissions so the form is fully functional in any
environment. To send real emails, add a free [Resend](https://resend.com) key:

```bash
cp .env.example .env.local
# then set RESEND_API_KEY and CONTACT_TO_EMAIL
```

## Still needed before launch

- **LinkedIn URL** — not present in the CV. Add it to `profile.linkedin` in `src/lib/data.ts`
  and the LinkedIn links will appear automatically in the contact section and footer.

## Deploy

Deploy to [Vercel](https://vercel.com) (zero-config for Next.js). Set the same environment
variables in the Vercel dashboard if you enable email delivery.
