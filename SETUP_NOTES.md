# Excel Component Generator for Figma

**EXCEL VERSION - Work in Progress**

This is the Excel-based version of the Figma Component Generator plugin.

## ⚠️ Setup Status

Currently, this folder contains:
- ✅ `code.js` - Copied from Google Sheets version (needs Excel modifications)
- ✅ `manifest.json` - Updated for Excel version (no network access needed)
- ⏳ `ui.html` - Needs to be copied and modified for Excel upload
- ⏳ `README.md` - Needs comprehensive Excel version documentation

## 📁 Missing Files

The following files from the original Google Sheets version need to be copied:

### ui.html
**Source:** `/Volumes/BACK-UP II/Desktop/PGD/PGD - Labs/FIgmaPlugin_LocalComponents/ui.html`
**Destination:** This folder
**Size:** ~693 lines
**Status:** ⏳ Pending manual copy

**Why manual copy needed:** The file is too large to transfer via current tools. 

**How to copy manually:**
1. Open Terminal or Finder
2. Navigate to: `/Volumes/BACK-UP II/Desktop/PGD/PGD - Labs/FIgmaPlugin_LocalComponents/`
3. Copy `ui.html` to this folder (`FIgmaPlugin_LocalComponents_Excelversion`)

### README.md  
**Source:** `/Volumes/BACK-UP II/Desktop/PGD/PGD - Labs/FIgmaPlugin_LocalComponents/README.md`
**Destination:** This folder (rename to README_EXCEL.md)
**Size:** ~783 lines
**Status:** ⏳ Pending manual copy

**How to copy manually:**
1. Open Terminal or Finder
2. Navigate to: `/Volumes/BACK-UP II/Desktop/PGD/PGD - Labs/FIgmaPlugin_LocalComponents/`
3. Copy `README.md` to this folder as `README_EXCEL.md`

## 🔄 Next Steps for Excel Conversion

Once ui.html is copied, the following modifications are needed:

### 1. Modify ui.html
- Remove Google Sheets API key input fields
- Remove Spreadsheet ID input field
- Add Excel file upload button (`<input type="file" accept=".xlsx,.xls">`)
- Add file name display
- Add SheetJS library via CDN
- Update JavaScript to handle file upload and parsing
- Modify validation to work with uploaded data

### 2. Modify code.js
- Remove `fetchSheetData()` function (Google Sheets API)
- Remove API key handling
- Add message handler for Excel data from UI
- Modify `generateFilesFromSheet()` to accept parsed data directly
- Keep all component copying logic (unchanged)

### 3. Update manifest.json
- ✅ Already done - removed `networkAccess` requirement
- ✅ Already done - changed name to "Excel Component Generator"

### 4. Create new README
- Document Excel file structure requirements
- Explain upload workflow
- Remove Google Sheets API setup instructions
- Add Excel-specific troubleshooting

## 💡 Implementation Strategy

**Recommended approach for Excel parsing:**

Use **SheetJS (xlsx.js)** library:
```html
<!-- Add to ui.html <head> -->
<script src="https://cdn.sheetjs.com/xlsx-latest/package/dist/xlsx.full.min.js"></script>
```

**File upload workflow:**
1. User clicks "Upload Excel File" button
2. File picker opens
3. User selects .xlsx or .xls file
4. JavaScript reads file using FileReader API
5. SheetJS parses Excel binary data
6. Parsed data sent to code.js as array-of-arrays
7. Rest of generation process remains unchanged

## 📊 Excel File Requirements

The Excel file should have the same structure as Google Sheets version:

```
Column A: Account
Column B: Trigger  
Column C: Key Message
Column D: Dates
Column E: Email (component flag - mark with "x")
Column F: Push (component flag - mark with "x")
Column G: Ring En Route (component flag - mark with "x")
Column H: Ring Message Hub (component flag - mark with "x")
Column I: Uber Interstitial (component flag - mark with "x")
Column J: Landing Page (component flag - mark with "x")
Column K: Meta (component flag - mark with "x")
Column L: YouTube (component flag - mark with "x")
Column M: Comments (component flag - mark with "x")
```

## ⚙️ Current Files

### manifest.json
Already configured for Excel version:
- No network access required
- Plugin name: "Excel Component Generator"
- Ready to use

### code.js
Copied from Google Sheets version but needs these changes:
- Remove lines ~230-310 (fetchSheetData function and Google API code)
- Modify `generateFilesFromSheet()` to accept data parameter directly
- Remove `testGoogleSheetsConnection()` function
- All component logic can stay the same

## 🎯 Estimated Development Time

- Copy missing files: 5 minutes (manual)
- Modify ui.html for Excel upload: 30-45 minutes
- Modify code.js to remove Google API: 15-20 minutes
- Testing with sample Excel file: 15-20 minutes
- Update documentation: 20-30 minutes

**Total:** ~1.5-2 hours of development work

## 📝 Notes

This Excel version will be:
- ✅ Simpler for users (no API key setup)
- ✅ Works offline
- ✅ No external dependencies (except SheetJS)
- ❌ Requires manual file upload each time
- ❌ No live/real-time data updates

---

**Status:** Folder structure created, core files in place, awaiting ui.html copy and modifications.

**Last Updated:** October 27, 2024
