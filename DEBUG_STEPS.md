# 🔍 Debug Steps - Purple Card Not Showing

## Step 1: Check Browser Console

1. Open your browser to `http://localhost:3000/dashboard`
2. Press `F12` (or `Cmd + Option + I` on Mac)
3. Click the "Console" tab
4. Look for RED errors

**Common Errors to Look For:**
- ❌ `Cannot find module...`
- ❌ `Unexpected token...`
- ❌ `TypeError...`
- ❌ `Failed to fetch...`

**Take a screenshot of any red errors you see!**

---

## Step 2: What Do You See on the Dashboard?

### Option A: Completely Blank Page
- This means JavaScript crashed
- Check console for errors

### Option B: You See Navigation & Tabs
- But no content below the tabs
- This means the Overview tab content isn't rendering

### Option C: You See Everything EXCEPT the Purple Cards
- This means the conditional rendering is wrong
- Or the cards are rendering but invisible

**Which option describes what you see?**

---

## Step 3: Clear Cache & Hard Refresh

### Mac:
```
Cmd + Shift + R
or
Cmd + Option + R
```

### Windows:
```
Ctrl + Shift + R
or
Ctrl + F5
```

### Nuclear Option (if above doesn't work):
1. Open DevTools (F12)
2. Right-click the refresh button
3. Select "Empty Cache and Hard Reload"

---

## Step 4: Verify Server is Running

Check terminal - you should see:
```
✓ Ready in 1500ms
```

**Current Server:** http://localhost:3000

---

## Step 5: Test Analytics Page Directly

Try going directly to:
```
http://localhost:3000/dashboard/analytics
```

**Does this page load?**
- ✅ Yes = Backend is fine, dashboard has a UI issue
- ❌ No = Need to check routes

---

## What to Report Back:

1. **Console Errors:** (screenshot or copy/paste)
2. **What You See:** (Option A, B, or C from Step 2)
3. **Analytics Page:** (Does it load or 404?)
4. **Your Supabase Status:** (Did you run the SQL setup?)

---

## Quick Supabase Check

If you haven't set up Supabase tables yet:

1. Go to https://supabase.com
2. Open your project
3. Go to "SQL Editor"
4. Run the `SUPABASE_SQL_SETUP.sql` file

**But remember:** The purple card should show EVEN WITHOUT Supabase!

