# Mohamed Alaa Noureldin — Portfolio

Personal developer portfolio for **Mohamed Alaa Noureldin**, Frontend Engineer specializing in React.js, TypeScript, Next.js, and multi-tenant SaaS applications.

## Features

- **Editorial dark aesthetic:** `#171717` background, `#F5F0E8` primary typography, `#D7FF64` accent, and `#A3A3A3` secondary text, using self-hosted Geist, Geist Mono, and Fraunces fonts.
- **GSAP & Lenis motion:** Katana preloader reveal, SplitText hero typography, scroll-triggered timeline and image parallax, hover project preview reel, and smooth page transitions.
- **Experience & Skills:** Structured career timeline across GoStack, House of eMarketing, SBS Student Activity, Black Horse Courses, and ALT Project Management Company, plus filterable skill categories.
- **Project Case Studies (`/projects/[slug]`):** Separate tracks for **GoStack** (React/TypeScript/Next.js SaaS products) and **House of eMarketing** (WordPress & WooCommerce client websites), with static generation and dynamic Open Graph images.
- **Contact & CV Download:** Direct email/phone/social links, downloadable PDF CV, and a validated contact API route (`/api/contact`) supporting Resend or Gmail SMTP.

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

All variables are optional for local development (contact submissions fall back to `messages.txt` in development):

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | Resend API key (`re_...`) for contact form email delivery |
| `GMAIL_APP_PASSWORD` | Gmail App Password fallback for Nodemailer SMTP |
| `CONTACT_EMAIL` | Destination email (defaults to `site.email` in `src/lib/site.ts`) |
| `NEXT_PUBLIC_SITE_URL` | Canonical deployment URL (e.g. `https://your-domain.vercel.app`) |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics measurement ID |

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm run format` — Format codebase with Prettier

## License

MIT License — see [LICENSE](LICENSE).
