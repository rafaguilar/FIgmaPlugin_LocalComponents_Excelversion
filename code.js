// Figma Plugin for Excel Component Generation
// LOCAL COMPONENT VERSION - Updated with Email component and Account naming

figma.showUI(__html__, { width: 400, height: 600 });

// =============================================================================
// CONFIGURATION
// =============================================================================

const CONFIG = {
  // Excel file processing settings
  RANGE: 'A:M', // Columns A through M
  
  // Local component name mapping - these should match your component names in the current file
  LOCAL_COMPONENT_NAMES: {
    'Email': 'Email - Template',
    'Push': 'Push - Template',
    'Ring (En Route, On Trip)': 'Ring - Template', 
    'Ring (Message Hub)': 'Ring Message Hub - Template',
    'Uber Interstitial': 'Uber Interstitial - Template',
    'Landing page': 'Landing Page - Template',
    'Meta (TBC)': 'Meta - Template',
    'YouTube (TBC)': 'YouTube - Template',
    'Comments': 'Comments - Template'
  },
  
  // Plugin Settings
  COMPONENT_SPACING: 200,
  MAX_FILENAME_PART_LENGTH: 50,
  FILENAME_SEPARATOR: ' - ',
  CREATE_SEPARATE_PAGES: true, // Create separate pages for each row
  ADD_TIMESTAMP: true,
  MASTER_TEMPLATES_PAGE: 'MASTER TEMPLATES'
};

// Column mapping (0-indexed) - UPDATED with Email as component
const COLUMNS = {
  ACCOUNT: 0,          // Column A - NOW included in file naming
  TRIGGER: 1,          // Column B
  KEY_MESSAGE: 2,      // Column C  
  DATES: 3,            // Column D
  EMAIL: 4,            // Column E - NOW a component flag (was file naming)
  PUSH: 5,             // Column F
  RING_EN_ROUTE: 6,    // Column G
  RING_MESSAGE_HUB: 7, // Column H
  UBER_INTERSTITIAL: 8,// Column I
  LANDING_PAGE: 9,     // Column J
  META_TBC: 10,        // Column K
  YOUTUBE_TBC: 11,     // Column L
  COMMENTS: 12         // Column M
};

// Component name mapping to spreadsheet columns - UPDATED
const COMPONENT_NAMES = {
  [COLUMNS.EMAIL]: 'Email',                    // NEW: Email is now a component
  [COLUMNS.PUSH]: 'Push',
  [COLUMNS.RING_EN_ROUTE]: 'Ring (En Route, On Trip)',
  [COLUMNS.RING_MESSAGE_HUB]: 'Ring (Message Hub)',
  [COLUMNS.UBER_INTERSTITIAL]: 'Uber Interstitial',
  [COLUMNS.LANDING_PAGE]: 'Landing page',
  [COLUMNS.META_TBC]: 'Meta (TBC)',
  [COLUMNS.YOUTUBE_TBC]: 'YouTube (TBC)',
  [COLUMNS.COMMENTS]: 'Comments'
};

// =============================================================================
// MAIN PLUGIN LOGIC
// =============================================================================

figma.ui.onmessage = async function(msg) {
  try {
    if (msg.type === 'start-generation') {
      await generateFilesFromExcel(msg.excelData);
    }
    
    if (msg.type === 'validate-components') {
      validateLocalComponents();
    }
    
    if (msg.type === 'find-master-template') {
      findMasterTemplatePage();
    }
    
    if (msg.type === 'delete-master-template') {
      deleteMasterTemplatePage();
    }
    
    if (msg.type === 'cancel') {
      figma.closePlugin();
    }
  } catch (error) {
    figma.ui.postMessage({
      type: 'error',
      message: 'Plugin error: ' + error.message
    });
  }
};

async function generateFilesFromExcel(excelData) {
  try {
    // Step 1: Validate local components exist
    figma.ui.postMessage({ type: 'status', message: 'Validating local components...' });
    const componentValidation = validateLocalComponents();
    
    if (componentValidation.missing.length > 0) {
      throw new Error('Missing components: ' + componentValidation.missing.join(', ') + 
        '. Please copy these components to your file first.');
    }
    
    // Step 2: Process Excel data
    figma.ui.postMessage({ type: 'status', message: 'Processing Excel data...' });
    
    if (!excelData || excelData.length === 0) {
      throw new Error('No data found in the Excel file');
    }
    
    // Step 3: Process each row (skip header row)
    const dataRows = excelData.slice(1).filter(function(row) { return row && row.length > 0; });
    
    if (dataRows.length === 0) {
      throw new Error('No data rows found to process');
    }
    
    figma.ui.postMessage({ 
      type: 'status', 
      message: 'Found ' + dataRows.length + ' rows to process. Creating separate pages...'
    });
    
    let successCount = 0;
    let errorCount = 0;
    const createdPages = [];
    let firstCreatedPage = null;
    
    // Step 4: Process each row and create a separate page
    for (let i = 0; i < dataRows.length; i++) {
      const row = dataRows[i];
      
      try {
        const fileName = generateFileName(row);
        figma.ui.postMessage({ 
          type: 'status', 
          message: 'Processing row ' + (i + 1) + ' of ' + dataRows.length + ': ' + fileName
        });
        
        const page = await processRowAsPage(row, i + 1);
        if (page) {
          successCount++;
          createdPages.push(page.name);
          
          // Track the first successfully created page
          if (!firstCreatedPage) {
            firstCreatedPage = page;
          }
        }
        
      } catch (error) {
        console.error('Error processing row ' + (i + 1) + ':', error);
        errorCount++;
        
        figma.ui.postMessage({ 
          type: 'warning', 
          message: 'Row ' + (i + 1) + ' failed: ' + error.message
        });
      }
    }
    
    // Switch to the first created page (if any pages were created)
    if (firstCreatedPage) {
      figma.currentPage = firstCreatedPage;
      console.log('Switched to first created page:', firstCreatedPage.name);
    }
    
    // Final summary
    const summary = '✅ Created ' + successCount + ' page(s), ❌ ' + errorCount + ' failed.';
    figma.ui.postMessage({
      type: 'success',
      message: summary
    });
    
  } catch (error) {
    throw new Error('Failed to generate pages: ' + error.message);
  }
}

// =============================================================================
// EXCEL DATA PROCESSING
// =============================================================================

// Excel data is already parsed by SheetJS in the UI
// We just need to process the array of arrays that comes from the UI

function validateLocalComponents() {
  const found = [];
  const missing = [];
  
  // Get all components in current file
  const allComponents = figma.root.findAll(function(node) {
    return node.type === "COMPONENT";
  });
  
  console.log('Found ' + allComponents.length + ' total components in file');
  
  // Check each required component
  Object.entries(CONFIG.LOCAL_COMPONENT_NAMES).forEach(function(entry) {
    const componentType = entry[0];
    const expectedName = entry[1];
    
    // Look for component with matching name (flexible matching)
    const matchingComponent = allComponents.find(function(comp) {
      const compName = comp.name.toLowerCase();
      const expectedLower = expectedName.toLowerCase();
      
      // Try exact match first, then partial match
      return compName === expectedLower || 
             compName.includes(componentType.toLowerCase()) ||
             compName.includes(expectedName.split(' ')[0].toLowerCase());
    });
    
    if (matchingComponent) {
      found.push(componentType + ' (' + matchingComponent.name + ')');
      console.log('✅ Found component: ' + matchingComponent.name);
    } else {
      missing.push(componentType + ' (expected: ' + expectedName + ')');
      console.log('❌ Missing component: ' + expectedName);
    }
  });
  
  // Send validation result to UI
  figma.ui.postMessage({
    type: 'component-validation',
    found: found,
    missing: missing
  });
  
  return { found: found, missing: missing };
}

// =============================================================================
// ROW PROCESSING - UPDATED FOR SEPARATE PAGES APPROACH
// =============================================================================

async function processRowAsPage(row, rowNumber) {
  // Step 1: Generate file name from columns A, B, C, D
  const fileName = generateFileName(row);
  
  if (!fileName || fileName.trim() === '') {
    throw new Error('Could not generate valid file name from row data');
  }
  
  // Step 2: Identify which components to include (Email now included)
  const componentsToInclude = identifyComponents(row);
  
  if (componentsToInclude.length === 0) {
    console.log('Row ' + rowNumber + ': No components marked with "x", skipping');
    return null;
  }
  
  console.log('Row ' + rowNumber + ': Creating page "' + fileName + '" with components: ' + componentsToInclude.join(', '));
  
  // Step 3: Create new page for this row
  const page = figma.createPage();
  page.name = fileName;
  
  // Step 4: Copy components to the page
  let xOffset = 100;
  const yOffset = 100;
  
  for (let i = 0; i < componentsToInclude.length; i++) {
    const componentName = componentsToInclude[i];
    try {
      const componentInfo = await copyLocalComponentToPage(page, componentName, xOffset, yOffset);
      
      if (componentInfo.success) {
        console.log('✅ Successfully copied component: ' + componentName);
        xOffset += componentInfo.width + CONFIG.COMPONENT_SPACING;
      } else {
        console.warn('⚠️ Created placeholder for: ' + componentName);
        xOffset += 300 + CONFIG.COMPONENT_SPACING;
      }
      
    } catch (error) {
      console.error('❌ Failed to copy component ' + componentName + ':', error);
      xOffset += 300 + CONFIG.COMPONENT_SPACING;
    }
  }
  
  return page;
}

function generateFileName(row) {
  // UPDATED: Now includes column A (Account) + B (Trigger) + C (Key Message) + D (Dates)
  const account = (row[COLUMNS.ACCOUNT] || '').toString().trim();
  const trigger = (row[COLUMNS.TRIGGER] || '').toString().trim();
  const keyMessage = (row[COLUMNS.KEY_MESSAGE] || '').toString().trim();
  const dates = (row[COLUMNS.DATES] || '').toString().trim();
  
  // Clean and filter parts
  const parts = [account, trigger, keyMessage, dates]
    .filter(function(part) { return part && part !== '' && part.toLowerCase() !== 'x'; })
    .map(function(part) { return part.substring(0, CONFIG.MAX_FILENAME_PART_LENGTH); })
    .map(function(part) { return part.replace(/[^\w\s-]/g, '').trim(); });
  
  if (parts.length === 0) {
    return 'Generated File ' + Date.now();
  }
  
  let fileName = parts.join(CONFIG.FILENAME_SEPARATOR);
  
  if (CONFIG.ADD_TIMESTAMP) {
    const timestamp = new Date().toISOString().slice(11, 19).replace(/:/g, ''); // HH-MM-SS
    fileName += ' (' + timestamp + ')';
  }
  
  return fileName;
}

function identifyComponents(row) {
  const components = [];
  
  Object.entries(COMPONENT_NAMES).forEach(function(entry) {
    const columnIndex = entry[0];
    const componentName = entry[1];
    const cellValue = row[parseInt(columnIndex)];
    if (cellValue && cellValue.toString().toLowerCase().trim() === 'x') {
      components.push(componentName);
    }
  });
  
  return components;
}

// =============================================================================
// TEMPLATE FILE CREATION - NEW APPROACH
// =============================================================================

async function createTemplatePage(totalRows) {
  // Create a new page for the template
  const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, '').replace('T', '_');
  const templatePage = figma.createPage();
  templatePage.name = CONFIG.TEMPLATE_PAGE_PREFIX + '_' + timestamp;
  
  // Set the new page as current
  figma.currentPage = templatePage;
  
  // Add title and metadata
  await addTemplateHeader(templatePage, totalRows);
  
  return templatePage;
}

async function addTemplateHeader(templatePage, totalRows) {
  // Create header frame
  const headerFrame = figma.createFrame();
  headerFrame.name = 'Template Header';
  headerFrame.x = 50;
  headerFrame.y = 20;
  headerFrame.resize(800, 80);
  headerFrame.fills = [{ 
    type: 'SOLID', 
    color: { r: 0.95, g: 0.97, b: 1 } // Light blue background
  }];
  
  // Add title
  await addTextToFrame(headerFrame, 'Google Sheets Generated Template', 20, 15, 24, { r: 0.1, g: 0.1, b: 0.1 });
  await addTextToFrame(headerFrame, 'Generated: ' + new Date().toLocaleString(), 20, 45, 14, { r: 0.5, g: 0.5, b: 0.5 });
  await addTextToFrame(headerFrame, 'Total Sections: ' + totalRows, 300, 45, 14, { r: 0.5, g: 0.5, b: 0.5 });
  
  templatePage.appendChild(headerFrame);
  
  return 100; // Return height used
}

async function createRowSection(templatePage, fileName, componentsToInclude, rowNumber, yOffset) {
  // Create section frame
  const sectionFrame = figma.createFrame();
  sectionFrame.name = 'Section ' + rowNumber + ': ' + fileName;
  sectionFrame.x = 50;
  sectionFrame.y = yOffset;
  
  // Calculate required height based on components
  const sectionHeight = Math.max(150, (componentsToInclude.length * CONFIG.COMPONENT_SPACING) + 100);
  sectionFrame.resize(1200, sectionHeight);
  
  sectionFrame.fills = [{ 
    type: 'SOLID', 
    color: { r: 0.98, g: 0.98, b: 0.98 } 
  }];
  sectionFrame.strokes = [{ 
    type: 'SOLID', 
    color: { r: 0.8, g: 0.8, b: 0.8 } 
  }];
  sectionFrame.strokeWeight = 1;
  
  // Add section title
  await addTextToFrame(sectionFrame, fileName, 20, 15, 18, { r: 0.1, g: 0.1, b: 0.1 });
  await addTextToFrame(sectionFrame, 'Components: ' + componentsToInclude.join(', '), 20, 45, 12, { r: 0.4, g: 0.4, b: 0.4 });
  
  // Add separator line
  const separatorLine = figma.createLine();
  separatorLine.x = 70;
  separatorLine.y = yOffset + 70;
  separatorLine.resize(1100, 0);
  separatorLine.strokes = [{ type: 'SOLID', color: { r: 0.7, g: 0.7, b: 0.7 } }];
  templatePage.appendChild(separatorLine);
  
  // Copy components to section
  await copyComponentsToSection(sectionFrame, componentsToInclude, rowNumber);
  
  templatePage.appendChild(sectionFrame);
  
  return { height: sectionHeight };
}

async function copyComponentsToSection(sectionFrame, componentNames, rowNumber) {
  figma.ui.postMessage({ 
    type: 'status', 
    message: 'Adding ' + componentNames.length + ' components to section ' + rowNumber + '...'
  });
  
  let xOffset = 30; // Horizontal positioning within section
  const yOffsetInSection = 80; // Start below title
  
  for (let i = 0; i < componentNames.length; i++) {
    const componentName = componentNames[i];
    try {
      const componentInfo = await copyLocalComponent(sectionFrame, componentName, xOffset, yOffsetInSection);
      
      if (componentInfo.success) {
        console.log('✅ Successfully copied component: ' + componentName);
        xOffset += componentInfo.width + 20; // Move next component to the right
      } else {
        console.warn('⚠️ Created placeholder for: ' + componentName);
        xOffset += 320; // Standard placeholder width + margin
      }
      
    } catch (error) {
      console.error('❌ Failed to copy component ' + componentName + ':', error);
      
      // Create error placeholder
      await createErrorPlaceholder(sectionFrame, componentName, xOffset, yOffsetInSection, error.message);
      xOffset += 320; // Standard error placeholder width + margin
    }
  }
}

async function addTemplateInstructions(templatePage, successCount, errorCount, yOffset) {
  // Create instructions frame
  const instructionsFrame = figma.createFrame();
  instructionsFrame.name = 'Instructions';
  instructionsFrame.x = 50;
  instructionsFrame.y = yOffset + 50;
  instructionsFrame.resize(800, 200);
  instructionsFrame.fills = [{ 
    type: 'SOLID', 
    color: { r: 0.95, g: 1, b: 0.95 } // Light green background
  }];
  
  // Add instructions
  await addTextToFrame(instructionsFrame, '📋 Template Creation Complete!', 20, 15, 18, { r: 0.1, g: 0.5, b: 0.1 });
  await addTextToFrame(instructionsFrame, '✅ Successfully generated: ' + successCount + ' sections', 20, 45, 14, { r: 0.1, g: 0.1, b: 0.1 });
  
  if (errorCount > 0) {
    await addTextToFrame(instructionsFrame, '❌ Failed sections: ' + errorCount, 20, 65, 14, { r: 0.8, g: 0.2, b: 0.2 });
  }
  
  await addTextToFrame(instructionsFrame, '', 20, 85, 14, { r: 0.1, g: 0.1, b: 0.1 });
  await addTextToFrame(instructionsFrame, '🎯 Next Steps:', 20, 105, 16, { r: 0.1, g: 0.4, b: 0.1 });
  await addTextToFrame(instructionsFrame, '1. Review each section above', 20, 130, 12, { r: 0.1, g: 0.1, b: 0.1 });
  await addTextToFrame(instructionsFrame, '2. Copy individual sections to new files as needed', 20, 150, 12, { r: 0.1, g: 0.1, b: 0.1 });
  await addTextToFrame(instructionsFrame, '3. Or save this entire page as your master template', 20, 170, 12, { r: 0.1, g: 0.1, b: 0.1 });
  
  templatePage.appendChild(instructionsFrame);
}

// =============================================================================
// LOCAL COMPONENT COPYING LOGIC - UPDATED
// =============================================================================

async function copyLocalComponentToPage(page, componentName, x, y) {
  // Find the component in current file
  const localComponent = findLocalComponent(componentName);
  
  if (localComponent) {
    try {
      // Create instance from local component
      const instance = localComponent.createInstance();
      instance.x = x;
      instance.y = y;
      instance.name = componentName + ' Instance';
      
      // Get component dimensions for layout calculation
      const componentWidth = localComponent.width || 300;
      const componentHeight = localComponent.height || 150;
      
      page.appendChild(instance);
      return { 
        success: true, 
        width: componentWidth, 
        height: componentHeight 
      };
      
    } catch (error) {
      throw new Error('Failed to create instance: ' + error.message);
    }
  } else {
    // Create placeholder if component not found
    await createPlaceholderOnPage(page, componentName, x, y);
    return { 
      success: false, 
      width: 300, 
      height: 150 
    };
  }
}

function findLocalComponent(componentName) {
  // Get all components in current file
  const allComponents = figma.root.findAll(function(node) {
    return node.type === "COMPONENT";
  });
  
  // Look for component by expected name first
  const expectedName = CONFIG.LOCAL_COMPONENT_NAMES[componentName];
  if (expectedName) {
    const exactMatch = allComponents.find(function(comp) {
      return comp.name.toLowerCase() === expectedName.toLowerCase();
    });
    if (exactMatch) return exactMatch;
  }
  
  // Flexible search - look for components containing the component type name
  const flexibleMatch = allComponents.find(function(comp) {
    const compName = comp.name.toLowerCase();
    const searchName = componentName.toLowerCase();
    
    // Try different matching strategies
    return compName.includes(searchName) ||
           compName.includes(searchName.split(' ')[0]) ||
           searchName.includes(compName.split(' ')[0]);
  });
  
  if (flexibleMatch) {
    console.log('Found flexible match for "' + componentName + '": ' + flexibleMatch.name);
    return flexibleMatch;
  }
  
  console.warn('No local component found for: ' + componentName);
  return null;
}

async function createPlaceholderOnPage(page, componentName, x, y) {
  // Create placeholder frame
  const frame = figma.createFrame();
  frame.name = componentName + ' (Placeholder)';
  frame.x = x;
  frame.y = y;
  frame.resize(300, 150);
  frame.fills = [{ 
    type: 'SOLID', 
    color: { r: 0.9, g: 0.9, b: 0.9 } 
  }];
  frame.strokes = [{ 
    type: 'SOLID', 
    color: { r: 0.7, g: 0.7, b: 0.7 } 
  }];
  frame.strokeWeight = 2;
  frame.dashPattern = [5, 5];
  
  // Add component name text
  await addTextToPage(frame, componentName, 10, 10);
  await addTextToPage(frame, '(Component not found)', 10, 40, 12, { r: 0.6, g: 0.6, b: 0.6 });
  await addTextToPage(frame, 'Copy to current file', 10, 60, 11, { r: 0.5, g: 0.5, b: 0.8 });
  
  page.appendChild(frame);
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

async function addTextToPage(frame, text, x, y, fontSize, color) {
  fontSize = fontSize || 16;
  color = color || { r: 0, g: 0, b: 0 };
  
  try {
    // Load font (try to load a common font, fallback to default)
    try {
      await figma.loadFontAsync({ family: "Inter", style: "Regular" });
    } catch (fontError) {
      try {
        await figma.loadFontAsync({ family: "Roboto", style: "Regular" });
      } catch (fallbackError) {
        // Use default font
      }
    }
    
    const textNode = figma.createText();
    textNode.characters = text;
    textNode.x = x;
    textNode.y = y;
    textNode.fontSize = fontSize;
    textNode.fills = [{ type: 'SOLID', color: color }];
    
    frame.appendChild(textNode);
    return textNode;
  } catch (error) {
    console.error('Failed to add text:', error);
  }
}

// =============================================================================
// MASTER TEMPLATES PAGE CLEANUP
// =============================================================================

function findMasterTemplatePage() {
  // Find the MASTER TEMPLATES page
  const masterPage = figma.root.children.find(function(page) {
    return page.name === CONFIG.MASTER_TEMPLATES_PAGE;
  });
  
  if (!masterPage) {
    figma.ui.postMessage({
      type: 'master-template-found',
      found: false
    });
    return;
  }
  
  // Send page info to UI
  figma.ui.postMessage({
    type: 'master-template-found',
    found: true,
    page: {
      id: masterPage.id,
      name: masterPage.name
    }
  });
}

function deleteMasterTemplatePage() {
  try {
    // Find the MASTER TEMPLATES page
    const masterPage = figma.root.children.find(function(page) {
      return page.name === CONFIG.MASTER_TEMPLATES_PAGE;
    });
    
    if (!masterPage) {
      figma.ui.postMessage({
        type: 'error',
        message: 'MASTER TEMPLATES page not found'
      });
      return;
    }
    
    // Check if this is the only page in the document
    if (figma.root.children.length === 1) {
      figma.ui.postMessage({
        type: 'error',
        message: '⚠️ Cannot delete MASTER TEMPLATES page: It\'s the only page in the document. Please create at least one other page first.'
      });
      return;
    }
    
    const pageName = masterPage.name;
    
    // Check if MASTER TEMPLATES is the currently active page
    if (figma.currentPage.id === masterPage.id) {
      // Find another page to switch to (the first page that isn't the master template page)
      const otherPage = figma.root.children.find(function(page) {
        return page.id !== masterPage.id;
      });
      
      if (otherPage) {
        figma.currentPage = otherPage;
        console.log('Switched to page:', otherPage.name);
      }
    }
    
    // Delete the master template page
    masterPage.remove();
    
    figma.ui.postMessage({
      type: 'success',
      message: '✅ Successfully deleted "' + pageName + '" page'
    });
    
    console.log('Deleted master template page:', pageName);
    
  } catch (error) {
    figma.ui.postMessage({
      type: 'error',
      message: 'Failed to delete MASTER TEMPLATES page: ' + error.message
    });
  }
}

// Initialize plugin
figma.ui.postMessage({ type: 'ready' });
console.log('Excel Component Generator (Local Components Version) Loaded');
