# ⚽ Match & Player Analytics Dashboard

> A professional football analytics platform for managers, coaches, and analysts. Built with Next.js, TypeScript, Supabase, and Recharts.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-15.0-black.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

---

## 🎯 **Features**

### ✅ **Core Functionality**
- 🔐 **User Authentication** - Secure login/signup with Supabase
- 📊 **Interactive Dashboard** - Real-time match and player statistics
- 📈 **Advanced Analytics** - Beautiful charts (Pie, Line, Bar) with Recharts
- 📤 **Data Upload** - CSV file upload for matches and players
- 📥 **CSV Export** - Download your data as CSV files for external analysis
- 👥 **Player Management** - Track player profiles, positions, and status
- ⚽ **Match History** - Complete match records with results and details

### 🎨 **Design**
- 🌐 **Modern UI** - Glass-morphism design with gradients
- 📱 **Fully Responsive** - Mobile-first approach
- ✨ **Smooth Animations** - Framer Motion transitions
- 🎯 **Intuitive Navigation** - Easy-to-use interface

### 📊 **Analytics & Visualizations**
- 🥧 **Results Distribution** - Pie chart for Win/Loss/Draw breakdown
- 📈 **Goals Trend** - Line chart tracking goals scored vs conceded
- 📊 **Monthly Performance** - Bar chart comparing monthly results
- 📋 **Key Metrics** - Total goals, win rate, goal difference, averages

---

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js 18+ (v20 recommended to avoid macOS issues)
- npm or yarn
- Supabase account (free tier works!)

### **1. Clone & Install**
```bash
cd "match & Player Analytics Dashboard"
npm install
```

### **2. Set Up Supabase**
1. Create a new project at [supabase.com](https://supabase.com)
2. Run the SQL setup script from `SUPABASE_SQL_SETUP.sql` in your Supabase SQL Editor
3. Set up storage bucket named `match-data` with public access

### **3. Environment Variables**
Create `.env.local` in the project root:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### **4. Run Development Server**
```bash
npm run dev
```

Visit `http://localhost:3000` 🎉

---

## 📖 **Usage Guide**

### **Getting Started**
1. **Sign Up** - Create an account at `/auth/signup`
2. **Upload Data** - Go to Upload page and import CSV files
3. **View Dashboard** - See your statistics and recent matches
4. **Explore Analytics** - Click "View Analytics" for interactive charts

### **Sample Data**
Sample CSV files are provided in `sample-data/`:
- `matches-formatted.csv` - 15 sample matches
- `players-formatted.csv` - 15 sample players

Upload these to see the dashboard in action!

---

## 🏗️ **Tech Stack**

### **Frontend**
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Recharts** - Interactive data visualizations
- **Lucide React** - Beautiful icons

### **Backend & Database**
- **Supabase** - PostgreSQL database, authentication, and storage
- **Row Level Security (RLS)** - Secure data access per user

### **Development**
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Papaparse** - CSV parsing

---

## 📁 **Project Structure**

```
match & Player Analytics Dashboard/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── page.tsx           # Landing page
│   │   ├── layout.tsx         # Root layout
│   │   ├── globals.css        # Global styles
│   │   ├── auth/              # Authentication pages
│   │   │   ├── login/
│   │   │   └── signup/
│   │   └── dashboard/         # Protected dashboard
│   │       ├── page.tsx       # Main dashboard
│   │       ├── upload/        # Data upload
│   │       └── analytics/     # Analytics charts
│   ├── components/            # React components
│   │   └── ProtectedRoute.tsx
│   ├── contexts/              # React contexts
│   │   └── AuthContext.tsx
│   └── lib/                   # Utilities
│       ├── supabase.ts        # Supabase client
│       ├── auth.ts            # Auth helpers
│       ├── database.ts        # Database API
│       └── csvParser.ts       # CSV utilities
├── sample-data/               # Sample CSV files
├── public/                    # Static assets
├── node-patch.js             # Node.js v24 macOS fix
└── package.json              # Dependencies
```

---

## 🎨 **Screenshots**

### Landing Page
Beautiful hero section with features grid and modern design.

### Dashboard
Real-time statistics with match history and player roster.

### Analytics Page
Interactive charts with hover tooltips and smooth animations.

### Upload Page
Drag-and-drop CSV upload with file validation.

---

## 🔐 **Database Schema**

### **Tables**
- `matches` - Match records with scores and details
- `players` - Player profiles and information
- `player_stats` - Individual player statistics per match

All tables have Row Level Security (RLS) enabled for user data isolation.

---

## 🐛 **Troubleshooting**

### **Port Already in Use**
```bash
# Kill existing Node processes
pkill -9 node
npm run dev
```

### **Node.js v24 macOS Error**
```bash
# Use Node.js v20 (recommended)
nvm install 20
nvm use 20
```
Or use the included `node-patch.js` (already configured in `package.json`).

### **"No Data Yet" on Dashboard**
Upload sample CSV files from `sample-data/` folder to populate your dashboard.

### **Browser Cache Issues**
Hard refresh: `Cmd + Shift + R` (Mac) or `Ctrl + Shift + R` (Windows)

---

## 📚 **Documentation**

Detailed guides available:
- `QUICK_START.md` - Complete setup instructions
- `SUPABASE_SQL_SETUP.sql` - Database setup script
- `UPLOAD_SAMPLE_DATA_GUIDE.md` - Data upload tutorial
- `PHASE_5_COMPLETE.md` - Analytics features documentation
- `NODE_FIX.md` - Node.js troubleshooting

---

## 🚀 **Deployment**

### **Vercel (Recommended)**
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Deploy! 🎉

### **Other Platforms**
Compatible with any platform supporting Next.js:
- Netlify
- Railway
- AWS Amplify
- DigitalOcean App Platform

---

## 🎯 **Roadmap**

### **Completed** ✅
- [x] User authentication
- [x] Dashboard with statistics
- [x] Data upload (CSV)
- [x] Data export (CSV)
- [x] Match history
- [x] Player profiles
- [x] Interactive analytics charts
- [x] Responsive design
- [x] Row Level Security

### **Future Enhancements** 🔮
- [ ] PDF report generation
- [ ] Player comparison tool
- [ ] Advanced filtering & search
- [ ] Team formation analysis
- [ ] Real-time match tracking
- [ ] Mobile app (React Native)
- [ ] API endpoints
- [ ] Batch export as ZIP

---

## 🤝 **Contributing**

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

---

## 📄 **License**

MIT License - feel free to use this project for personal or commercial purposes.

---

## 👨‍💻 **Author**

**Website by [DBinnovates](https://dbinnovates.com)**

Built with Next.js & Supabase

---

## 🙏 **Acknowledgments**

- **Next.js Team** - Amazing React framework
- **Supabase Team** - Excellent backend solution
- **Recharts Team** - Beautiful chart library
- **Tailwind CSS** - Fantastic utility-first CSS
- **Framer Motion** - Smooth animation library

---

## 📞 **Support**

For issues or questions:
1. Check the `TROUBLESHOOTING` section above
2. Review documentation files
3. Check Supabase logs
4. Open an issue on GitHub

---

## ⭐ **Star This Project**

If you found this helpful, please give it a star! ⭐

---

**Happy Analyzing! ⚽📊🎯**
