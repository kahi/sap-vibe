# SAPUI5 Floorplans

A clean, modern SAPUI5 application showcasing SAP Fiori floorplan patterns with proper MVC architecture.

## Project Structure

```
webapp/
├── floorplans/           # Floorplan implementations
│   └── objectPage/       # Object Page floorplan
│       ├── ObjectPage.view.xml
│       └── ObjectPage.controller.js
├── view/
│   └── App.view.xml      # Main application shell with navigation
├── controller/
│   └── App.controller.js # Main app controller
├── i18n/                 # Internationalization
│   └── i18n.properties
├── model/
│   └── models.js         # Data models
├── Component.js          # Application component
├── manifest.json         # Application descriptor
└── index.html           # Entry point
```

## Features

### ✅ Clean Architecture
- **XML Views** - Declarative UI structure (no HTML files)
- **Separate Controllers** - Logic separated from presentation
- **Proper MVC** - Following SAPUI5 best practices
- **Component-based** - Proper initialization via Component.js
- **Routing** - Manifest-based routing configuration

### ✅ Object Page Floorplan
Based on SAP Fiori design guidelines:
- Dynamic header with expanded/snapped states
- Header facets with key information
- Multiple sections with subsections
- Responsive design
- Action buttons in header

## Running the Application

1. **Prerequisites**
   - Web server (e.g., `npx http-server`)
   - Modern web browser

2. **Start the application**
   ```bash
   npx http-server -p 8080
   ```

3. **Access the application**
   ```
   http://localhost:8080/webapp/
   ```

## Available Routes

- `/` - Home page with floorplan navigation
- `/floorplans/objectPage` - Object Page example (Employee Profile)

## Floorplans

### Object Page
**URL:** `/floorplans/objectPage`

An employee profile page demonstrating:
- **Dynamic Header** - Shows employee name and title
- **Header Content** - Key employee information (ID, department, email, etc.)
- **Sections:**
  - Personal Information (Basic Info & Contact)
  - Employment Details (Position info)
  - Performance (Reviews table)
  - Documents (Attachments list)

**Based on:** [SAPUI5 Object Page Layout](https://ui5.sap.com/#/entity/sap.uxap.ObjectPageLayout)

## Adding New Floorplans

1. Create directory under `webapp/floorplans/[floorplanName]/`
2. Add View: `[FloorplanName].view.xml`
3. Add Controller: `[FloorplanName].controller.js`
4. Update `manifest.json` with route and target
5. Add navigation item in `App.view.xml`
6. Add i18n texts in `i18n.properties`

## Technologies

- **SAPUI5** (OpenUI5 SDK)
- **sap.m** - Mobile library
- **sap.uxap** - Object Page layout
- **sap.ui.layout** - Layout controls
- **Theme:** SAP Horizon

## Best Practices Implemented

✅ XML views instead of HTML  
✅ Separate controller files  
✅ Component-based initialization  
✅ Manifest-based routing  
✅ i18n support  
✅ Responsive design  
✅ SAP Fiori floorplan patterns  
✅ Clean project structure  

