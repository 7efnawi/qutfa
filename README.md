# Qutfa

<p align="center">
  <strong>An AI-powered, Apple Liquid Glass themed code snippet manager.</strong><br>
  Built with Next.js 16, Supabase, and Gemini AI.
</p>

---

## ✨ Overview

Qutfa (قُطفة — "a snippet, a picked piece") is a professional-grade code management tool designed for developers who value aesthetic precision and productivity. It combines the power of **Google Gemini AI** for automatic code analysis with a unique **"Apple Liquid Glass"** design system (visionOS inspired) to provide a sheer, minimalist, and high-performance environment for your code snippets.

## 🚀 Core Features

- **Gemini AI Integration**: Automatically detects programming languages, generates descriptive titles, writes concise summaries, and suggests relevant tags for every snippet.
- **Apple Liquid Glass UI**: A custom-built design system featuring ultra-sheer blurs (`backdrop-blur-3xl`), crisp micro-borders, and fluid, responsive grids.
- **Supabase Powered**:
  - **Secure Auth**: Robust authentication and user state management.
  - **Storage**: User profile avatars with integrated cropping (`react-easy-crop`).
  - **RLS**: Strict Row Level Security ensuring your data remains private.
- **Organization & Search**:
  - **Collections**: Group snippets into custom folders/collections.
  - **Favorites**: Star your most-used snippets for quick access.
  - **Smart Search**: Search by title, language, or tags.
- **Collaboration**: Public sharing functionality with unique share IDs.
- **Data Portability**: Full JSON export capability for local backups of your snippets and collections.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Runtime**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Backend & Auth**: [Supabase](https://supabase.com/) (PostgreSQL, Auth, Storage)
- **AI Engine**: [Google Gemini AI](https://ai.google.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 📦 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/7efnawi/qutfa.git
cd qutfa
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the project root and fill in your credentials (see `.env.example` for details):

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
GOOGLE_GEMINI_API_KEY=your-gemini-api-key
```

### 4. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🗄️ Database Schema & Security

The project uses a structured PostgreSQL schema in Supabase with three primary tables:

1.  **`profiles`**: Stores user-specific settings and metadata (avatars, full names).
2.  **`snippets`**: The core data store for code content, AI analysis results, and metadata.
3.  **`collections`**: Maintains the folder structure for snippet organization.

### Security (RLS)
All tables are protected by **Row Level Security (RLS)**. Users can only read, write, and delete their own data. Public sharing is handled via a dedicated `is_public` flag and shared UUIDs, maintaining a strict balance between privacy and collaboration.

---

<p align="center">
  <em>Qutfa — قُطفة</em>
</p>
