# 📥 Install Node.js 20 LTS - Easy Guide

Your current Node.js v24.9.0 is causing the server crash. Let's fix it!

---

## ✅ **Option 1: Using Homebrew (Easiest)**

### Step 1: Check if you have Homebrew
```bash
brew --version
```

**If you see a version number**, you have Homebrew! Continue to Step 2.

**If you get "command not found"**, install Homebrew first:
```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

### Step 2: Uninstall Node.js v24
```bash
brew uninstall node
```

### Step 3: Install Node.js 20 LTS
```bash
brew install node@20
brew link node@20 --force --overwrite
```

### Step 4: Verify
```bash
node --version
# Should show v20.x.x
```

### Step 5: Restart Your Project
```bash
cd "/Users/david/Desktop/match & Player Analytics Dashboard"
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```

**✅ This should work!**

---

## ✅ **Option 2: Using Official Installer**

### Step 1: Download Node.js 20 LTS

1. Open your browser
2. Go to: https://nodejs.org/
3. Click the **"20.x LTS"** button (green, says "Recommended For Most Users")
4. Download the macOS installer (.pkg file)

### Step 2: Install

1. Open the downloaded `.pkg` file
2. Follow the installation wizard
3. Click "Continue" → "Agree" → "Install"
4. Enter your Mac password when prompted
5. Wait for installation to complete

### Step 3: Verify Installation

Open a **NEW Terminal window** (important!) and run:

```bash
node --version
```

You should see `v20.x.x` (not v24)

### Step 4: Restart Your Project

```bash
cd "/Users/david/Desktop/match & Player Analytics Dashboard"
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```

**You should see:**
```
✓ Ready in 3s
○ Local:    http://localhost:3000
```

**Open:** http://localhost:3000 🎉

---

## ✅ **Option 3: Using nvm (Best for Multiple Projects)**

nvm lets you switch between Node.js versions easily.

### Step 1: Install nvm

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
```

### Step 2: Restart Terminal

Close and reopen your Terminal, or run:

```bash
source ~/.zshrc
```

### Step 3: Install Node.js 20

```bash
nvm install 20
nvm use 20
nvm alias default 20
```

### Step 4: Verify

```bash
node --version
# Should show v20.x.x

nvm current
# Should show v20.x.x
```

### Step 5: Restart Your Project

```bash
cd "/Users/david/Desktop/match & Player Analytics Dashboard"
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```

**✅ Server should start!**

---

## 🎯 **After Installing Node.js 20**

Once you've downgraded to Node 20:

1. **Navigate to project:**
   ```bash
   cd "/Users/david/Desktop/match & Player Analytics Dashboard"
   ```

2. **Clean everything:**
   ```bash
   rm -rf node_modules package-lock.json .next
   ```

3. **Reinstall dependencies:**
   ```bash
   npm install
   ```

4. **Start the server:**
   ```bash
   npm run dev
   ```

5. **Open browser:**
   ```
   http://localhost:3000
   ```

**You should see your beautiful dashboard!** 🎉

---

## ❓ **Still Having Issues?**

### Check Node Version Again

```bash
node --version
npm --version
```

Should show:
- Node: v20.x.x
- npm: v10.x.x

### Make Sure You're in the Right Directory

```bash
pwd
```

Should show: `/Users/david/Desktop/match & Player Analytics Dashboard`

### Check if Port 3000 is Busy

```bash
lsof -ti:3000
```

If you see a number, kill it:
```bash
lsof -ti:3000 | xargs kill -9
```

### Try a Fresh Start

```bash
# Kill everything
pkill -f node

# Wait a moment
sleep 2

# Start fresh
npm run dev
```

---

## 🚀 **Why Node.js 20 LTS?**

| Version | Status | Recommendation |
|---------|--------|----------------|
| **Node 20** | ✅ LTS (Long Term Support) | **Use this!** |
| Node 22 | Current | Stable, but newer |
| Node 24 | Experimental | ❌ Too new, has bugs |

**LTS = Long Term Support** = Stable, tested, production-ready

---

## 💡 **Quick Commands Cheat Sheet**

```bash
# Check Node version
node --version

# Navigate to project
cd "/Users/david/Desktop/match & Player Analytics Dashboard"

# Clean install
rm -rf node_modules package-lock.json .next && npm install

# Start server
npm run dev

# Kill port 3000
lsof -ti:3000 | xargs kill -9

# Kill all node processes
pkill -f node
```

---

**Choose one of the 3 options above and let me know how it goes!** 🎯

I recommend **Option 1 (Homebrew)** if you have it, or **Option 2 (Official Installer)** if you don't.

