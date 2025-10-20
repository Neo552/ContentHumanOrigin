# Human Origin Content - Technical Documentation

This document provides detailed technical information for AI assistants working on this project.

## Project Overview

**Human Origin Content (HOC)** is a full-stack Next.js application for certifying human-created content in the age of AI mass production. It's a non-profit initiative to help creators distinguish their authentic work from AI-generated content.

## Current Tech Stack (October 2025)

### Frontend & Backend (Unified)
- **Next.js 15.5.6** with App Router
- **React 19.1.0**
- **TypeScript 5**
- **Tailwind CSS 4** for styling

### Data & State Management
- **Prisma 6** as ORM
- **SQLite** as database (development-friendly, no server needed)
- **Next.js Server Actions** for data mutations (no Redux, no separate API)
- Minimal client state with React hooks

### Internationalization
- **next-intl 4.3.12** for i18n (German & English)
- Translation files in `messages/de.json` and `messages/en.json`

### Content Management
- **Markdown-based content system** for manifest and legal pages
- **react-markdown** with **remark-gfm** for parsing
- **gray-matter** for frontmatter support
- Content stored in `content/` folder as `.md` files

### Planned
- **NextAuth.js** for authentication (partially implemented)
- **Stripe** for payments
- **bcryptjs** for password hashing (implemented)

## Architecture Decisions

### Why Full-Stack Next.js (not separate backend)?

**Previous approach (removed):**
- Separate Express.js backend
- Redux for state management
- Axios for API calls
- SQLite in `/server` folder

**Current approach:**
✅ Everything in Next.js (full-stack)
✅ Server Actions instead of REST API
✅ Server Components where possible
✅ Client Components only when needed
✅ SQLite with Prisma (file-based database)

**Benefits:**
- Less complexity
- Type safety end-to-end
- No CORS issues
- Faster development
- Modern React patterns

### Why SQLite (not PostgreSQL)?

For MVP/development simplicity:
- No database server to manage
- File-based database in `prisma/database/`
- Easy to backup and move
- Can migrate to PostgreSQL later if needed

**Trade-off:** Arrays stored as JSON strings (SQLite limitation)

## Project Structure

```
human-origin-content/             # Full-stack Next.js app
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── [locale]/           # Internationalized routes
│   │   │   ├── page.tsx        # Landing page
│   │   │   ├── layout.tsx      # Root layout (no Redux!)
│   │   │   ├── apply/          # Multi-step application
│   │   │   ├── manifest/       # HOC Manifest page
│   │   │   └── legal/          # Privacy, Terms, Impressum
│   │   ├── layout.tsx          # App root
│   │   └── page.tsx            # Root redirect
│   ├── actions/                # Server Actions
│   │   └── application.ts      # Application submission
│   ├── components/
│   │   ├── application/        # Application form (5 steps)
│   │   ├── landing/            # Landing page components
│   │   └── common/             # Navbar, Footer
│   ├── lib/
│   │   ├── prisma.ts          # Prisma client singleton
│   │   └── constants.ts        # Shared constants
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   └── i18n.ts                # next-intl config
├── prisma/
│   ├── schema.prisma          # Database schema
│   ├── migrations/            # Prisma migrations (gitignored)
│   └── database/              # SQLite DB (gitignored)
├── content/                 # Markdown content files
│   ├── manifest/            # Manifest markdown files
│   │   ├── de.md           # German manifest
│   │   └── en.md           # English manifest
│   └── legal/              # Legal pages markdown files
│       ├── privacy-de.md   # German privacy policy
│       ├── privacy-en.md   # English privacy policy
│       ├── terms-de.md     # German terms of service
│       ├── terms-en.md     # English terms of service
│       ├── impressum-de.md # German impressum
│       └── impressum-en.md # English impressum (legal notice)
├── messages/
│   ├── de.json             # German translations
│   └── en.json             # English translations
├── public/                 # Static assets
├── .env                    # Environment variables (gitignored)
├── .env.example            # Environment template
├── package.json
└── next.config.ts
```

## Database Schema

### Models

**User**
```prisma
model User {
  id            String    @id @default(cuid())
  email         String    @unique
  password      String
  emailVerified DateTime?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  application   Application?
}
```

**Application** (Creator submissions)
```prisma
model Application {
  id                   String   @id @default(cuid())
  userId               String   @unique

  // Basic Info
  artistName           String
  contentType          String

  // Content (JSON strings due to SQLite)
  topics               String   // JSON array
  portfolioLinks       String   // JSON array
  contentExamples      String   // JSON array

  // AI Transparency
  aiUsageDescription   String?
  aiTools              String   // JSON array

  // Verification (private)
  realName             String
  verificationProof    String?

  // Manifest
  manifestAccepted     Boolean
  manifestAcceptedAt   DateTime?

  // Admin Review
  status               ApplicationStatus  // PENDING, UNDER_REVIEW, APPROVED, REJECTED
  reviewNotes          String?
  reviewedAt           DateTime?

  createdAt            DateTime  @default(now())
  updatedAt            DateTime  @updatedAt
}
```

**CreatorProfile** (Public profiles after approval)
```prisma
model CreatorProfile {
  id                   String   @id @default(cuid())
  userId               String   @unique

  // Public Info
  artistName           String
  contentType          String
  topics               String   // JSON array
  portfolioLinks       String   // JSON array
  aiUsageDescription   String?
  aiTools              String   // JSON array

  // Badge
  badgeId              String   @unique
  embedCode            String

  verified             Boolean  @default(false)
  verifiedAt           DateTime?

  createdAt            DateTime  @default(now())
  updatedAt            DateTime  @updatedAt
}
```

### Working with JSON Arrays in SQLite

Since SQLite doesn't support native arrays, we store them as JSON strings:

```typescript
// Saving
await prisma.application.create({
  data: {
    topics: JSON.stringify(['Technology', 'Music']),
    portfolioLinks: JSON.stringify(['https://...', 'https://...']),
  }
});

// Reading
const app = await prisma.application.findUnique({...});
const topics = JSON.parse(app.topics) as string[];
```

## Application Flow

### 5-Step Application Form

**Step 1: Basic Info**
- Artist/Creator Name
- Content Type (YouTuber, Author, Podcaster, etc.)

**Step 2: Content & Portfolio**
- Topics/Niches (multi-select from common topics)
- Portfolio Links (dynamic array)
- Content Examples (3-5 best works)

**Step 3: AI Transparency**
- AI Usage Description (free text)
- AI Tools Used (comma-separated)

**Step 4: Verification**
- Real Name (private, for verification)
- Verification Proof (optional link to social media post)

**Step 5: Manifest**
- Display HOC Manifest
- Checkbox for acceptance

### Form Component Structure

`ApplicationForm.tsx` is a client component with:
- Progress indicator (5 circles)
- Step-by-step navigation
- Form state management with `useState`
- Server Action submission
- Error/Success handling

### Server Action

`src/actions/application.ts`:
```typescript
'use server';

export async function submitApplication(formData: ApplicationFormData) {
  // 1. Validate
  // 2. Check for existing application
  // 3. Create in database (with JSON.stringify for arrays)
  // 4. Revalidate paths
  // 5. Return success/error
}
```

## Internationalization (i18n)

### Structure

**Translation Files:**
- `messages/de.json` - German
- `messages/en.json` - English

**URL Structure:**
- `/de` - German homepage
- `/en` - English homepage
- `/de/apply` - German application
- `/en/apply` - English application

### Usage in Components

```typescript
import { useTranslations } from 'next-intl';

const t = useTranslations();
return <h1>{t('landing.hero_title')}</h1>;
```

### Translation Key Structure

```json
{
  "nav": { ... },           // Navigation
  "footer": { ... },        // Footer
  "landing": { ... },       // Landing page
  "application": { ... },   // Application form
  "legal": { ... }          // Legal pages
}
```

### Lists in Translations

Arrays are stored as pipe-separated strings:

```json
{
  "landing": {
    "content_types": "YouTuber|Author|Podcaster|Blogger|Musician",
    "problem_points": "Point 1|Point 2|Point 3"
  }
}
```

Usage:
```typescript
t('landing.content_types').split('|')
```

## Markdown Content Management

### Overview

The manifest and legal pages use a **markdown-based content management system** to allow easy editing of content without touching React components.

### Structure

Content is stored in `content/` folder:

```
content/
├── manifest/
│   ├── de.md          # German manifest
│   └── en.md          # English manifest
└── legal/
    ├── privacy-de.md  # German privacy policy
    ├── privacy-en.md  # English privacy policy
    ├── terms-de.md    # German terms of service
    ├── terms-en.md    # English terms of service
    ├── impressum-de.md # German impressum
    └── impressum-en.md # English impressum
```

### Markdown Parser Utility

`src/lib/markdown.ts`:
```typescript
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export async function getMarkdownContent(folder: string, filename: string) {
  const filePath = path.join(process.cwd(), 'content', folder, `${filename}.md`);

  try {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      frontmatter: data,
      content,
    };
  } catch (error) {
    console.error(`Error reading markdown file: ${filePath}`, error);
    return {
      frontmatter: {},
      content: '',
    };
  }
}
```

### Usage in Pages

Pages are **Server Components** that read markdown files at build/request time:

```typescript
import { getMarkdownContent } from '@/lib/markdown';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default async function ManifestPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { content } = await getMarkdownContent('manifest', locale);

  return (
    <div>
      <article className="prose prose-lg">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {content}
        </ReactMarkdown>
      </article>
    </div>
  );
}
```

### Custom Component Renderers

The manifest page uses custom React components for special markdown elements:

```typescript
<ReactMarkdown
  remarkPlugins={[remarkGfm]}
  components={{
    h2: ({ children, ...props }) => {
      const text = String(children);
      const isPrinciple = /^\d+\./.test(text);

      if (isPrinciple) {
        const number = text.match(/^(\d+)\./)?.[1];
        const title = text.replace(/^\d+\.\s*/, '');

        return (
          <div className="rounded-2xl p-8 shadow-sm border bg-white">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
                {number}
              </div>
              <div className="flex-1">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{title}</h2>
              </div>
            </div>
          </div>
        );
      }
      return <h2 {...props}>{children}</h2>;
    },
    // ... other custom components
  }}
>
  {content}
</ReactMarkdown>
```

### Why Markdown?

**Benefits:**
- ✅ Non-technical users can edit content
- ✅ Content separated from presentation logic
- ✅ Easy version control with git
- ✅ Supports rich formatting (headings, lists, links, etc.)
- ✅ No need to rebuild components for content changes
- ✅ i18n-friendly (separate files per language)

**Trade-offs:**
- ⚠️ Requires Server Components (can't use fs in Client Components)
- ⚠️ No real-time CMS (need to redeploy for changes)

### Adding New Markdown Content

1. Create markdown file in `content/` folder
2. Create page component that uses `getMarkdownContent()`
3. Add custom component renderers if needed
4. Style with Tailwind prose classes

Example:
```bash
# Create content file
echo "# My New Page\n\nContent here..." > content/pages/new-page-en.md

# Create page component
# src/app/[locale]/new-page/page.tsx
```

## Key Features Implemented

### Landing Page
- ✅ Hero with rotating content types
- ✅ Problem section (AI Slop issue)
- ✅ How it works (3 steps)
- ✅ Human work value proposition
- ✅ Final CTA
- ✅ Smooth section scrolling (#how-it-works)

### Manifest Page
- ✅ Markdown-based content system
- ✅ Standalone manifest presentation
- ✅ All 8 HOC principles
- ✅ Custom styled numbered cards for principles
- ✅ Bilingual (German & English)

### Application Flow
- ✅ 6-step multi-step form (with email-first flow)
- ✅ Progress indicator
- ✅ Form validation
- ✅ Server Action submission
- ✅ Success/Error feedback
- ✅ Auto-verification for join flow

### Legal Pages
- ✅ Markdown-based content system
- ✅ Privacy Policy (GDPR-compliant)
- ✅ Terms of Service
- ✅ Impressum (German legal requirement)
- ✅ All pages bilingual (German & English)

## Development Workflow

### Setup New Environment

```bash
git clone <repository-url>
cd human-origin-content
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

### Database Commands

```bash
# Generate Prisma Client
npx prisma generate

# Create migration
npx prisma migrate dev --name description

# Open Prisma Studio (DB GUI)
npx prisma studio

# Reset database
npx prisma migrate reset
```

### Building

```bash
npm run build    # Production build
npm start        # Run production build
```

## Environment Variables

```bash
# Database
DATABASE_URL="file:./database/hoc.db"

# NextAuth (future)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# Stripe (future)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
```

## Removed/Deprecated

### What Was Removed

❌ **Express.js backend** (`/server` folder)
- Had basic boilerplate
- Never actually used
- Replaced by Next.js Server Actions

❌ **Redux Toolkit**
- `@reduxjs/toolkit`
- `react-redux`
- Redux slices (authSlice, userSlice, certificateSlice)
- Unnecessary complexity for this app

❌ **Axios**
- Replaced by native `fetch` and Server Actions

❌ **Separate API Routes**
- `/api/applications` route removed
- Using Server Actions instead

### Why Removed?

1. **Simpler architecture** - One codebase instead of two
2. **Modern React patterns** - Server Components + Server Actions
3. **Type safety** - End-to-end TypeScript without API contracts
4. **Less boilerplate** - No Redux setup, no API layer
5. **Better DX** - Faster iteration, less context switching

## Common Tasks

### Add a New Translation

1. Add key to `messages/de.json`
2. Add same key to `messages/en.json`
3. Use in component: `t('section.key')`

### Create a New Page

1. Create `src/app/[locale]/new-page/page.tsx`
2. Add translations
3. Add navigation link (if needed)

### Add a Server Action

1. Create function in `src/actions/` with `'use server'`
2. Import and call from client component
3. Handle success/error states

### Modify Database Schema

1. Edit `prisma/schema.prisma`
2. Run `npx prisma migrate dev --name change_description`
3. Prisma Client regenerates automatically
4. Update TypeScript types if needed

## Next Steps / TODO

### Authentication
- [ ] Implement NextAuth.js
- [ ] Email/password login
- [ ] Email verification
- [ ] Protected routes

### Admin Dashboard
- [ ] Review applications
- [ ] Approve/reject creators
- [ ] Manage users
- [ ] View statistics

### Creator Dashboard
- [ ] View application status
- [ ] Download badge
- [ ] Manage profile
- [ ] View analytics

### Badge System
- [ ] Generate unique badge IDs
- [ ] Create embed code
- [ ] Public verification page
- [ ] Badge customization

### Payments
- [ ] Stripe integration
- [ ] Subscription management
- [ ] Invoicing
- [ ] Webhooks

### Community Features
- [ ] Reporting system
- [ ] Community moderation
- [ ] Discord/Reddit integration

## Coding Conventions

### File Naming
- Components: PascalCase (`ApplicationForm.tsx`)
- Pages: lowercase (`page.tsx`, `layout.tsx`)
- Actions: camelCase (`application.ts`)
- Types: PascalCase (`index.ts` with PascalCase exports)

### Component Structure
```typescript
'use client'; // Only if needed

import { ... } from '...';

// Types at top
interface Props {
  ...
}

// Component
export default function ComponentName({ props }: Props) {
  // Hooks
  const t = useTranslations();
  const [state, setState] = useState();

  // Handlers
  const handleClick = () => { ... };

  // Render
  return ( ... );
}
```

### Styling
- Tailwind utility classes
- No custom CSS files
- Responsive: mobile-first with `md:`, `lg:` breakpoints

## Important Notes

### For AI Assistants Working on This Project

1. **No Redux** - Use React hooks for client state
2. **No separate backend** - Use Server Actions
3. **Arrays in DB** - Use JSON.stringify/parse for SQLite
4. **i18n** - Always update both de.json and en.json
5. **Build before commit** - Always run `npm run build` to catch errors
6. **Type safety** - Leverage TypeScript, avoid `any`

### Common Gotchas

- **SQLite arrays**: Must use JSON strings, not Prisma's `String[]`
- **Server vs Client**: Be mindful of `'use client'` directive
- **Translations**: Pipe-separated strings for lists
- **Locale in URLs**: Always use `/${currentLocale}/path`

## Git & Deployment

### .gitignore Highlights
```
# Build
.next/
out/

# Database
*.db
prisma/database/
prisma/migrations/

# Environment
.env
.env.local
```

### Deployment Checklist
- [ ] Set environment variables
- [ ] Run migrations: `npx prisma migrate deploy`
- [ ] Build: `npm run build`
- [ ] Set up database (SQLite or migrate to PostgreSQL)

---

**Last Updated:** October 2025
**Status:** MVP Development
**Stack:** Next.js 15 + Prisma + SQLite + next-intl
