# Excel Component Generator for Figma

**Version 1.0** - Local Excel File Upload with Component Generation

Generate Figma pages with local component instances automatically from Excel files. This plugin reads your .xlsx/.xls files directly, creates individual pages for each row, and populates them with your template components.

---

## 📋 Table of Contents

1. [Quick Start](#-quick-start)
2. [Key Differences from Google Sheets Version](#-key-differences-from-google-sheets-version)
3. [Features](#-features)
4. [Setup Guide](#-setup-guide)
5. [Configuration](#-configuration)
6. [Using the Plugin](#-using-the-plugin)
7. [Understanding the Output](#-understanding-the-output)
8. [Master Template Cleanup](#-master-template-cleanup)
9. [Technical Details](#-technical-details)
10. [Troubleshooting](#-troubleshooting)
11. [Version History](#-version-history)

---

## 🚀 Quick Start

### Prerequisites

1. **Excel file (.xlsx or .xls)** with properly structured data
2. **Master template components** in a page called "MASTER TEMPLATES"
3. **Figma Desktop App** (plugin won't work in web version)

### Quick Setup

1. **Copy all 9 template components** to your Figma file in a page named "MASTER TEMPLATES"
2. **Install the plugin** in Figma Desktop via Plugins → Development → Import plugin from manifest
3. **Open the plugin** 
4. **Validate Components** - Verify all templates exist
5. **Upload Excel File** - Select your .xlsx/.xls file
6. **Generate Pages** - Creates one page per spreadsheet row!

---

## 🔄 Key Differences from Google Sheets Version

| Feature | Google Sheets Version | Excel Version |
|---------|----------------------|---------------|
| **Setup** | API key required | ✅ No API needed |
| **Data Source** | Cloud (real-time) | Local file upload |
| **Internet** | Required | ✅ Not required |
| **Workflow** | One-time setup | Upload each time |
| **File Size** | ~50KB | ~500KB (with SheetJS) |

### Advantages of Excel Version

✅ **No API Key Required** - Upload files directly  
✅ **Works Offline** - No internet connection needed  
✅ **Better Security** - Data stays local  
✅ **Familiar Workflow** - Upload files like any other tool  
✅ **No Rate Limits** - Process as many files as needed  

### Limitations of Excel Version

❌ **Manual Upload** - Must upload file each time data changes  
❌ **Larger Plugin Size** - Includes SheetJS library (~500KB)  
❌ **No Real-time Updates** - Need to re-upload for changes  
❌ **File Management** - Need to manage Excel files manually  

---

## ✨ Features

### What This Plugin Does

✅ **Reads Excel files directly** using SheetJS library (no external dependencies)  
✅ **Creates separate Figma pages** - one page per spreadsheet row  
✅ **Copies local component instances** - no publishing required  
✅ **Automatic page naming** from: Account - Trigger - Key Message - Dates  
✅ **Flexible component selection** - use "x" flags in columns to choose components  
✅ **Component validation** - checks all templates exist before generation  
✅ **Master template cleanup** - delete source page after generation  
✅ **Auto page switching** - automatically selects first created page  
✅ **Progress tracking** - real-time status updates during generation  
✅ **Offline capable** - works without internet connection  

### Component Mapping

The plugin maps spreadsheet columns to these template components:

| Sheet Column | Component Name | Description |
|-------------|----------------|-------------|
| **E** - Email | Email - Template | Email campaign template |
| **F** - Push | Push - Template | Push notification template |
| **G** - Ring (En Route) | Ring - Template | Ring notification (en route) |
| **H** - Ring (Message Hub) | Ring Message Hub - Template | Ring notification (message hub) |
| **I** - Uber Interstitial | Uber Interstitial - Template | Uber interstitial screen |
| **J** - Landing page | Landing Page - Template | Landing page design |
| **K** - Meta (TBC) | Meta - Template | Meta/social media template |
| **L** - YouTube (TBC) | YouTube - Template | YouTube content template |
| **M** - Comments | Comments - Template | Comments section template |

**Mark columns with "x" to include that component on the generated page.**

---

## 🛠️ Setup Guide

### Step 1: Prepare Your Template Components

You need **9 template components** in your Figma file. These should be placed in a page named **"MASTER TEMPLATES"**.

#### Component Checklist:
- [ ] Email - Template
- [ ] Push - Template
- [ ] Ring - Template
- [ ] Ring Message Hub - Template
- [ ] Uber Interstitial - Template
- [ ] Landing Page - Template
- [ ] Meta - Template
- [ ] YouTube - Template
- [ ] Comments - Template

#### How to Copy Components:

1. Open your source file containing the component
2. Select the component
3. Copy (Ctrl+C / Cmd+C)
4. Switch to your target file
5. Create a page named "MASTER TEMPLATES" if it doesn't exist
6. Paste (Ctrl+V / Cmd+V)
7. Rename to match expected name (e.g., "Email - Template")
8. Repeat for all 9 components

### Step 2: Structure Your Excel File

Your Excel file should follow this structure:

```
| A       | B        | C           | D      | E     | F    | G    | H    | I    | J    | K    | L    | M    |
|---------|----------|-------------|--------|-------|------|------|------|------|------|------|------|------|
| Account | Trigger  | Key message | Dates  | Email | Push | Ring | Hub  | Uber | Land | Meta | YT   | Comm |
| NonWait | Announce | Join the... | May    | x     | x    | x    | x    |      | x    |      |      | x    |
| Linked  | Remind   | Don't for...| Live   |       | x    |      | x    | x    |      | x    | x    |      |
```

**Column Definitions:**
- **A-D**: Used for page naming (Account - Trigger - Key Message - Dates)
- **E-M**: Component flags (mark with "x" to include component)

**Important Notes:**
- First row is headers (will be skipped)
- Empty cells are okay for component flags
- Use "x" (case-insensitive) to mark components
- Column A (Account) is included in page names
- Save as .xlsx or .xls format

### Step 3: Install the Plugin

1. **Extract the plugin folder** to a known location
2. **Open Figma Desktop App** (must use desktop, not web)
3. **Go to:** Plugins → Development → New Plugin
4. **Choose:** "Link existing plugin"
5. **Select** the `manifest.json` file from the plugin folder
6. **Plugin is now installed!**

---

## ⚙️ Configuration

### Pre-configured Settings

The plugin comes with default configuration for component spacing and naming:

```javascript
const CONFIG = {
  RANGE: 'A:M', // Columns A through M
  LOCAL_COMPONENT_NAMES: {
    'Email': 'Email - Template',
    'Push': 'Push - Template',
    // ... etc
  },
  COMPONENT_SPACING: 200,
  MAX_FILENAME_PART_LENGTH: 50,
  FILENAME_SEPARATOR: ' - ',
  CREATE_SEPARATE_PAGES: true,
  ADD_TIMESTAMP: true,
  MASTER_TEMPLATES_PAGE: 'MASTER TEMPLATES'
};
```

#### Other Configurable Options:

- **COMPONENT_SPACING**: Horizontal spacing between components (default: 200px)
- **MAX_FILENAME_PART_LENGTH**: Maximum characters per filename part (default: 50)
- **FILENAME_SEPARATOR**: Character between filename parts (default: ' - ')
- **ADD_TIMESTAMP**: Include timestamp in page names (default: true)
- **MASTER_TEMPLATES_PAGE**: Name of page containing templates (default: 'MASTER TEMPLATES')

---

## 🎯 Using the Plugin

### Basic Workflow

1. **Open the plugin** in your Figma file
2. **Click "🔍 Validate Components"** to verify all templates exist
3. **Click "Choose File"** and select your Excel file (.xlsx or .xls)
4. **Wait for file processing** - status will show "File loaded: filename.xlsx (X rows)"
5. **Click "🚀 Generate Pages from Excel"** to create pages
6. **Wait for completion** - progress shown in status messages
7. **Review generated pages** - automatically switches to first created page
8. **Optional: Delete "MASTER TEMPLATES" page** when done

### File Upload Process

**Supported Formats:**
- .xlsx (Excel 2007+)
- .xls (Excel 97-2003)

**What happens during upload:**
1. **File validation** - Checks file extension
2. **SheetJS processing** - Parses Excel file in browser
3. **Data extraction** - Converts to array format
4. **Status display** - Shows file name and row count

**Expected File Info Display:**
```
✅ File loaded: MyData.xlsx (16 rows)
```

### Validation Step

Before generating pages, always validate your setup:

**Expected Validation Output:**
```
✅ Found Components:
- Email (Email - Template)
- Push (Push - Template)
- Ring (En Route, On Trip) (Ring - Template)
- Ring (Message Hub) (Ring Message Hub - Template)
- Uber Interstitial (Uber Interstitial - Template)
- Landing page (Landing Page - Template)
- Meta (TBC) (Meta - Template)
- YouTube (TBC) (YouTube - Template)
- Comments (Comments - Template)

Total: 9/9 components found ✅
```

**If components are missing:**
- ❌ Shows which components couldn't be found
- Lists expected component names
- You must copy missing components before proceeding

### Generation Process

**What happens during generation:**

1. **Validation** - Checks all components exist
2. **Data processing** - Reads Excel data from uploaded file
3. **Row processing** - Creates one page per row
4. **Component copying** - Adds component instances to each page
5. **Page switching** - Automatically selects first created page
6. **Summary** - Shows success/failure count

**Example Progress Messages:**
```
Validating local components...
Processing Excel data...
Found 16 rows to process. Creating separate pages...
Processing row 1 of 16: NonWait - Announce - Join program - May
Processing row 2 of 16: Linked - Remind - Don't miss - Live
...
✅ Created 14 page(s), ❌ 2 failed.
```

---

## 📊 Understanding the Output

### Generated Pages Structure

Each row in your spreadsheet creates one Figma page with:

**Page Name Format:**
```
Account - Trigger - Key Message - Dates (timestamp)
```

**Example Page Names:**
```
NonWait - Announce - Join our program - May (153045)
Linked - Remind - Don't miss out - Live (153046)
Uber - Promo - Special offer - June (153047)
```

**Page Content:**
- Component instances laid out horizontally
- Spacing of 200px between components
- Only includes components marked with "x" in spreadsheet
- Placeholders created for missing components

### Example Output Structure

```
Your Figma File:
├─ MASTER TEMPLATES (source page - can be deleted after generation)
│  ├─ Email - Template
│  ├─ Push - Template
│  ├─ Ring - Template
│  └─ ... (all 9 template components)
│
├─ NonWait - Announce - Join program - May (153045)
│  └─ [Email Instance] [Push Instance] [Landing Page Instance]
│
├─ Linked - Remind - Don't miss - Live (153046)
│  └─ [Push Instance] [Ring Instance] [Uber Interstitial Instance]
│
└─ Uber - Promo - Special offer - June (153047)
   └─ [Email Instance] [Meta Instance] [YouTube Instance]
```

### Component Layout

Components are arranged **horizontally** with:
- Starting position: 100px from left, 100px from top
- Spacing: 200px between each component
- Natural component size preserved
- Placeholders for missing components shown as dashed rectangles

---

## 🗑️ Master Template Cleanup

After generating all your pages, you can clean up the source "MASTER TEMPLATES" page.

### Cleanup Feature

**Button:** "🗑️ Delete 'MASTER TEMPLATES' Page"

**What it does:**
1. Finds the "MASTER TEMPLATES" page
2. Checks if it's the only page (prevents deletion if so)
3. Switches to another page if currently active
4. Deletes the master template page
5. Shows success confirmation

### Safety Features

✅ **Cannot delete if only page** - Shows warning: "It's the only page in the document. Please create at least one other page first."  
✅ **Auto page switching** - If master templates page is active, switches to another page first  
✅ **Clear confirmation** - Confirms deletion with success message  
✅ **Error handling** - Reports any issues during deletion  

### When to Delete

**Safe to delete after:**
- All required pages have been generated
- You've verified all pages look correct
- You have backup of template components elsewhere
- You don't plan to generate more pages soon

**Keep the page if:**
- You'll generate more pages from updated spreadsheet data
- You want to maintain template components in this file
- You're still testing and iterating
- Team members need access to templates

### How to Delete

1. **Generate all pages first**
2. **Review generated pages** to confirm they're correct
3. **Click "🗑️ Delete 'MASTER TEMPLATES' Page"**
4. **Confirmation shown:** "✅ Successfully deleted 'MASTER TEMPLATES' page"
5. **Page is removed** from your Figma file

---

## 🔧 Technical Details

### Excel File Processing

**SheetJS Integration:**
- Uses SheetJS (xlsx library) for Excel file parsing
- Loaded from CDN: `https://unpkg.com/xlsx@0.18.5/dist/xlsx.full.min.js`
- Handles both .xlsx and .xls formats
- Converts Excel data to arrays for processing

**File Processing Flow:**
```
Excel File Upload
    ↓
FileReader API (reads as ArrayBuffer)
    ↓
SheetJS XLSX.read() (parses Excel)
    ↓
XLSX.utils.sheet_to_json() (converts to arrays)
    ↓
Send to Figma plugin backend
    ↓
Process rows and create pages
```

### Plugin Architecture

**Frontend (ui.html):**
- File upload handling
- Excel parsing with SheetJS
- User interface and validation
- Progress display

**Backend (code.js):**
- Page creation logic
- Component instance copying
- Layout and positioning
- Error handling

**Communication:**
- Frontend → Backend: Excel data as array of arrays
- Backend → Frontend: Status updates and results

### Files Structure

```
plugin-excel-components/
├── manifest.json          # Plugin configuration (no network access needed)
├── code.js               # Main plugin logic (backend)
├── ui.html               # User interface with SheetJS integration
├── README_EXCEL.md       # This comprehensive guide
└── AsiaMiles_UberTaxi_Flow.xlsx  # Sample Excel file
```

### How It Works

**Architecture:**

1. **UI Layer (ui.html)**
   - File upload interface
   - SheetJS Excel parsing
   - Component validation
   - Progress display

2. **Backend Layer (code.js)**
   - Receives parsed Excel data
   - Creates Figma pages and components
   - Manages component instances
   - Handles cleanup operations

3. **Communication**
   - UI → Backend: `{ type: 'start-generation', excelData: [...] }`
   - Backend → UI: Status updates and results
   - No external network requests needed

**Generation Flow:**

```
User clicks Generate
    ↓
Validate components exist
    ↓
Fetch spreadsheet data via API
    ↓
For each row:
    - Generate page name
    - Identify components to include
    - Create new Figma page
    - Copy component instances
    - Layout horizontally
    ↓
Switch to first created page
    ↓
Show success summary
```

---

## 🐛 Troubleshooting

### Component Issues

#### ❌ "Missing components" error

**Symptoms:**
```
Missing components: Email, Push, Ring
Please copy these components to your file first.
```

**Solutions:**
1. **Copy missing components** from source files
2. **Ensure exact naming:**
   - "Email - Template" (not "Email" or "Email Template")
   - "Push - Template"
   - etc.
3. **Place in "MASTER TEMPLATES" page**
4. **Run validation again**

#### ❌ Components not copying correctly

**Symptoms:**
- Placeholders instead of actual components
- "(Component not found)" messages

**Solutions:**
1. **Verify items are actual components** (not frames or groups)
2. **Check component names** match expected patterns
3. **Ensure components are in current file** (not external libraries)
4. **Run component validation** to see what's found

### Excel File Issues

#### ❌ "Error reading Excel file"

**Symptoms:**
```
Error reading Excel file: [error message]
```

**Solutions:**
1. **Check file format** - Must be .xlsx or .xls
2. **Verify file isn't corrupted** - Try opening in Excel first
3. **Check file size** - Very large files may cause issues
4. **Try saving as new file** - Re-save from Excel to fix potential corruption

#### ❌ "Please select an Excel file" 

**Symptoms:**
- Wrong file type selected
- File extension not recognized

**Solutions:**
1. **Use .xlsx format** (recommended)
2. **Use .xls format** (legacy Excel)
3. **Don't use .csv files** - Convert to Excel format first
4. **Check file extension** - Rename if needed

#### ❌ "No data found in Excel file"

**Symptoms:**
- File uploads but shows 0 rows
- No pages generated

**Solutions:**
1. **Check first worksheet** - Plugin reads the first sheet only
2. **Verify data starts at row 1** - Headers should be in row 1
3. **Check for empty rows** - Remove empty rows at the top
4. **Ensure data in columns A-M** - Plugin looks for data in these columns

### Page Generation Issues

#### ❌ No pages created

**Symptoms:**
- Plugin completes but no pages appear
- "Created 0 page(s)"

**Solutions:**
1. **Check spreadsheet has data rows** (beyond header)
2. **Verify rows have "x" marks** in component columns
3. **Check console for errors** (View → Developer → Developer Tools)
4. **Try with single test row** first

#### ❌ Wrong page names

**Symptoms:**
- Page names don't match expected format
- Missing Account information

**Solutions:**
1. **Check Column A has Account data** (not empty)
2. **Verify columns B, C, D have content**
3. **Check for special characters** in cell data
4. **Review MAX_FILENAME_PART_LENGTH** setting

#### ❌ Components not laid out correctly

**Symptoms:**
- Components overlap
- Strange positioning

**Solutions:**
1. **Check COMPONENT_SPACING** setting in CONFIG
2. **Verify component sizes** aren't unusually large
3. **Try adjusting spacing** value
4. **Check component instance properties**

### Deletion Issues

#### ❌ Cannot delete MASTER TEMPLATES page

**Symptoms:**
```
⚠️ Cannot delete MASTER TEMPLATES page: 
It's the only page in the document
```

**Solutions:**
1. **Generate pages first** before attempting deletion
2. **Ensure at least one other page exists**
3. **Check that pages were created successfully**

#### ❌ Page switches but doesn't delete

**Symptoms:**
- Plugin switches to another page
- Master templates page still exists
- Need to click delete again

**This is actually normal behavior if:**
- Master templates page was active when you clicked delete
- Plugin switches away from it first (for safety)
- Click delete again to actually remove it

**To avoid this:**
- Select a different page before clicking delete
- Or just click delete twice (plugin handles it safely)

---

## 📚 Version History

### Version 2.0 (Current)

**Major Changes:**
- ✅ Added Email as component (9 total components)
- ✅ Column A (Account) now included in page naming
- ✅ Separate pages approach (one page per row)
- ✅ Master template cleanup feature
- ✅ Auto page switching after generation
- ✅ Improved delete function with safety checks
- ✅ Better error handling and validation
- ✅ Pre-filled default values in UI

**Component Updates:**
- Email moved from Column E (file naming) to component flag
- Now 9 components instead of 8
- Updated column mapping to accommodate Email component

**Features Added:**
- Delete "MASTER TEMPLATES" page functionality
- Cannot delete if only page (safety)
- Auto-switch if deleting active page
- Switches to first created page after generation
- Comprehensive component validation

### Version 1.x

**Initial Features:**
- Basic Google Sheets integration
- Local component copying
- Template page generation
- 8 components support
- Manual page creation

**Limitations:**
- No Email component
- Account not in page names
- Template-based approach
- Manual cleanup required

---

## 💡 Best Practices

### Setup and Preparation

1. **Keep a master template file** with all 9 components properly named
2. **Test with small datasets** (2-3 rows) before full generation
3. **Validate components** before every generation run
4. **Backup your work** before deleting master templates page
5. **Document your component naming** conventions for team consistency

### Workflow Optimization

1. **Pre-fill default values** for frequently used spreadsheets
2. **Create reusable template files** for different project types
3. **Use consistent naming** across all template components
4. **Generate regularly** as spreadsheet data updates
5. **Review pages** before deleting master templates

### Team Collaboration

1. **Share setup documentation** with team members
2. **Maintain consistent component libraries** across projects
3. **Use version control** for template files
4. **Document API key management** procedures
5. **Establish naming conventions** for accounts and triggers

### Quality Control

1. **Always run validation** before generation
2. **Test connection** to catch API issues early
3. **Review first few pages** before processing large datasets
4. **Keep backup copies** of working configurations
5. **Monitor for errors** in generation status messages

---

## 🆘 Getting Help

### Support Resources

**Plugin Documentation:**
- This README file
- Code comments in `code.js` and `ui.html`
- Configuration options in CONFIG object

**External Resources:**
- [Figma Plugin API Documentation](https://www.figma.com/plugin-docs/)
- [Google Sheets API Documentation](https://developers.google.com/sheets/api)
- [Google Cloud Console](https://console.cloud.google.com/)

### Reporting Issues

When reporting problems, please include:

1. **Error message** (exact text)
2. **Steps to reproduce** the issue
3. **Component validation results**
4. **Connection test results**
5. **Browser console errors** (if any)
6. **Plugin version** (currently 2.0)
7. **Figma version** (Help → About Figma)

### Common Questions

**Q: Do I need to publish my components?**  
A: No! This plugin uses local components. Just copy them to your file.

**Q: Can I use this in Figma web?**  
A: No, you must use Figma Desktop App for plugin development.

**Q: What Excel formats are supported?**  
A: .xlsx (Excel 2007+) and .xls (Excel 97-2003) are both supported.

**Q: Do I need an internet connection?**  
A: No! The Excel version works completely offline after initial plugin load.

**Q: How many components can I have per page?**  
A: All 9 components can be on a single page if all are marked with "x".

**Q: Can I customize component names?**  
A: Yes, edit LOCAL_COMPONENT_NAMES in CONFIG, but keep naming consistent.

**Q: Can I use CSV files?**  
A: No, convert CSV to Excel format first. Use "Save As" → Excel format.

**Q: Can I use multiple worksheets?**  
A: The plugin reads the first worksheet only. Put your data there.

**Q: What's the maximum file size?**  
A: No hard limit, but very large files (>10MB) may be slow to process.

---

## 🎉 You're Ready to Go!

### Final Checklist

Before your first full generation:

- [ ] All 9 components copied to "MASTER TEMPLATES" page
- [ ] Component validation shows all green ✅
- [ ] Google Sheets API key obtained and working
- [ ] Spreadsheet structure matches expected format (A-M columns)
- [ ] Sheet set to "Anyone with link can view"
- [ ] Connection test successful
- [ ] Test generation with 2-3 rows works correctly
- [ ] Plugin restarts Figma after manifest changes

### Next Steps

1. **Validate your setup** with the checklist above
2. **Test with small dataset** (2-3 rows)
3. **Review generated pages** to ensure quality
4. **Run full generation** with your complete dataset
5. **Clean up master templates** page when ready
6. **Share with team** and document your workflow

---

**Happy generating! 🚀**

This Excel version provides a simpler, offline-capable workflow for teams who prefer file-based data management over cloud-based solutions.

---

*Last updated: October 27, 2024*  
*Version: 1.0 (Excel Version)*  
*Estimated setup time: 1-2 hours (much faster than Google Sheets version)*
