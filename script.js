/**
 * Cyberpunk Meme Generator Application
 * 
 * Features:
 * - Template image loading (handles Unicode spaces automatically)
 * - Drag-and-drop text editing
 * - Customizable text styling
 * - PNG export functionality
 * 
 * Important Notes:
 * - MacOS screenshots use Unicode narrow no-break space (\u202f)
 * - Always use web server (not file:// protocol)
 * - See docs/BUG_FIXES.md for Unicode space handling
 * - See docs/CYBERPUNK_STYLING_GUIDE.md for styling reference
 */
class MemeGenerator {
    constructor() {
        this.canvas = document.getElementById('memeCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.textOverlay = document.getElementById('textOverlay');
        this.currentImage = null;
        this.textElements = [];
        this.selectedTextElement = null;
        this.isDragging = false;
        this.dragOffset = { x: 0, y: 0 };
        this.templates = [];
        this.currentTemplateIndex = -1;
        
        this.init();
    }

    init() {
        this.loadTemplates();
        this.setupEventListeners();
        this.updateSliderValues();
    }

    // Helper function to build properly encoded image URL
    getImageUrl(filename) {
        // Encode the filename to handle spaces and special characters
        // Split path and encode only the filename part
        // Note: MacOS screenshots use Unicode narrow no-break space (\u202f) instead of regular spaces
        return `assets/${encodeURIComponent(filename)}`;
    }

    // Helper function to normalize filenames (handles Unicode spaces)
    // Useful for future-proofing against MacOS screenshot naming quirks
    normalizeFilename(filename) {
        // Replace Unicode narrow no-break space (\u202f) and non-breaking space (\u00A0) with regular space
        // This helps when comparing or processing filenames
        return filename.replace(/\u202f/g, ' ').replace(/\u00A0/g, ' ');
    }

    // Async function to load templates dynamically from server API
    // This prevents hardcoding filenames and handles Unicode spaces automatically
    async loadTemplatesFromAPI() {
        try {
            const response = await fetch('/api/assets');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const templates = await response.json();
            console.log('Loaded templates from API:', templates);
            return templates;
        } catch (error) {
            console.error('Failed to load templates from API:', error);
            console.warn('Falling back to hardcoded template list');
            return null;
        }
    }

    async loadTemplates() {
        const templateGallery = document.getElementById('templateGallery');
        const templateGalleryToggle = document.getElementById('templateGalleryToggle');
        const templateGalleryLabel = document.getElementById('templateGalleryLabel');
        
        if (!templateGallery || !templateGalleryToggle) {
            console.error('Template gallery elements not found!');
            return;
        }
        
        // Try to load templates dynamically from API first (prevents Unicode space issues)
        let templates = await this.loadTemplatesFromAPI();
        
        // Fallback to hardcoded list if API fails
        // NOTE: MacOS screenshots use Unicode narrow no-break space (\u202f) not regular space
        // See docs/BUG_FIXES.md for details
        if (!templates || templates.length === 0) {
            templates = [
                'Screenshot 2026-02-05 at 5.59.20\u202fPM.png',
                'Screenshot 2026-02-05 at 5.59.43\u202fPM.png',
                'Screenshot 2026-02-05 at 5.59.58\u202fPM.png',
                'Screenshot 2026-02-05 at 6.03.08\u202fPM.png',
                'Screenshot 2026-02-05 at 6.03.26\u202fPM.png'
            ];
            console.warn('Using hardcoded template list. Consider using API endpoint.');
        }

        // Clear existing thumbnails
        templateGallery.innerHTML = '';

        // Store templates for navigation
        this.templates = templates;

        // Create small 50x50px thumbnail images for each template
        templates.forEach((template, index) => {
            const thumbnailContainer = document.createElement('div');
            thumbnailContainer.className = 'template-thumbnail';
            thumbnailContainer.dataset.template = template;
            thumbnailContainer.title = this.normalizeFilename(template).replace(/\.[^.]+$/, '');
            
            const img = document.createElement('img');
            // Create a small 50x50px thumbnail
            img.src = this.getImageUrl(template);
            img.alt = `Template ${index + 1}`;
            img.loading = 'lazy';
            // Force thumbnail size constraints
            img.style.width = '50px';
            img.style.height = '50px';
            img.style.maxWidth = '50px';
            img.style.maxHeight = '50px';
            img.style.objectFit = 'cover';
            
            // Handle image load errors
            img.onerror = () => {
                console.error(`Failed to load thumbnail: ${template}`);
                thumbnailContainer.classList.add('error');
            };
            
            thumbnailContainer.appendChild(img);
            
            // Add click handler
            thumbnailContainer.addEventListener('click', () => {
                this.selectTemplate(template);
                templateGallery.classList.remove('open');
                templateGalleryToggle.querySelector('.toggle-arrow').textContent = '▼';
            });
            
            templateGallery.appendChild(thumbnailContainer);
        });

        console.log(`Loaded ${templates.length} templates into gallery`);

        // Setup navigation buttons
        const templateNavigation = document.getElementById('templateNavigation');
        const prevBtn = document.getElementById('prevTemplate');
        const nextBtn = document.getElementById('nextTemplate');
        
        if (prevBtn && nextBtn && !prevBtn.dataset.listenerAdded) {
            prevBtn.addEventListener('click', () => {
                this.navigateTemplate('prev');
            });
            nextBtn.addEventListener('click', () => {
                this.navigateTemplate('next');
            });
            prevBtn.dataset.listenerAdded = 'true';
            nextBtn.dataset.listenerAdded = 'true';
        }

        // Toggle gallery open/close
        if (!templateGalleryToggle.dataset.listenerAdded) {
            templateGalleryToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                templateGallery.classList.toggle('open');
                const arrow = templateGalleryToggle.querySelector('.toggle-arrow');
                arrow.textContent = templateGallery.classList.contains('open') ? '▲' : '▼';
            });
            
            // Close gallery when clicking outside
            document.addEventListener('click', (e) => {
                if (!templateGallery.contains(e.target) && !templateGalleryToggle.contains(e.target)) {
                    templateGallery.classList.remove('open');
                    templateGalleryToggle.querySelector('.toggle-arrow').textContent = '▼';
                }
            });
            
            templateGalleryToggle.dataset.listenerAdded = 'true';
        }
    }

    selectTemplate(templateName) {
        // Find the index of the selected template
        const index = this.templates.indexOf(templateName);
        if (index !== -1) {
            this.currentTemplateIndex = index;
        }
        
        // Show navigation buttons when a template is selected
        const templateNavigation = document.getElementById('templateNavigation');
        if (templateNavigation && this.templates.length > 1) {
            templateNavigation.style.display = 'flex';
        }
        
        // Update gallery label
        const templateGalleryLabel = document.getElementById('templateGalleryLabel');
        if (templateGalleryLabel) {
            const label = this.normalizeFilename(templateName).replace(/\.[^.]+$/, '');
            templateGalleryLabel.textContent = label.length > 20 ? label.substring(0, 20) + '...' : label;
        }
        
        // Update selected thumbnail visual state
        document.querySelectorAll('.template-thumbnail').forEach(thumb => {
            thumb.classList.remove('selected');
            if (thumb.dataset.template === templateName) {
                thumb.classList.add('selected');
            }
        });

        // Only load full-size image when template is selected
        const img = new Image();
        // Properly encode the filename to handle spaces and Unicode characters
        img.src = this.getImageUrl(templateName);
        img.onload = () => {
            console.log(`Successfully loaded template: ${templateName}`);
            this.loadImageToCanvas(img);
        };
        img.onerror = (e) => {
            console.error(`Failed to load template: ${templateName}`, e);
            console.error(`Attempted URL: ${img.src}`);
            alert(`Failed to load image: ${templateName}\n\nPlease check:\n1. Server is running on http://localhost:8001\n2. File exists in assets/ folder\n3. Check browser console for details`);
        };
    }

    navigateTemplate(direction) {
        if (this.templates.length === 0 || this.currentTemplateIndex === -1) return;
        
        if (direction === 'next') {
            this.currentTemplateIndex = (this.currentTemplateIndex + 1) % this.templates.length;
        } else if (direction === 'prev') {
            this.currentTemplateIndex = (this.currentTemplateIndex - 1 + this.templates.length) % this.templates.length;
        }
        
        this.selectTemplate(this.templates[this.currentTemplateIndex]);
    }

    loadImageToCanvas(img) {
        // Calculate dimensions to fit canvas while maintaining aspect ratio
        const maxWidth = 800;
        const maxHeight = 600;
        
        let width = img.width;
        let height = img.height;
        
        if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
        }
        
        if (height > maxHeight) {
            width = (width * maxHeight) / height;
            height = maxHeight;
        }
        
        this.canvas.width = width;
        this.canvas.height = height;
        this.textOverlay.style.width = width + 'px';
        this.textOverlay.style.height = height + 'px';
        
        this.ctx.drawImage(img, 0, 0, width, height);
        this.currentImage = img;
        
        // Redraw all text elements
        this.redrawCanvas();
    }

    setupEventListeners() {
        // Image upload
        document.getElementById('imageUpload').addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const img = new Image();
                    img.onload = () => {
                        this.loadImageToCanvas(img);
                        // Reset the template gallery label since user uploaded a custom image
                        const templateGalleryLabel = document.getElementById('templateGalleryLabel');
                        if (templateGalleryLabel) {
                            templateGalleryLabel.textContent = 'CHOOSE TEMPLATE';
                        }
                        // Remove selected state from thumbnails
                        document.querySelectorAll('.template-thumbnail').forEach(thumb => {
                            thumb.classList.remove('selected');
                        });
                    };
                    img.src = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });

        // Add text button
        document.getElementById('addTextBtn').addEventListener('click', () => {
            this.addTextElement();
        });

        // Clear all button
        document.getElementById('clearTextBtn').addEventListener('click', () => {
            this.clearAllText();
        });

        // Download button
        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.downloadMeme();
        });

        // Font size slider
        document.getElementById('fontSize').addEventListener('input', (e) => {
            document.getElementById('fontSizeValue').textContent = e.target.value + 'px';
            if (this.selectedTextElement) {
                this.updateTextElement(this.selectedTextElement);
            }
        });

        // Font color picker
        document.getElementById('fontColor').addEventListener('input', (e) => {
            document.getElementById('fontColorHex').value = e.target.value;
            if (this.selectedTextElement) {
                this.updateTextElement(this.selectedTextElement);
            }
        });

        // Font color hex input
        document.getElementById('fontColorHex').addEventListener('input', (e) => {
            const color = e.target.value;
            if (/^#[0-9A-F]{6}$/i.test(color)) {
                document.getElementById('fontColor').value = color;
                if (this.selectedTextElement) {
                    this.updateTextElement(this.selectedTextElement);
                }
            }
        });

        // Font family select
        document.getElementById('fontFamily').addEventListener('change', () => {
            if (this.selectedTextElement) {
                this.updateTextElement(this.selectedTextElement);
            }
        });

        // Text stroke slider
        document.getElementById('textStroke').addEventListener('input', (e) => {
            document.getElementById('textStrokeValue').textContent = e.target.value + 'px';
            if (this.selectedTextElement) {
                this.updateTextElement(this.selectedTextElement);
            }
        });

        // Text input
        document.getElementById('textInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTextElement();
            }
        });

        // Update selected text element when input changes
        document.getElementById('textInput').addEventListener('input', () => {
            if (this.selectedTextElement) {
                this.updateTextElement(this.selectedTextElement);
            }
        });

        // Delete key to remove selected text
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Delete' && this.selectedTextElement) {
                this.removeTextElement(this.selectedTextElement);
            }
        });

        // Click on canvas container to deselect (when not clicking on text)
        document.getElementById('canvasContainer').addEventListener('click', (e) => {
            if (e.target === document.getElementById('canvasContainer') || e.target === this.canvas) {
                this.deselectText();
            }
        });
    }

    updateSliderValues() {
        const fontSizeSlider = document.getElementById('fontSize');
        const fontSizeValue = document.getElementById('fontSizeValue');
        fontSizeSlider.addEventListener('input', () => {
            fontSizeValue.textContent = fontSizeSlider.value + 'px';
        });

        const textStrokeSlider = document.getElementById('textStroke');
        const textStrokeValue = document.getElementById('textStrokeValue');
        textStrokeSlider.addEventListener('input', () => {
            textStrokeValue.textContent = textStrokeSlider.value + 'px';
        });
    }

    addTextElement() {
        const textInput = document.getElementById('textInput');
        const text = textInput.value.trim();
        
        if (!text) {
            alert('Please enter some text!');
            return;
        }

        if (!this.currentImage) {
            alert('Please select or upload an image first!');
            return;
        }

        const textElement = {
            id: Date.now(),
            text: text,
            x: this.canvas.width / 2,
            y: this.canvas.height / 2,
            fontSize: parseInt(document.getElementById('fontSize').value),
            fontFamily: document.getElementById('fontFamily').value,
            color: document.getElementById('fontColor').value,
            strokeWidth: parseInt(document.getElementById('textStroke').value)
        };

        this.textElements.push(textElement);
        this.createTextOverlayElement(textElement);
        this.redrawCanvas();
        
        // Clear input
        textInput.value = '';
    }

    createTextOverlayElement(textElement) {
        const div = document.createElement('div');
        div.className = 'text-element';
        div.dataset.id = textElement.id;
        
        const content = document.createElement('div');
        content.className = 'text-element-content';
        content.textContent = textElement.text;
        content.style.fontSize = textElement.fontSize + 'px';
        content.style.fontFamily = textElement.fontFamily;
        content.style.color = textElement.color;
        if (textElement.strokeWidth > 0) {
            content.style.webkitTextStroke = `${textElement.strokeWidth}px #000`;
            content.style.textShadow = `0 0 10px ${textElement.color}`;
        } else {
            content.style.webkitTextStroke = 'none';
            content.style.textShadow = `0 0 10px ${textElement.color}`;
        }
        
        div.appendChild(content);
        div.style.left = textElement.x + 'px';
        div.style.top = textElement.y + 'px';
        div.style.transform = 'translate(-50%, -50%)';
        
        // Make draggable
        div.addEventListener('mousedown', (e) => {
            this.startDrag(textElement, e);
        });
        
        div.addEventListener('click', (e) => {
            e.stopPropagation();
            this.selectTextElement(textElement);
        });
        
        this.textOverlay.appendChild(div);
    }

    startDrag(textElement, e) {
        this.isDragging = true;
        this.selectedTextElement = textElement;
        this.selectTextElement(textElement);
        
        const rect = this.canvas.getBoundingClientRect();
        this.dragOffset.x = e.clientX - rect.left - textElement.x;
        this.dragOffset.y = e.clientY - rect.top - textElement.y;
        
        document.addEventListener('mousemove', this.onDrag);
        document.addEventListener('mouseup', this.stopDrag);
    }

    onDrag = (e) => {
        if (!this.isDragging || !this.selectedTextElement) return;
        
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left - this.dragOffset.x;
        const y = e.clientY - rect.top - this.dragOffset.y;
        
        // Constrain to canvas bounds
        this.selectedTextElement.x = Math.max(0, Math.min(x, this.canvas.width));
        this.selectedTextElement.y = Math.max(0, Math.min(y, this.canvas.height));
        
        const overlayElement = document.querySelector(`[data-id="${this.selectedTextElement.id}"]`);
        if (overlayElement) {
            overlayElement.style.left = this.selectedTextElement.x + 'px';
            overlayElement.style.top = this.selectedTextElement.y + 'px';
        }
        
        this.redrawCanvas();
    }

    stopDrag = () => {
        this.isDragging = false;
        document.removeEventListener('mousemove', this.onDrag);
        document.removeEventListener('mouseup', this.stopDrag);
    }

    selectTextElement(textElement) {
        // Remove active class from all
        document.querySelectorAll('.text-element').forEach(el => {
            el.classList.remove('active');
        });
        
        // Add active class to selected
        const overlayElement = document.querySelector(`[data-id="${textElement.id}"]`);
        if (overlayElement) {
            overlayElement.classList.add('active');
        }
        
        this.selectedTextElement = textElement;
        
        // Update controls
        document.getElementById('textInput').value = textElement.text;
        document.getElementById('fontSize').value = textElement.fontSize;
        document.getElementById('fontSizeValue').textContent = textElement.fontSize + 'px';
        document.getElementById('fontFamily').value = textElement.fontFamily;
        document.getElementById('fontColor').value = textElement.color;
        document.getElementById('fontColorHex').value = textElement.color;
        document.getElementById('textStroke').value = textElement.strokeWidth;
        document.getElementById('textStrokeValue').textContent = textElement.strokeWidth + 'px';
    }

    deselectText() {
        document.querySelectorAll('.text-element').forEach(el => {
            el.classList.remove('active');
        });
        this.selectedTextElement = null;
        document.getElementById('textInput').value = '';
    }

    updateTextElement(textElement) {
        textElement.text = document.getElementById('textInput').value || textElement.text;
        textElement.fontSize = parseInt(document.getElementById('fontSize').value);
        textElement.fontFamily = document.getElementById('fontFamily').value;
        textElement.color = document.getElementById('fontColor').value;
        textElement.strokeWidth = parseInt(document.getElementById('textStroke').value);
        
        const overlayElement = document.querySelector(`[data-id="${textElement.id}"]`);
        if (overlayElement) {
            const content = overlayElement.querySelector('.text-element-content');
            content.textContent = textElement.text;
            content.style.fontSize = textElement.fontSize + 'px';
            content.style.fontFamily = textElement.fontFamily;
            content.style.color = textElement.color;
            if (textElement.strokeWidth > 0) {
                content.style.webkitTextStroke = `${textElement.strokeWidth}px #000`;
                content.style.textShadow = `0 0 10px ${textElement.color}`;
            } else {
                content.style.webkitTextStroke = 'none';
                content.style.textShadow = `0 0 10px ${textElement.color}`;
            }
        }
        
        this.redrawCanvas();
    }

    removeTextElement(textElement) {
        this.textElements = this.textElements.filter(el => el.id !== textElement.id);
        const overlayElement = document.querySelector(`[data-id="${textElement.id}"]`);
        if (overlayElement) {
            overlayElement.remove();
        }
        if (this.selectedTextElement && this.selectedTextElement.id === textElement.id) {
            this.selectedTextElement = null;
        }
        this.redrawCanvas();
    }

    clearAllText() {
        if (confirm('Are you sure you want to clear all text?')) {
            this.textElements = [];
            this.textOverlay.innerHTML = '';
            this.selectedTextElement = null;
            this.redrawCanvas();
        }
    }

    redrawCanvas() {
        if (!this.currentImage) return;
        
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Redraw image only — text is displayed via the DOM overlay layer
        // Text is drawn on canvas only during export (see downloadMeme)
        this.ctx.drawImage(this.currentImage, 0, 0, this.canvas.width, this.canvas.height);
    }

    drawTextOnCanvas(textElement) {
        this.ctx.save();
        
        this.ctx.font = `${textElement.fontSize}px ${textElement.fontFamily}`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        // Draw stroke
        if (textElement.strokeWidth > 0) {
            this.ctx.strokeStyle = '#000000';
            this.ctx.lineWidth = textElement.strokeWidth * 2;
            this.ctx.strokeText(textElement.text, textElement.x, textElement.y);
        }
        
        // Draw fill
        this.ctx.fillStyle = textElement.color;
        this.ctx.fillText(textElement.text, textElement.x, textElement.y);
        
        this.ctx.restore();
    }

    downloadMeme() {
        if (!this.currentImage) {
            alert('Please select or upload an image first!');
            return;
        }
        
        // Create a temporary canvas for final export
        const exportCanvas = document.createElement('canvas');
        exportCanvas.width = this.canvas.width;
        exportCanvas.height = this.canvas.height;
        const exportCtx = exportCanvas.getContext('2d');
        
        // Draw image
        exportCtx.drawImage(this.currentImage, 0, 0, exportCanvas.width, exportCanvas.height);
        
        // Draw all text elements
        this.textElements.forEach(textElement => {
            exportCtx.save();
            exportCtx.font = `${textElement.fontSize}px ${textElement.fontFamily}`;
            exportCtx.textAlign = 'center';
            exportCtx.textBaseline = 'middle';
            
            if (textElement.strokeWidth > 0) {
                exportCtx.strokeStyle = '#000000';
                exportCtx.lineWidth = textElement.strokeWidth * 2;
                exportCtx.strokeText(textElement.text, textElement.x, textElement.y);
            }
            
            exportCtx.fillStyle = textElement.color;
            exportCtx.fillText(textElement.text, textElement.x, textElement.y);
            exportCtx.restore();
        });
        
        // Download
        exportCanvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `cyberpunk-meme-${Date.now()}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MemeGenerator();
});
