# 📤 Upload Sample Data Guide

## 🚀 Quick Steps to See Your Analytics in Action!

### **Step 1: Go to Upload Page**

Navigate to:
```
http://localhost:3006/dashboard/upload
```

OR click the **blue "Upload Data"** card on your dashboard.

---

### **Step 2: Upload Matches Data**

1. **Drag and drop** or click to select: `sample-data/matches-formatted.csv`
2. **Select file type:** Choose **"Matches"** from the dropdown
3. Click **"Upload & Process"**
4. Wait for success message ✅

---

### **Step 3: Upload Players Data**

1. **Drag and drop** or click to select: `sample-data/players-formatted.csv`
2. **Select file type:** Choose **"Players"** from the dropdown
3. Click **"Upload & Process"**
4. Wait for success message ✅

---

### **Step 4: View Your Analytics! 📊**

Now go back to the dashboard and click the **purple "View Analytics"** card!

You'll see:
- 🥧 **Pie Chart** - 10 Wins, 4 Draws, 2 Losses
- 📈 **Line Chart** - Goals trend over 15 matches
- 📊 **Bar Chart** - Monthly performance (October & November)
- 📋 **Stats Cards** - Total goals, win rate, etc.

---

## 📁 Sample Data Files

### ✅ `matches-formatted.csv`
- **15 matches** with results
- Mix of Wins (10), Draws (4), Losses (2)
- October & November 2024 dates
- Various Premier League opponents
- Home and Away games

### ✅ `players-formatted.csv`
- **15 players** (realistic football team)
- Different positions (Forward, Midfielder, Defender, Goalkeeper)
- Various nationalities
- Mix of statuses (Active, Injured, Suspended)

---

## 🎯 What You'll See After Upload

### **Dashboard Overview:**
- ✅ Total Matches: 15
- ✅ Players Tracked: 15
- ✅ Goals Scored: 33
- ✅ Win Rate: 67%

### **Recent Matches:**
- Latest 5 matches displayed
- Score and result badges
- Date information

### **Player Cards:**
- All 15 players with details
- Position and jersey number
- Status indicators

### **Analytics Charts:**
- Beautiful, interactive visualizations
- Hover tooltips with details
- Responsive design

---

## 💡 Tips

1. **Upload matches first**, then players
2. **Wait for success message** before uploading next file
3. **Refresh the dashboard** to see updated stats
4. **Click on charts** to interact with them
5. **Try different tabs** on the dashboard

---

## 🐛 Troubleshooting

### "Invalid file format"
- Make sure you selected the correct file type from dropdown
- Use the `*-formatted.csv` files, not the original ones

### "Upload failed"
- Check your Supabase connection in `.env.local`
- Make sure you ran the SQL setup script
- Check browser console for errors

### "No data showing"
- Refresh the page (Cmd+Shift+R)
- Make sure upload succeeded
- Check you're logged in with the correct account

---

## 🎊 Next Steps After Upload

1. **Explore Analytics Page** - See all the beautiful charts
2. **View Match History** - Check detailed match information
3. **Browse Player Stats** - See all player profiles
4. **Try Upload Tab** - Upload more custom data
5. **Generate Reports** - Coming in Phase 6!

---

## 📸 What to Expect

### Pie Chart Colors:
- 🟢 **Green** - Wins (67%)
- 🟡 **Yellow** - Draws (27%)
- 🔴 **Red** - Losses (13%)

### Goals Trend:
- **Highest scoring:** 4 goals vs Tottenham & Southampton
- **Lowest scoring:** 1 goal in 4 different matches
- **Overall:** Positive goal difference

### Monthly Performance:
- **October:** 6 matches (4W, 1D, 1L)
- **November:** 9 matches (6W, 3D, 2L)

---

**Ready to upload? Go to `http://localhost:3006/dashboard/upload` and follow the steps above!** 🚀📊⚽

---

## ⚠️ Important Notes

- Data is tied to your user account (Row Level Security)
- Each upload is permanent (can't undo easily)
- You can upload multiple times
- Duplicate data might be added if you upload the same file twice

---

**Enjoy exploring your analytics dashboard! 🎉**

