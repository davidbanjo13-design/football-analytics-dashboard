# 🚀 QUICK START GUIDE
## Match & Player Analytics Dashboard

Welcome! This guide will help you get up and running with your football analytics dashboard.

---

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [What's Been Set Up](#whats-been-set-up)
3. [Getting Started](#getting-started)
4. [Project Structure](#project-structure)
5. [Development Workflow](#development-workflow)
6. [Next Steps (Phase 2)](#next-steps-phase-2)
7. [Common Commands](#common-commands)
8. [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

A modern, responsive football analytics dashboard that allows you to:
- Upload and manage match data (CSV/JSON)
- Visualize performance metrics with beautiful charts
- Compare players side-by-side
- Generate downloadable reports (PDF/CSV)
- Access data on any device (mobile-first design)

**Tech Stack:**
- **Frontend:** Next.js 15 (React) with TypeScript
- **Styling:** Tailwind CSS + Framer Motion (animations)
- **Charts:** Recharts
- **Backend:** Supabase (Database + Auth + Storage)
- **Hosting:** Vercel (coming soon)

---

## ✅ What's Been Set Up (Phase 1 Complete!)

### 1. **Project Structure** ✓
- Next.js 15 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- Modern folder structure in `src/`

### 2. **Core Pages** ✓
- **Home Page** (`/`) - Beautiful landing page with feature overview
- **Dashboard** (`/dashboard`) - Main analytics hub with tabs
- **Login Page** (`/auth/login`) - User authentication
- **Sign Up Page** (`/auth/signup`) - User registration

### 3. **Dependencies Installed** ✓
```json
- react & react-dom (UI framework)
- next (React framework)
- @supabase/supabase-js (backend services)
- recharts (data visualization)
- framer-motion (smooth animations)
- papaparse (CSV parsing)
- jspdf & jspdf-autotable (PDF generation)
- lucide-react (beautiful icons)
- tailwindcss (styling)
```

### 4. **Sample Data** ✓
Located in `sample-data/`:
- `matches.csv` - 8 Premier League matches
- `player_stats.csv` - 30+ player performance records
- `team_stats.csv` - Team-level statistics

### 5. **Beautiful UI Design** ✓
- Gradient backgrounds (blue/slate theme)
- Glass-morphism effects (backdrop blur)
- Smooth animations and transitions
- Fully responsive (mobile-first)
- Professional sports aesthetic

---

## 🏁 Getting Started

### Step 1: Start the Development Server

Open your terminal and run:

```bash
cd "/Users/david/Desktop/match & Player Analytics Dashboard"
npm run dev
```

**Note:** If you see a network interface error, see `NODE_FIX.md` for solutions. The app includes a workaround script, so `npm run dev` should work!

### Step 2: Open in Browser

Visit: **http://localhost:3000**

You should see the beautiful landing page!

### Step 3: Explore the Pages

- **Home** → http://localhost:3000
- **Dashboard** → http://localhost:3000/dashboard
- **Login** → http://localhost:3000/auth/login
- **Sign Up** → http://localhost:3000/auth/signup

---

## 📁 Project Structure

```
match & Player Analytics Dashboard/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── auth/              # Authentication pages
│   │   │   ├── login/         # Login page
│   │   │   └── signup/        # Sign up page
│   │   ├── dashboard/         # Main dashboard
│   │   │   └── page.tsx       # Dashboard UI
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   │
│   ├── components/            # Reusable components (coming soon)
│   ├── lib/                   # Utility functions (coming soon)
│   └── types/                 # TypeScript types (coming soon)
│
├── sample-data/               # Test data
│   ├── matches.csv
│   ├── player_stats.csv
│   └── team_stats.csv
│
├── public/                    # Static assets
├── package.json               # Dependencies
├── tsconfig.json             # TypeScript config
├── tailwind.config.ts        # Tailwind config
├── next.config.js            # Next.js config
└── QUICK_START.md            # This file!
```

---

## 🔄 Development Workflow

### Making Changes

1. **Edit files** in `src/app/` or `src/components/`
2. **Save** → Changes appear automatically (hot reload)
3. **Check browser** → No need to refresh!

### Adding New Pages

Create a new folder in `src/app/`:
```
src/app/new-page/page.tsx
```

Next.js automatically creates the route: `/new-page`

### Styling with Tailwind

Use Tailwind classes directly in JSX:
```tsx
<div className="bg-blue-500 text-white p-4 rounded-lg">
  Hello World
</div>
```

**Custom Colors:**
- `bg-primary-500` → Blue shades
- `bg-accent-500` → Green shades
- `text-white`, `text-blue-200`, etc.

---

## 🎯 Next Steps (Phase 2)

Once you confirm Phase 1 looks good, we'll implement:

### 1. **Supabase Setup** 🔐
- Create database tables
- Set up authentication
- Configure file storage
- Connect to your dashboard

### 2. **Data Upload Feature** 📤
- Drag-and-drop file upload
- CSV/JSON parsing
- Data validation
- Store in Supabase

### 3. **Charts & Visualizations** 📊
- Bar charts for goals/assists
- Line charts for trends
- Pie charts for possession
- Interactive filters

### 4. **Player Comparison** 👥
- Select multiple players
- Side-by-side metrics
- Visual comparison charts

### 5. **Report Generation** 📄
- PDF export with jsPDF
- CSV downloads
- Customizable templates

---

## 💻 Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter (check code quality)
npm run lint

# Install new packages
npm install package-name
```

---

## 🐛 Troubleshooting

### macOS Network Interface Error?
If you see `uv_interface_addresses` error on macOS, **you can ignore it!** The server still works.

**Option 1: Use the helper script**
```bash
./start-dev.sh
```

**Option 2: Set environment variable**
```bash
HOSTNAME=localhost npm run dev
```

**Option 3: Just ignore the error** - The server runs fine at http://localhost:3000

### Port 3000 Already in Use?
```bash
# Find and kill the process
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- -p 3001
```

### Styling Not Working?
- Make sure Tailwind classes are spelled correctly
- Check `tailwind.config.ts` includes your file paths
- Restart dev server: `Ctrl+C` then `npm run dev`

### TypeScript Errors?
- Most errors are helpful! Read the message
- Ask for help if you're stuck
- Can temporarily ignore with `// @ts-ignore` (not recommended)

### Module Not Found?
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Changes Not Showing?
- Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
- Clear Next.js cache: Delete `.next` folder and restart

---

## 🎨 Design System

### Colors
- **Primary (Blue):** Navigation, buttons, highlights
- **Accent (Green):** Success, CTA buttons, positive metrics
- **Background:** Dark gradients (slate-900, blue-900)
- **Text:** White, blue-200 for secondary

### Typography
- Font: Inter (Google Fonts)
- Headings: Bold, large sizes
- Body: Regular weight

### Spacing
- Padding: `p-4`, `p-6`, `p-8`
- Margins: `mb-4`, `mt-6`, etc.
- Gaps: `gap-4`, `gap-6`

---

## 📚 Learn More

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Supabase](https://supabase.com/docs)
- [Recharts](https://recharts.org/)
- [Framer Motion](https://www.framer.com/motion/)

### Helpful Resources
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [CSS Tricks](https://css-tricks.com/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## 🚀 Ready to Continue?

**Phase 1 is complete!** 🎉

Test the app by running `npm run dev` and exploring:
1. ✅ Landing page at `/`
2. ✅ Dashboard at `/dashboard`
3. ✅ Login/Signup pages at `/auth/login` and `/auth/signup`

Once you confirm everything looks good and works well, **let me know** and we'll move to **Phase 2: Supabase Integration & Authentication**!

---

## 💡 Tips for Beginners

1. **Take it slow** - Don't rush, understand each piece
2. **Experiment** - Change colors, text, layouts
3. **Read error messages** - They usually tell you what's wrong
4. **Google is your friend** - Search for specific errors
5. **Ask questions** - No question is too small!
6. **Save often** - Git commit regularly (we'll set this up)

---

## ✨ What Makes This Project Special

✅ **Modern Stack** - Latest Next.js, React 18, TypeScript
✅ **Beautiful UI** - Professional design out of the box
✅ **Mobile-First** - Works perfectly on phones
✅ **Type-Safe** - TypeScript prevents bugs
✅ **Fast** - Next.js optimization & caching
✅ **Scalable** - Easy to add features
✅ **Well-Documented** - Clear code comments

---

**Happy Coding! ⚽📊**

*Need help? Just ask! I'm here to guide you through each step.*

