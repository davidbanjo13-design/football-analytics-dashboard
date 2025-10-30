# 📥 CSV Export Feature

**Status:** ✅ COMPLETE  
**Version:** 1.1.0  
**Added:** October 30, 2025

---

## 🎯 Overview

The CSV Export feature allows users to download their match data, player data, and player statistics as CSV files for external analysis in Excel, Google Sheets, or other tools.

---

## ✨ Features

### **Export Options**
- 📊 **Match Data** - Export all match results and details
- 👥 **Player Data** - Export player profiles and information
- 📈 **Player Stats** - Export detailed player performance statistics

### **Export Details**
- ✅ One-click download
- ✅ Timestamped filenames
- ✅ Clean CSV format
- ✅ Excel-compatible
- ✅ Proper escaping of special characters
- ✅ Disabled state when no data available

---

## 📍 Where to Find It

### **1. Matches Tab**
Navigate to: `Dashboard > Matches`
- Export button appears in the top-right corner
- Shows "Export CSV" with download icon
- Only visible when matches exist

### **2. Players Tab**
Navigate to: `Dashboard > Players`
- Export button appears in the top-right corner
- Shows "Export CSV" with download icon
- Only visible when players exist

### **3. Reports Tab**
Navigate to: `Dashboard > Reports`
- Three export cards:
  - **Match Data** - Blue card with match count
  - **Player Data** - Purple card with player count
  - **Player Stats** - Orange card with stats count
- Each card shows data count
- Buttons disabled when no data available

---

## 🎬 How to Use

### **Exporting Match Data**
1. Go to Dashboard
2. Click on the "Matches" tab OR "Reports" tab
3. Click the "Export CSV" button
4. File downloads automatically as `matches_export_YYYY-MM-DD.csv`

### **Exporting Player Data**
1. Go to Dashboard
2. Click on the "Players" tab OR "Reports" tab
3. Click the "Export CSV" button
4. File downloads automatically as `players_export_YYYY-MM-DD.csv`

### **Exporting Player Stats**
1. Go to Dashboard
2. Click on the "Reports" tab
3. Find "Player Stats" card
4. Click the "Export CSV" button
5. File downloads automatically as `player_stats_export_YYYY-MM-DD.csv`

---

## 📄 File Formats

### **Match Export Format**
```csv
match_date,opponent,competition,location,goals_scored,goals_conceded,result,attendance,notes
"2024-01-15","Arsenal FC","Premier League","Emirates Stadium","2","1","Win","60000","Great performance"
"2024-01-22","Chelsea FC","Premier League","Stamford Bridge","1","1","Draw","41600","Tough match"
```

**Columns:**
- `match_date` - Date of the match (YYYY-MM-DD)
- `opponent` - Opponent team name
- `competition` - Competition name
- `location` - Match location/venue
- `goals_scored` - Goals scored by your team
- `goals_conceded` - Goals conceded to opponent
- `result` - Match result (Win/Loss/Draw)
- `attendance` - Number of spectators
- `notes` - Additional notes

### **Player Export Format**
```csv
name,position,jersey_number,nationality,height_cm,weight_kg,date_of_birth,status
"John Doe","Midfielder","10","England","180","75","1995-06-15","Active"
"Jane Smith","Forward","9","Spain","175","70","1998-03-22","Active"
```

**Columns:**
- `name` - Player full name
- `position` - Playing position
- `jersey_number` - Jersey/shirt number
- `nationality` - Player nationality
- `height_cm` - Height in centimeters
- `weight_kg` - Weight in kilograms
- `date_of_birth` - Date of birth (YYYY-MM-DD)
- `status` - Current status (Active/Injured/Suspended/Inactive)

### **Player Stats Export Format**
```csv
player_id,match_id,minutes_played,goals,assists,shots,shots_on_target,passes,accurate_passes,tackles,interceptions,clearances,fouls_committed,fouls_suffered,yellow_cards,red_cards,offsides,saves,penalties_saved
"123e4567-e89b-12d3-a456-426614174000","987e6543-e89b-12d3-a456-426614174111","90","2","1","5","3","45","38","3","2","1","1","2","0","0","0","0","0"
```

**Columns:**
- `player_id` - Player UUID
- `match_id` - Match UUID
- `minutes_played` - Minutes on the pitch
- `goals` - Goals scored
- `assists` - Assists made
- `shots` - Total shots taken
- `shots_on_target` - Shots on target
- `passes` - Total passes
- `accurate_passes` - Successful passes
- `tackles` - Tackles made
- `interceptions` - Interceptions made
- `clearances` - Clearances made
- `fouls_committed` - Fouls committed
- `fouls_suffered` - Fouls received
- `yellow_cards` - Yellow cards received
- `red_cards` - Red cards received
- `offsides` - Times caught offside
- `saves` - Saves made (goalkeepers)
- `penalties_saved` - Penalties saved (goalkeepers)

---

## 💡 Use Cases

### **1. Excel Analysis**
- Import CSV into Excel
- Create pivot tables
- Generate custom charts
- Calculate advanced metrics

### **2. Data Backup**
- Regular exports for backup
- Version control
- Historical records
- Data migration

### **3. External Tools**
- Import into statistical software
- Use with Power BI
- Tableau visualizations
- Custom Python/R analysis

### **4. Sharing**
- Share data with coaches
- Send to analysts
- Collaborate with team staff
- Present to management

### **5. Reporting**
- Create custom reports
- Combine with other data
- Generate presentations
- Board meeting materials

---

## 🔧 Technical Details

### **Implementation**
- **File:** `src/lib/csvExport.ts`
- **Functions:**
  - `exportMatchesToCSV(matches)` - Export matches
  - `exportPlayersToCSV(players)` - Export players
  - `exportPlayerStatsToCSV(stats)` - Export stats
  - `exportAllData(matches, players, stats)` - Export all (future)

### **Features**
- Automatic CSV formatting
- Proper quote escaping
- Comma handling
- Timestamp in filename
- Browser download trigger
- Error handling

### **Browser Compatibility**
- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

---

## 🎨 UI Components

### **Export Buttons**
- **Style:** Green background (`bg-green-500`)
- **Hover:** Darker green (`hover:bg-green-600`)
- **Icon:** Download icon from Lucide React
- **Disabled:** Gray background when no data

### **Reports Tab Cards**
- **Layout:** 3-column grid on desktop
- **Colors:**
  - Match Data: Blue theme
  - Player Data: Purple theme
  - Player Stats: Orange theme
- **Info:** Shows data count
- **Button:** Disabled when no data

---

## 🐛 Error Handling

### **No Data**
- Buttons are disabled
- Alert message: "No [data type] to export"
- Empty state message shown

### **Export Failed**
- Alert shown with error message
- Console logs error details
- User can retry

---

## 📊 Statistics

### **Files Generated**
- Format: `[type]_export_YYYY-MM-DD.csv`
- Examples:
  - `matches_export_2025-10-30.csv`
  - `players_export_2025-10-30.csv`
  - `player_stats_export_2025-10-30.csv`

### **Data Included**
- All user's data (RLS protected)
- No sensitive information
- Clean, formatted output
- Ready for import elsewhere

---

## 🚀 Future Enhancements

### **Planned Features**
- [ ] Export all data as ZIP file
- [ ] Filter data before export
- [ ] Custom date range selection
- [ ] Export with formatting options
- [ ] Schedule automatic exports
- [ ] Email export files
- [ ] Cloud storage integration
- [ ] Export to Google Sheets directly

### **Advanced Options**
- [ ] Choose columns to export
- [ ] Sort order selection
- [ ] Include/exclude columns
- [ ] Custom filename templates
- [ ] Excel format (.xlsx)
- [ ] JSON export option

---

## 📝 Testing Checklist

- [x] Export matches with data
- [x] Export players with data
- [x] Export stats with data
- [x] Export with no data (disabled)
- [x] Verify CSV format
- [x] Test in Excel
- [x] Test in Google Sheets
- [x] Verify filename timestamp
- [x] Test error handling
- [x] Check button states

---

## 🎯 Benefits

### **For Users**
- ✅ Quick data access
- ✅ Offline analysis
- ✅ Data ownership
- ✅ Flexible reporting
- ✅ Easy sharing

### **For Team**
- ✅ Data portability
- ✅ Backup capability
- ✅ Integration ready
- ✅ Professional format
- ✅ Universal compatibility

---

## 📞 Support

### **Common Issues**

**Q: Export button is grayed out?**  
A: You need to have data first. Upload some matches or players.

**Q: Where does the file download?**  
A: To your browser's default download location (usually ~/Downloads).

**Q: Can I open it in Excel?**  
A: Yes! CSV files open directly in Excel, Google Sheets, and most spreadsheet software.

**Q: What if I have special characters in my data?**  
A: All special characters are properly escaped automatically.

**Q: Can I export all data at once?**  
A: Currently, you need to export each type separately. "Export All" feature coming soon!

---

## ✅ Completion Summary

**What Was Added:**
- ✅ CSV export utility functions
- ✅ Export buttons on Matches tab
- ✅ Export buttons on Players tab
- ✅ Export cards on Reports tab
- ✅ Proper error handling
- ✅ Disabled states
- ✅ Clean UI integration
- ✅ Timestamped filenames

**Time Taken:** ~20 minutes  
**Files Modified:** 2  
**Files Created:** 2  
**Features Added:** 3 export types  

---

**Status: READY FOR USE! 🎉**

