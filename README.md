# KarnatakaGovJobs

A high-performance, SEO-optimized job board built for aggregating government and private sector job notifications in Karnataka. 

## 🛠 Tech Stack

* **Framework:** Next.js 15 (App Router, Server Components)
* **Language:** TypeScript
* **Database & Auth:** Supabase (PostgreSQL)
* **Styling:** CSS Modules (Vanilla CSS, no Tailwind)
* **Icons:** Lucide React
* **Validation:** Zod

## 🏗 Architecture & Data Fetching

This project strictly separates public data fetching from authenticated data fetching to maximize caching and performance.

1. **Public Client (`src/lib/supabase/public.ts`)**
   * Uses `@supabase/supabase-js`.
   * Used on all public-facing pages (`/`, `/jobs/[slug]`, `/search`).
   * Has zero awareness of cookies/headers, allowing Next.js to aggressively statically generate (SSG) and incrementally regenerate (ISR) pages.
   
2. **Authenticated Client (`src/lib/supabase/server.ts`)**
   * Uses `@supabase/ssr`.
   * Specifically used for `/admin` routes and Server Actions.
   * Securely reads/writes Next.js HTTP-only cookies for authentication.

3. **Server Actions (`src/actions/`)**
   * All mutations (like publishing a job) are handled securely via Next.js Server Actions rather than API routes.

## 📁 Project Structure

```text
src/
├── actions/             # Next.js Server Actions (adminActions.ts, authActions.ts)
├── app/                 # Next.js App Router pages & layouts
│   ├── admin/           # Protected admin dashboard and forms
│   ├── jobs/[slug]/     # Dynamic individual job detail pages
│   ├── search/          # Dynamic search route
│   └── ...              # Static category pages (e.g., /karnataka-government-jobs)
├── components/          # Reusable UI components
│   ├── layout/          # Header, Footer
│   └── ui/              # JobRow, EmptyState, etc.
├── lib/                 # Utility functions
│   ├── supabase/        # Supabase client initializers (public vs server)
│   └── validators.ts    # Zod schemas for form validation
└── types/               # TypeScript definitions (database.types.ts)
```

## 🚀 Getting Started

### 1. Environment Variables
Create a `.env.local` file in the root directory and add the following keys. **Never commit this file.**

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🎨 Styling Philosophy
This project uses **CSS Modules** (`*.module.css`) to scope styles locally. Global variables (colors, typography, spacing) are defined in `src/app/globals.css`. 
* We intentionally avoid utility-first frameworks like Tailwind to maintain total control over the bespoke, premium UI.
* All components rely heavily on standard CSS Flexbox and Grid.

## 📈 SEO & Metadata
* **Open Graph Images:** Social preview images are dynamically generated using `next/og` in `opengraph-image.tsx` files.
* **JSON-LD:** Structured data is manually injected into `<script type="application/ld+json">` tags on job detail pages to ensure indexing by Google Jobs.
