# AI Context & Governance Manifesto

This document serves as the primary source of truth for all AI agents interacting with the **Qutfa** (قُطفة) codebase. Adherence to the following rules is mandatory to maintain architectural integrity and design consistency.

---

## 🏗️ System Architecture & Patterns

- **Framework**: Strictly uses the **Next.js App Router** paradigm.
- **Data Mutations**: ALL database modifications (INSERTs, UPDATEs, DELETEs) MUST be performed via **Server Actions** located in `/app/actions/`. 
  - Client components must call these actions using React's `startTransition` or directly if no state orchestration is required.
  - DO NOT use client-side Supabase calls for mutations.
- **Authentication**: **Supabase SSR** is the standard. Middleware (`middleware.ts`) must be maintained to protect the `/dashboard` route group and handle session refresh.
- **Data Fetching**: Prefer Server Components for initial data fetching to optimize performance and SEO.

## 💎 The "Apple Liquid Glass" Design Manifesto

Qutfa is built on a strict visionOS-inspired aesthetic. Deviating from these principles is considered a breaking change.

- **Typography & Effects**:
  - **FORBIDDEN**: `text-shadow`, `drop-shadow` on text, or glowing text gradients (`bg-clip-text text-transparent`). 
  - **Standard**: Use pure `text-white` or `text-white/70` (muted).
  - **Rendering**: Always use `antialiased` and `tracking-tight` for a premium system feel.
- **Layout & Constraints**:
  - **FORBIDDEN**: Hardcoded width constraints on cards or main containers (e.g., `w-80`, `w-96`, `max-w-md`). 
  - **Standard**: Use fluid responsive grids (e.g., `grid-cols-1 xl:grid-cols-2`) and `w-full`. The interface must breathe and fill the viewport on large displays.
- **Glassmorphism Specification**:
  - All cards and panels MUST use the standard glass class: `bg-white/[0.03] backdrop-blur-3xl border border-white/[0.08] rounded-3xl`.
  - Background panels should be ultra-sheer to allow the `LiquidBackground` to pulse through.

## 🗄️ Database & MCP Governance

- **Schema Modifications**: Any DDL operations or schema changes MUST be executed via the **Supabase MCP Tool** directly.
- **Schema Refresh**: After any DDL change, you MUST execute `NOTIFY pgrst, reload schema;` via SQL to ensure the PostgREST API recognizes the changes immediately.
- **Registry**:
  - `profiles`: User identity and settings.
  - `snippets`: Core snippet content and AI-generated metadata.
  - `collections`: User-defined folders.
  - `avatars` (Storage): Public bucket for profile images.

## 🧩 Component Standards

- **Icons**: Strictly use `lucide-react`. Every interactive icon button MUST have a descriptive `aria-label` for screen reader accessibility.
- **Branding**: Use the `<Logo />` component (`components/Logo.tsx`) for all brand references. Do NOT hardcode the brand name as a string.
- **Modals & Overlays**:
  - High-z-index components (Modals, Popovers) must use `fixed inset-0 z-[100]` to ensure they clear deeply nested DOM structures.
  - Use `framer-motion` for all transitions to maintain the "liquid" feel of the UI.
- **Code Highlighting**: Use the `<CodeBlock />` component which wraps `prismjs`. 

---

**Note to Agent**: Before implementing a feature, verify if a Server Action or a Tailwind utility exists that matches these requirements. If you find existing code that violates the Manifesto, your first priority is to bring it into compliance.
