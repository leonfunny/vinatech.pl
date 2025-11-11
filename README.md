# Bottu.ai / Zentre.ai Website

AI & Automation platform website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🌍 **Multi-language support** (6 languages: Vietnamese, Polish, English, Czech, German, French)
- 🎨 **Modern UI** with Tailwind CSS
- 📱 **Fully responsive** design
- 🚀 **Fast & optimized** with Next.js 14 App Router
- 🤖 **Contact form** with Email & Telegram Bot integration
- 📊 **SEO optimized** with metadata and structured data

## Pages

1. Home (`/`)
2. Solutions (`/solutions`)
3. Facebook AI Ads (`/facebook-ai`)
4. Case Studies (`/case-studies`)
5. Technology (`/technology`)
6. About Us (`/about`)
7. Blog (`/blog`)
8. Contact (`/contact`)
9. Privacy Policy (`/privacy`)
10. Terms of Service (`/terms`)
11. 404 Error Page

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **i18n:** next-intl
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod
- **Email:** Nodemailer
- **Deployment:** Vercel / VPS with Node.js

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository
```bash
cd bottu-website
```

2. Install dependencies
```bash
npm install
```

3. Create `.env.local` file
```bash
cp .env.example .env.local
```

4. Configure environment variables in `.env.local`

5. Run development server
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

See `.env.example` for all available configuration options.

### Required

- `NEXT_PUBLIC_SITE_URL` - Your website URL

### Optional (Contact Form)

- `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` - Email configuration
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` - Telegram Bot for notifications
- `NEXT_PUBLIC_GA_ID` - Google Analytics tracking ID

## Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables
4. Deploy

## Project Structure

```
bottu-website/
├── app/
│   ├── [locale]/          # Internationalized pages
│   │   ├── page.tsx       # Home
│   │   ├── solutions/
│   │   ├── facebook-ai/
│   │   ├── case-studies/
│   │   ├── technology/
│   │   ├── about/
│   │   ├── blog/
│   │   ├── contact/
│   │   ├── privacy/
│   │   └── terms/
│   ├── api/               # API routes
│   │   └── contact/
│   └── globals.css
├── components/
│   ├── ui/                # Reusable UI components
│   ├── sections/          # Page sections
│   └── layout/            # Layout components
├── lib/                   # Utilities
├── messages/              # i18n translations
│   ├── vi.json
│   ├── pl.json
│   ├── en.json
│   ├── cs.json
│   ├── de.json
│   └── fr.json
├── public/                # Static assets
├── middleware.ts          # i18n routing
└── next.config.js
```

## License

Proprietary - © 2025 Bottu.ai / Zentre.ai

## Support

- Email: hello@bottu.ai
- Telegram: @bottu_ai
- Website: https://bottu.ai
