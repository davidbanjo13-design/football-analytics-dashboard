# 🔧 Node.js v24 + macOS Fix

## The Problem

You're seeing this error when trying to run the dev server:

```
NodeError [SystemError]: A system error occurred: uv_interface_addresses 
returned Unknown system error 1 (Unknown system error 1)
```

**This is a known bug with Node.js v24 on macOS.** The error happens when Next.js tries to detect network interfaces.

---

## ✅ Solution 1: Use Our Workaround Script (Quick Fix)

I've created a patched script that works around this bug:

```bash
npm run dev
```

This now uses `run-dev.js` which patches the network detection before starting Next.js.

---

## ✅ Solution 2: Downgrade to Node.js LTS (Recommended for Long-term)

**Node.js v24 is very new and has bugs.** For stable development, use an LTS version:

### Check Your Current Version
```bash
node --version
```

If you see `v24.x.x`, consider downgrading to v20 (LTS):

### Option A: Using nvm (Node Version Manager)

**Install nvm** (if you don't have it):
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

**Install and use Node.js 20 LTS:**
```bash
nvm install 20
nvm use 20
nvm alias default 20
```

**Verify:**
```bash
node --version  # Should show v20.x.x
```

**Then run the project:**
```bash
cd "/Users/david/Desktop/match & Player Analytics Dashboard"
npm install  # Reinstall with correct Node version
npm run dev
```

### Option B: Download from nodejs.org

1. Go to [nodejs.org](https://nodejs.org/)
2. Download **v20.x LTS** (Long Term Support)
3. Install it
4. Restart your terminal
5. Run `node --version` to verify
6. Reinstall dependencies: `npm install`
7. Start the server: `npm run dev`

---

## ✅ Solution 3: Force Localhost Only

If you want to keep Node.js v24, the workaround script should work. But if it doesn't:

```bash
# Kill any running processes
pkill -f "next dev"

# Start with explicit localhost
npx next dev --hostname 127.0.0.1 --port 3000
```

---

## 🧪 Testing the Fix

Once you run `npm run dev` successfully, you should see:

```
✓ Ready in 2.5s
○ Local:        http://localhost:3000
```

**No error about `uv_interface_addresses`!**

Then open http://localhost:3000 in your browser.

---

## 🆘 Still Not Working?

### Try a Manual Start

Create a file `start.sh`:

```bash
#!/bin/bash
cd "/Users/david/Desktop/match & Player Analytics Dashboard"
npx next dev --hostname 127.0.0.1
```

Make it executable and run:
```bash
chmod +x start.sh
./start.sh
```

### Check Port 3000

Make sure nothing else is using port 3000:

```bash
lsof -ti:3000 | xargs kill -9  # Kill anything on port 3000
```

### Clean Install

Sometimes a fresh install helps:

```bash
cd "/Users/david/Desktop/match & Player Analytics Dashboard"
rm -rf node_modules package-lock.json .next
npm install
npm run dev
```

---

## 📚 Why This Happens

- **Node.js v24** is very new (released recently)
- **macOS** has changed how network interfaces work
- **Next.js** tries to show your local network IP
- The system call **fails on macOS + Node v24**
- Our workaround **patches the error** and returns localhost

---

## ✅ Recommended Setup for This Project

| Component | Recommended Version |
|-----------|---------------------|
| **Node.js** | v20.x (LTS) |
| **npm** | v10.x (comes with Node) |
| **macOS** | Any recent version |

---

## 🎯 Next Steps

Once the server starts successfully:

1. **Test the homepage:** http://localhost:3000
2. **Check the dashboard:** http://localhost:3000/dashboard
3. **Try login page:** http://localhost:3000/auth/login

Everything should load with beautiful animations and no errors!

---

**Need more help?** Let me know what error you're seeing! 🚀

