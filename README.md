# Form Builder Web Application

A modern, interactive form builder application that allows users to drag-and-drop form fields, customize field properties, and create dynamic forms with a clean, professional UI.

## Features

### 1. **Drag-and-Drop Field System**
- 24+ different field types available in the sidebar
- Drag fields from the left panel to the main canvas
- Visual feedback during drag operations
- Fields include: Single Line, Multi Line, Number, Date, Email, Checkbox, Radio, Dropdown, and more

### 2. **Field Types Supported**
- **Basic Input**: Single Line, Multi Line, Number, Decimal
- **Contact**: Name, Email, Phone, Address, Website
- **Date/Time**: Date, Time, Date-Time
- **Selection**: Dropdown, Radio, Multiple Choice, Checkbox
- **Financial**: Currency
- **File/Media**: File Upload, Image Upload
- **Organization**: Section, Page Break
- **Ratings**: Slider, Rating
- **Other**: Description, Unique ID

### 3. **Field Editing**
- Click any field to select it and view properties
- Edit field label, placeholder text, and required status
- Configure options for dropdown/radio/checkbox fields
- Add, edit, or remove choice options dynamically
- Delete fields individually

### 4. **Properties Panel**
- Real-time updates as you edit field properties
- Quick access to field settings without modal dialogs
- Live preview of changes in the form

### 5. **Modern UI**
- Clean, card-based layout inspired by professional form builders
- Responsive design with smooth animations
- Professional color scheme (blue accent colors)
- Intuitive navigation with tabs
- Custom scrollbars for better aesthetics

### 6. **Form Management**
- Edit form title directly on the canvas
- Local storage persistence (optional)
- Pre-populated example form (Asset Request Form)
- Clear visual feedback for interactions

## Tech Stack

- **HTML5**: Semantic markup for accessibility
- **CSS3**: Modern styling with custom properties (CSS variables)
  - Flexbox and Grid layouts
  - Smooth transitions and animations
  - Card-based design patterns
- **JavaScript (Vanilla)**: 
  - No frameworks or dependencies
  - Drag-and-drop API
  - DOM manipulation
  - Local storage for state persistence
  - Object-oriented approach with FormBuilder class

## File Structure

```
form-builder/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling
├── script.js       # Interactive functionality
└── README.md       # Documentation
```

## Quick Start

1. Open `index.html` in a modern web browser
2. Drag fields from the left sidebar to the form canvas
3. Click any field to select it and edit its properties
4. Use the modal dialog for detailed field configuration
5. Click "Delete" to remove unwanted fields
6. Form data is saved to browser's local storage automatically

## Usage Guide

### Adding Fields
1. Locate the desired field type in the left sidebar under "Basic Fields"
2. Click and drag the field to the main canvas area
3. The field will be added to your form with default settings

### Editing Fields
**Method 1: Quick Edit (Properties Panel)**
1. Click on any field in the form
2. The field is highlighted with a blue border
3. The properties panel on the right shows editable options
4. Edit label, placeholder, and required status in real-time

**Method 2: Advanced Edit (Modal Dialog)**
1. Click "Edit Field" button in the properties panel, or
2. Double-click the field for full editing capabilities
3. Configure field label, placeholder, required status
4. For choice fields (dropdown, radio, checkbox):
   - View existing options
   - Add new options with "+ Add Option"
   - Remove options with the "Remove" button
5. Click "Save Changes" to apply modifications
6. Click "Delete" if you want to remove the field entirely

### Managing Form Title
- Click the form title "Asset Request Form" to edit it
- The title is updated in real-time
- Changes are automatically saved

### Navigation & Tabs
The top navigation includes tabs for:
- **Builder**: Main form building interface (active by default)
- **Rules**: Configure conditional logic
- **Settings**: Form-wide settings
- **Themes**: Customize form appearance
- **Share**: Share form with others
- **Integrations**: Connect with external services
- **Approvals**: Setup approval workflows

Special buttons:
- **All Entries**: View submitted form responses
- **Access Form**: Get shareable link for the form

## Keyboard & Mouse Interactions

| Action | Result |
|--------|--------|
| **Drag field** | Add field to form |
| **Click field** | Select and show properties |
| **Click Edit Field** | Open advanced editor modal |
| **Click Delete** | Remove field from form |
| **Click form title** | Edit title text |
| **Hover over field** | Visual highlight |

## Customization

### Color Scheme
Edit CSS variables in `styles.css` (root section):
```css
:root {
    --primary-color: #00B4D8;
    --secondary-color: #0077B6;
    --success-color: #06A77D;
    --danger-color: #E63946;
    /* ... more variables ... */
}
```

### Adding New Field Types
1. Add field item HTML in the sidebar section of `index.html`
2. Create a case in the `generateFieldHTML()` method in `script.js`
3. Add default label in `getDefaultLabel()` method
4. Update `handleTabClick()` if needed for special display logic

### Persistent Storage
Uncomment the `renderAllFields()` call in `loadFormState()` in `script.js` to enable loading previously saved forms on page reload.

## Browser Compatibility

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (may need prefix for some CSS)
- IE 11: ❌ Not supported (uses modern JavaScript features)

## Features & Capabilities

✅ 24+ field types
✅ Drag-and-drop interface
✅ In-line field editing
✅ Modal dialog for advanced options
✅ Add/remove/edit choice options
✅ Required field validation
✅ Placeholder text support
✅ Live form preview
✅ Local storage persistence
✅ Responsive design
✅ Keyboard accessible
✅ Clean, modern UI
✅ No external dependencies

## Future Enhancement Ideas

- [ ] Undo/Redo functionality
- [ ] Field reordering (drag to rearrange)
- [ ] Conditional field visibility
- [ ] Form branching/skip logic
- [ ] Field templates
- [ ] Export form as JSON
- [ ] Form submission handling
- [ ] Multi-page forms
- [ ] Custom field validation rules
- [ ] Analytics dashboard

## Code Architecture

### FormBuilder Class
The application uses a single `FormBuilder` class that manages:
- **Event Listeners**: Drag-drop, click, and modal interactions
- **Field Management**: Adding, updating, deleting fields
- **Rendering**: Converting field data to HTML
- **State Persistence**: Saving/loading form state
- **UI Interactions**: Properties panel and modal dialogs

### Key Methods
- `addFieldToForm()`: Add new field to form
- `renderField()`: Render individual field to canvas
- `selectField()`: Select and show field properties
- `showProperties()`: Display field properties panel
- `editFieldModal()`: Open advanced editing modal
- `saveFieldChanges()`: Save field modifications
- `deleteField()`: Remove field from form
- `saveFormState()`: Persist form data to localStorage

## License

This project is free to use and modify for personal or commercial purposes.

## Support

For questions or issues, please refer to the code comments or create an issue in your repository.

---

**Enjoy building beautiful forms!** 🎨📝
