# Modern LMS - Next-Gen Learning Platform

Modern LMS is a premium, feature-rich Learning Management System prototype built with a modern web stack. It focuses on a beautiful user experience, high performance, and scalability.

## Project Overview

- **Purpose:** A prototype for a next-generation learning platform with course discovery, student dashboards, and profile management.
- **Architecture:** Next.js App Router with a sidebar-based layout.
- **Key Features:**
    - **Course Discovery:** Interactive browse page with category filters, search, and pagination.
    - **Authentication:** Integrated with Clerk for secure user management.
    - **Mock Data System:** Deterministic generation of 100+ realistic courses across multiple domains (Web Dev, Design, AI, Mobile).
    - **Responsive Design:** Mobile-first approach with a custom sidebar and adaptive content areas.
    - **Theming:** Full light/dark mode support using `next-themes`.

## Tech Stack

- **Framework:** [Next.js 16.2.6](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Authentication:** [Clerk](https://clerk.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Fonts:** Inter (Sans), Geist Mono

## Getting Started

### Prerequisites
- Node.js 18+
- A Clerk account and API keys (configured via environment variables)

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the application.

### Building for Production
```bash
npm run build
npm run start
```

## Project Structure

- `src/app`: Contains the App Router pages and global layout.
    - `(pages)`: Logical grouping of application routes (browse, dashboard, profile).
    - `layout.tsx`: Root layout with Clerk, Theme, and Sidebar providers.
- `src/components`: Reusable UI components (Sidebar, CourseCard, etc.).
- `src/app/(pages)/browse/courses-data.ts`: Centralized mock data generation for the course catalog.
- `public`: Static assets and icons.

## Development Conventions

- **Component Pattern:** Use `"use client"` for interactive components. Prefer Server Components for data fetching where possible.
- **Styling:** Strictly use Tailwind CSS 4 utility classes. Follow the established color palette (Zinc for neutrals, Blue for primary actions).
- **Icons:** Always use `lucide-react` for consistent iconography.
- **Type Safety:** Maintain strict TypeScript definitions for all data structures (see `Course` interface in `courses-data.ts`).
- **Layout:** The application uses a fixed-width `Sidebar` on the left and a scrollable `flex-1` content area on the right.

## TODO / Roadmap
- [ ] Implement actual backend integration (Supabase or Prisma).
- [ ] Add course video player functionality.
- [ ] Implement checkout flow for premium courses.
- [ ] Add "My Courses" tracking in the dashboard.
