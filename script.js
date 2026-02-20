// Form Builder Application
class FormBuilder {
    constructor() {
        this.formFields = [];
        this.nextFieldId = 7;
        this.currentEditingField = null;
        this.draggedElement = null;

        this.initElements();
        this.setupEventListeners();
        this.loadFormState();
    }

    initElements() {
        this.canvas = document.getElementById('formFields');
        this.dropZone = document.getElementById('dropZone');
        this.propertiesPanel = document.getElementById('propertiesPanel');
        this.propertiesContent = document.getElementById('propertiesContent');
        this.modal = document.getElementById('editModal');
        this.fieldItems = document.querySelectorAll('.field-item');
        this.closePropertiesBtn = document.getElementById('closeProperties');
        this.modalCloseBtn = document.getElementById('modalClose');
        this.deleteFieldBtn = document.getElementById('deleteFieldBtn');
        this.saveFieldBtn = document.getElementById('saveFieldBtn');
        this.addOptionBtn = document.getElementById('addOptionBtn');
        this.navTabs = document.querySelectorAll('.nav-tab');
        this.formTitle = document.querySelector('.form-title');
    }

    setupEventListeners() {
        // Drag and drop from sidebar
        this.fieldItems.forEach(item => {
            item.addEventListener('dragstart', (e) => this.handleDragStart(e));
            item.addEventListener('dragend', (e) => this.handleDragEnd(e));
        });

        // Canvas drop areas
        this.canvas.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.canvas.addEventListener('drop', (e) => this.handleDrop(e));
        this.canvas.addEventListener('dragenter', (e) => this.handleDragEnter(e));
        this.canvas.addEventListener('dragleave', (e) => this.handleDragLeave(e));

        this.dropZone.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.dropZone.addEventListener('drop', (e) => this.handleDrop(e));

        // Modal controls
        this.modalCloseBtn.addEventListener('click', () => this.closeModal());
        this.deleteFieldBtn.addEventListener('click', () => this.deleteField());
        this.saveFieldBtn.addEventListener('click', () => this.saveFieldChanges());
        this.addOptionBtn.addEventListener('click', () => this.addOption());
        this.closePropertiesBtn.addEventListener('click', () => this.closeProperties());

        // Form title editing
        this.formTitle.addEventListener('blur', () => this.saveFormState());

        // Navigation tabs
        this.navTabs.forEach(tab => {
            tab.addEventListener('click', (e) => this.handleTabClick(e));
        });

        // Download button
        const downloadBtn = document.getElementById('downloadFormBtn');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => this.downloadForm());
        }

        // Edit field button in properties
        const editFieldBtn = document.getElementById('editFieldModalBtn');
        if (editFieldBtn) {
            editFieldBtn.addEventListener('click', () => {
                if (this.currentEditingField) {
                    this.editFieldModal(this.currentEditingField.id);
                }
            });
        }
    }

    handleDragStart(e) {
        this.draggedElement = e.target.closest('.field-item');
        this.draggedElement.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'copy';
        e.dataTransfer.setData('fieldType', e.target.closest('.field-item').dataset.fieldType);
    }

    handleDragEnd(e) {
        this.draggedElement.classList.remove('dragging');
        this.draggedElement = null;
    }

    handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
    }

    handleDragEnter(e) {
        if (e.target === this.dropZone || e.target === this.canvas) {
            this.dropZone.classList.add('drag-over');
        }
    }

    handleDragLeave(e) {
        if (e.target === this.dropZone || e.target === this.canvas) {
            this.dropZone.classList.remove('drag-over');
        }
    }

    handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        this.dropZone.classList.remove('drag-over');

        const fieldType = e.dataTransfer.getData('fieldType');
        if (fieldType) {
            this.addFieldToForm(fieldType);
        }
    }

    addFieldToForm(fieldType) {
        const fieldId = this.nextFieldId++;
        const fieldData = {
            id: fieldId,
            type: fieldType,
            label: this.getDefaultLabel(fieldType),
            placeholder: '',
            required: false,
            options: this.getDefaultOptions(fieldType)
        };

        this.formFields.push(fieldData);
        this.renderField(fieldData);
        this.saveFormState();
    }

    getDefaultLabel(fieldType) {
        const labels = {
            singleline: 'Single Line Field',
            multiline: 'Multi Line Field',
            number: 'Number',
            decimal: 'Decimal',
            name: 'Full Name',
            address: 'Address',
            phone: 'Phone Number',
            email: 'Email Address',
            date: 'Date',
            time: 'Time',
            datetime: 'Date and Time',
            dropdown: 'Select an option',
            radio: 'Choose one',
            multiplechoice: 'Multiple Choice',
            checkbox: 'Checkboxes',
            website: 'Website URL',
            currency: 'Currency',
            fileupload: 'Upload File',
            imageupload: 'Upload Image',
            section: 'Section Title',
            pagebreak: 'Page Break',
            slider: 'Slider',
            rating: 'Rating',
            description: 'Description',
            uniqueid: 'Unique ID'
        };
        return labels[fieldType] || 'New Field';
    }

    getDefaultOptions(fieldType) {
        if (['dropdown', 'radio', 'multiplechoice', 'checkbox'].includes(fieldType)) {
            return ['Option 1', 'Option 2', 'Option 3'];
        }
        return [];
    }

    renderField(fieldData) {
        const html = this.generateFieldHTML(fieldData);
        const fieldElement = document.createElement('div');
        fieldElement.innerHTML = html;
        fieldElement.querySelector('.form-field').addEventListener('click', () => {
            this.selectField(fieldData.id);
        });

        this.canvas.appendChild(fieldElement);
    }

    generateFieldHTML(fieldData) {
        const { id, type, label, placeholder, required, options } = fieldData;
        const requiredMark = required ? '<span class="required">*</span>' : '';
        let inputHTML = '';

        switch (type) {
            case 'singleline':
            case 'email':
            case 'phone':
            case 'website':
            case 'currency':
                inputHTML = `<input type="text" placeholder="${placeholder}" data-field-id="${id}">`;
                break;
            case 'multiline':
            case 'description':
                inputHTML = `<textarea placeholder="${placeholder}" data-field-id="${id}"></textarea>`;
                break;
            case 'number':
                inputHTML = `<input type="number" placeholder="${placeholder}" data-field-id="${id}">`;
                break;
            case 'decimal':
                inputHTML = `<input type="number" step="0.01" placeholder="${placeholder}" data-field-id="${id}">`;
                break;
            case 'name':
                inputHTML = `
                    <div class="name-inputs">
                        <input type="text" placeholder="First" class="name-input">
                        <input type="text" placeholder="Last" class="name-input">
                    </div>
                `;
                break;
            case 'address':
                inputHTML = `<input type="text" placeholder="Enter full address" data-field-id="${id}">`;
                break;
            case 'date':
                inputHTML = `<input type="date" data-field-id="${id}">`;
                break;
            case 'time':
                inputHTML = `<input type="time" data-field-id="${id}">`;
                break;
            case 'datetime':
                inputHTML = `<input type="datetime-local" data-field-id="${id}">`;
                break;
            case 'fileupload':
                inputHTML = `<input type="file" data-field-id="${id}">`;
                break;
            case 'imageupload':
                inputHTML = `<input type="file" accept="image/*" data-field-id="${id}">`;
                break;
            case 'dropdown':
                inputHTML = `
                    <select data-field-id="${id}">
                        <option>Select an option</option>
                        ${options.map((opt, idx) => `<option value="${idx}">${opt}</option>`).join('')}
                    </select>
                `;
                break;
            case 'radio':
            case 'multiplechoice':
                inputHTML = `
                    <div class="radio-group">
                        ${options.map((opt, idx) => `
                            <label class="radio-item">
                                <input type="radio" name="field-${id}" value="${idx}"> ${opt}
                            </label>
                        `).join('')}
                    </div>
                `;
                break;
            case 'checkbox':
                inputHTML = `
                    <div class="checkbox-group">
                        ${options.map((opt, idx) => `
                            <label class="checkbox-item">
                                <input type="checkbox" value="${idx}"> ${opt}
                            </label>
                        `).join('')}
                    </div>
                `;
                break;
            case 'slider':
                inputHTML = `<input type="range" min="0" max="100" data-field-id="${id}">`;
                break;
            case 'rating':
                inputHTML = `
                    <div class="rating-group">
                        ${[1, 2, 3, 4, 5].map(i => `
                            <label class="rating-item">
                                <input type="radio" name="rating-${id}" value="${i}"> ★
                            </label>
                        `).join('')}
                    </div>
                `;
                break;
            case 'section':
                return `
                    <div class="form-field" data-field-id="${id}">
                        <h3 class="section-heading">${label}</h3>
                    </div>
                `;
            case 'pagebreak':
                return `
                    <div class="form-field page-break" data-field-id="${id}">
                        <p class="page-break-label">--- Page Break ---</p>
                    </div>
                `;
            case 'uniqueid':
                inputHTML = `<input type="text" readonly data-field-id="${id}" value="ID-${Date.now()}">`;
                break;
        }

        return `
            <div class="form-field" data-field-id="${id}">
                <label class="field-label">${label} ${requiredMark}</label>
                ${inputHTML}
            </div>
        `;
    }

    selectField(fieldId) {
        // Remove previous selection
        document.querySelectorAll('.form-field.selected').forEach(el => {
            el.classList.remove('selected');
        });

        // Select new field
        const fieldElement = document.querySelector(`[data-field-id="${fieldId}"]`);
        if (fieldElement) {
            fieldElement.classList.add('selected');
        }

        // Find field data
        const fieldData = this.formFields.find(f => f.id === fieldId);
        if (fieldData) {
            this.currentEditingField = fieldData;
            this.showProperties(fieldData);
        }
    }

    showProperties(fieldData) {
        this.propertiesContent.innerHTML = `
            <div class="form-group">
                <label>Field Type</label>
                <p style="padding: 0.75rem; background-color: #F8FAFC; border-radius: 4px; color: var(--text-secondary);">
                    ${this.getDefaultLabel(fieldData.type)}
                </p>
            </div>
            <div class="form-group">
                <label>Field Label</label>
                <input type="text" id="propLabel" value="${escapeHtml(fieldData.label)}">
            </div>
            <div class="form-group">
                <label>Placeholder</label>
                <input type="text" id="propPlaceholder" value="${escapeHtml(fieldData.placeholder)}">
            </div>
            <div class="form-group">
                <label>
                    <input type="checkbox" id="propRequired" ${fieldData.required ? 'checked' : ''}>
                    Required Field
                </label>
            </div>
        `;

        // Save on change
        const propLabel = this.propertiesContent.querySelector('#propLabel');
        const propPlaceholder = this.propertiesContent.querySelector('#propPlaceholder');
        const propRequired = this.propertiesContent.querySelector('#propRequired');

        propLabel.addEventListener('change', (e) => {
            fieldData.label = e.target.value;
            this.updateFieldRendering(fieldData.id);
            this.saveFormState();
        });

        propPlaceholder.addEventListener('change', (e) => {
            fieldData.placeholder = e.target.value;
            this.updateFieldRendering(fieldData.id);
            this.saveFormState();
        });

        propRequired.addEventListener('change', (e) => {
            fieldData.required = e.target.checked;
            this.updateFieldRendering(fieldData.id);
            this.saveFormState();
        });
    }

    editFieldModal(fieldId) {
        const fieldData = this.formFields.find(f => f.id === fieldId);
        if (!fieldData) return;

        document.getElementById('modalTitle').textContent = `Edit ${this.getDefaultLabel(fieldData.type)}`;
        document.getElementById('fieldLabel').value = fieldData.label;
        document.getElementById('fieldPlaceholder').value = fieldData.placeholder;
        document.getElementById('fieldRequired').checked = fieldData.required;

        // Show options for choice fields
        const optionsGroup = document.getElementById('optionsGroup');
        if (['dropdown', 'radio', 'multiplechoice', 'checkbox'].includes(fieldData.type)) {
            optionsGroup.style.display = 'block';
            this.renderOptions(fieldData.options);
        } else {
            optionsGroup.style.display = 'none';
        }

        this.modal.classList.add('active');
    }

    renderOptions(options) {
        const container = document.getElementById('optionsList');
        container.innerHTML = '';
        options.forEach((option, idx) => {
            const optionItem = document.createElement('div');
            optionItem.className = 'option-item';
            optionItem.innerHTML = `
                <input type="text" value="${option}" data-option-index="${idx}">
                <button onclick="formBuilder.removeOption(${idx})">Remove</button>
            `;
            optionItem.querySelector('input').addEventListener('change', (e) => {
                this.currentEditingField.options[idx] = e.target.value;
            });
            container.appendChild(optionItem);
        });
    }

    addOption() {
        if (this.currentEditingField && this.currentEditingField.options) {
            this.currentEditingField.options.push('New Option');
            this.renderOptions(this.currentEditingField.options);
        }
    }

    removeOption(idx) {
        if (this.currentEditingField && this.currentEditingField.options) {
            this.currentEditingField.options.splice(idx, 1);
            this.renderOptions(this.currentEditingField.options);
            this.addOptionBtn.click();
        }
    }

    saveFieldChanges() {
        if (!this.currentEditingField) return;

        this.currentEditingField.label = document.getElementById('fieldLabel').value;
        this.currentEditingField.placeholder = document.getElementById('fieldPlaceholder').value;
        this.currentEditingField.required = document.getElementById('fieldRequired').checked;

        this.updateFieldRendering(this.currentEditingField.id);
        this.saveFormState();
        this.closeModal();
        this.showProperties(this.currentEditingField);
    }

    updateFieldRendering(fieldId) {
        const fieldElement = document.querySelector(`[data-field-id="${fieldId}"]`);
        const fieldData = this.formFields.find(f => f.id === fieldId);

        if (fieldElement && fieldData) {
            const html = this.generateFieldHTML(fieldData);
            const newElement = document.createElement('div');
            newElement.innerHTML = html;
            fieldElement.replaceWith(newElement.firstElementChild);

            // Re-add selection if this field was selected
            if (this.currentEditingField && this.currentEditingField.id === fieldId) {
                newElement.firstElementChild.classList.add('selected');
                newElement.firstElementChild.addEventListener('click', () => {
                    this.selectField(fieldId);
                });
            }
        }
    }

    deleteField() {
        if (!this.currentEditingField) return;

        const fieldId = this.currentEditingField.id;
        this.formFields = this.formFields.filter(f => f.id !== fieldId);

        const fieldElement = document.querySelector(`[data-field-id="${fieldId}"]`);
        if (fieldElement) {
            fieldElement.remove();
        }

        this.closeModal();
        this.closeProperties();
        this.saveFormState();
    }

    closeModal() {
        this.modal.classList.remove('active');
    }

    closeProperties() {
        document.querySelectorAll('.form-field.selected').forEach(el => {
            el.classList.remove('selected');
        });
        this.currentEditingField = null;
        this.propertiesContent.innerHTML = '<p class="empty-state">Select a field to edit its properties</p>';
    }

    handleTabClick(e) {
        this.navTabs.forEach(tab => tab.classList.remove('active'));
        e.target.classList.add('active');
        const tabName = e.target.dataset.tab;
        
        // Show feedback for tab selection
        let message = '';
        switch(tabName) {
            case 'builder':
                message = 'Form Builder - Drag fields to create your form';
                break;
            case 'rules':
                message = 'Rules - Set up conditional logic for your form';
                break;
            case 'settings':
                message = 'Settings - Configure form-wide settings';
                break;
            case 'themes':
                message = 'Themes - Customize the form appearance';
                break;
            case 'share':
                message = 'Share - Get a link to share your form';
                break;
            case 'integrations':
                message = 'Integrations - Connect with external services';
                break;
            case 'approvals':
                message = 'Approvals - Setup approval workflows';
                break;
        }
        
        if (message && tabName !== 'builder') {
            alert(message + '\n\n(Coming soon - currently on Builder tab)');
            this.navTabs.forEach(tab => tab.classList.remove('active'));
            document.querySelector('[data-tab="builder"]').classList.add('active');
        }
    }

    downloadForm() {
        const formData = {
            title: this.formTitle.textContent,
            fields: this.formFields,
            exportDate: new Date().toLocaleString()
        };

        const content = JSON.stringify(formData, null, 2);
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
        element.setAttribute('download', `${this.formTitle.textContent.toLowerCase().replace(/\s+/g, '-')}-form.json`);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);

        // Also provide HTML export option
        setTimeout(() => {
            const exportHTML = confirm('Download form as HTML file as well?');
            if (exportHTML) {
                this.downloadFormHTML();
            }
        }, 500);
    }

    downloadFormHTML() {
        const htmlContent = this.generateFormHTML();
        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/html;charset=utf-8,' + encodeURIComponent(htmlContent));
        element.setAttribute('download', `${this.formTitle.textContent.toLowerCase().replace(/\s+/g, '-')}-form.html`);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    }

    generateFormHTML() {
        let fieldsHTML = '';
        this.formFields.forEach(field => {
            fieldsHTML += this.generateFieldHTML(field);
        });

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(this.formTitle.textContent)}</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; background: #f8fafc; padding: 2rem; }
        .form-container { max-width: 600px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
        .form-title { font-size: 1.75rem; margin-bottom: 2rem; color: #1e293b; }
        .form-field { margin-bottom: 1.5rem; }
        label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #1e293b; }
        input, textarea, select { width: 100%; padding: 0.75rem; border: 1px solid #e2e8f0; border-radius: 4px; font-family: inherit; }
        textarea { resize: vertical; min-height: 100px; }
        button { background: #00b4d8; color: white; padding: 0.75rem 1.5rem; border: none; border-radius: 4px; cursor: pointer; font-weight: 500; }
        button:hover { background: #0077b6; }
        .required::after { content: '*'; color: #e63946; margin-left: 0.25rem; }
    </style>
</head>
<body>
    <div class="form-container">
        <h1 class="form-title">${escapeHtml(this.formTitle.textContent)}</h1>
        <form>
            ${fieldsHTML}
            <button type="submit">Submit</button>
        </form>
    </div>
</body>
</html>`;
    }

    saveFormState() {
        const formState = {
            title: this.formTitle.textContent,
            fields: this.formFields
        };
        localStorage.setItem('formBuilderState', JSON.stringify(formState));
    }

    loadFormState() {
        const saved = localStorage.getItem('formBuilderState');
        if (saved) {
            const state = JSON.parse(saved);
            this.formTitle.textContent = state.title;
            // Don't reload fields on page load to keep the initial template
            // Uncomment below to enable state persistence
            // this.formFields = state.fields;
            // this.renderAllFields();
        }
    }

    renderAllFields() {
        this.canvas.innerHTML = '';
        this.formFields.forEach(field => this.renderField(field));
    }
}

// Helper function to escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize the form builder when DOM is ready
let formBuilder;
document.addEventListener('DOMContentLoaded', () => {
    formBuilder = new FormBuilder();
});
