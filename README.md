# Content Human Origin (CHO)

**Make human quality work visible. Stand out from AI mass production.**

Certification platform for creators who want to distinguish their human-created content from AI-generated mass production.

## 🎯 About the Project

**Content Human Origin** (contenthubhumanorigin.org) is an **independent, transparent non-profit initiative** that provides artists and content creators with a credible badge/label to clearly distinguish their human-created content from AI mass products.

### Mission

🛡️ **Against the "Dead Internet"**: The internet risks being flooded with AI-generated content. We want to counteract this and make genuine human creativity visible.

💎 **Human Work is Valuable**: Your creativity, your expertise, your time – that's valuable, expensive, and worth protecting. **Recognizability is the key.**

### Principles

- 🏛️ **Non-Profit**: We don't want to make money, we want to support artists
- 📊 **Transparent**: All costs and processes are openly visible
- 🔓 **Independent**: No commercial interests, no investors
- 👥 **Community-driven**: The community decides on standards

### The CHO Manifest

- ✅ All rights to the work remain with the artist
- ✅ AI usage is openly and honestly communicated
- ✅ The human remains the main author
- ✅ AI as a tool is allowed (must be declared)
- ✅ Facts and content are checked for quality and truth
- ❌ Fully AI-generated content is not certifiable

## 🚀 Tech Stack

**Modern Full-Stack Next.js Application**

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Database:** SQLite + Prisma ORM
- **Server Actions:** Next.js Server Actions (no separate backend)
- **Internationalization:** next-intl (DE, EN)
- **Payments:** Stripe (planned)

## 📁 Project Structure

```
content-human-origin/
└── client/                    # Full-Stack Next.js App
    ├── src/
    │   ├── app/              # Next.js App Router
    │   │   ├── [locale]/     # Internationalized routes
    │   │   └── api/          # (minimal, using Server Actions instead)
    │   ├── actions/          # Server Actions
    │   ├── components/       # React Components
    │   ├── lib/             # Utilities & Prisma Client
    │   └── types/           # TypeScript types
    ├── prisma/
    │   ├── schema.prisma    # Database schema
    │   └── database/        # SQLite database (gitignored)
    ├── messages/            # i18n translations
    │   ├── de.json
    │   └── en.json
    └── public/              # Static assets
```

## 🛠️ Setup

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. **Clone repository**
```bash
git clone <repository-url>
cd content-human-origin/client
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment**
```bash
cp .env.example .env
# Edit .env if needed (default SQLite config works out of the box)
```

4. **Initialize database**
```bash
npx prisma generate
npx prisma migrate dev --name init
```

### Development

```bash
npm run dev
```

- Application: http://localhost:3000
- Available in German (http://localhost:3000/de) and English (http://localhost:3000/en)

### Build for Production

```bash
npm run build
npm start
```

## ✨ Features

### Current (MVP)

- ✅ Landing page with problem/solution presentation
- ✅ Manifest page
- ✅ Multi-step application form (5 steps)
  - Basic info (artist name, content type)
  - Content & portfolio
  - AI transparency declaration
  - Identity verification
  - Manifest acceptance
- ✅ Internationalization (DE/EN)
- ✅ Legal pages (Privacy, Terms, Impressum)
- ✅ Responsive design

### Planned

- 🔄 User authentication (NextAuth.js)
- 🔄 Admin dashboard for application review
- 🔄 Creator dashboard
- 🔄 Badge generation & embedding
- 🔄 Public creator profiles
- 🔄 Stripe payment integration
- 🔄 Community reporting system

## 🗄️ Database

Uses **SQLite** with **Prisma ORM** for simplicity in development.

Main models:
- `User` - User accounts
- `Application` - Creator applications
- `CreatorProfile` - Public creator profiles (after approval)

To inspect the database:
```bash
npx prisma studio
```

## 🌍 Internationalization

The platform supports German and English.

Translations are located in:
- `messages/de.json` (German)
- `messages/en.json` (English)

Add new translation keys to both files to maintain parity.

## 🔐 Environment Variables

See `.env.example` for required environment variables.

Key variables:
- `DATABASE_URL` - SQLite database path (default: `file:./database/cho.db`)
- `NEXTAUTH_URL` - For future auth implementation
- `NEXTAUTH_SECRET` - For future auth implementation
- Stripe keys - For future payment implementation

## 📝 Development Status

This project is in **early development** (MVP stage).

Current focus:
- ✅ Core application flow
- 🔄 Authentication & authorization
- 🔄 Payment integration
- 🔄 Badge system

## 🤝 Contributing

This is a non-profit, community-driven project. Contributions are welcome!

## 📄 License

MIT

## 📧 Contact

For questions or issues, please open an issue in the repository.

---

**Project started:** October 2025
**Status:** In Development
