// ToolHub - Premium Tools Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the website with animations and functionality
    initializeWebsite();
});

function initializeWebsite() {
    // Elements
    const modal = document.getElementById('toolModal');
    const closeModal = document.getElementById('closeModal');
    const toolCards = document.querySelectorAll('.tool-card');
    const categoryButtons = document.querySelectorAll('.category-btn');
    const searchBox = document.querySelector('.search-box');
    const searchBtn = document.querySelector('.search-btn');
    
    // Add loading animation to body
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Tool card click handlers
    toolCards.forEach(card => {
        card.addEventListener('click', function() {
            const toolName = this.getAttribute('data-tool');
            const toolTitle = this.querySelector('h3').textContent;
            openToolModal(toolName, toolTitle);
        });
        
        // Add keyboard accessibility
        card.setAttribute('tabindex', '0');
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const toolName = this.getAttribute('data-tool');
                const toolTitle = this.querySelector('h3').textContent;
                openToolModal(toolName, toolTitle);
            }
        });
    });
    
    // Modal functionality
    function openToolModal(toolName, toolTitle) {
        document.getElementById('modalTitle').textContent = toolTitle;
        document.getElementById('modalBody').innerHTML = getToolContent(toolName);
        
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Add specific tool initializations
        initializeTool(toolName);
    }
    
    closeModal.addEventListener('click', closeToolModal);
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeToolModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && modal.style.display === 'flex') {
            closeToolModal();
        }
    });
    
    function closeToolModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    // Category filtering
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.style.transform = 'translateY(0)';
            });
            
            // Add active class to clicked button
            this.classList.add('active');
            this.style.transform = 'translateY(-4px)';
            
            const category = this.textContent.trim();
            filterTools(category);
        });
    });
    
    function filterTools(category) {
        toolCards.forEach((card, index) => {
            // Add animation delay based on index
            card.style.animationDelay = `${index * 0.1}s`;
            
            if (category === 'All Tools' || card.getAttribute('data-category') === category.toLowerCase()) {
                card.style.display = 'flex';
                // Trigger reflow for animation
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = 'fadeInUp 0.6s ease forwards';
                }, 10);
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    // Search functionality
    function performSearch() {
        const searchTerm = searchBox.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            const activeCategory = document.querySelector('.category-btn.active').textContent.trim();
            filterTools(activeCategory);
            return;
        }
        
        toolCards.forEach((card, index) => {
            const toolName = card.querySelector('h3').textContent.toLowerCase();
            const toolDesc = card.querySelector('p').textContent.toLowerCase();
            
            card.style.animationDelay = `${index * 0.05}s`;
            
            if (toolName.includes(searchTerm) || toolDesc.includes(searchTerm)) {
                card.style.display = 'flex';
                card.style.animation = 'none';
                setTimeout(() => {
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                }, 10);
                
                // Highlight search term
                highlightSearchTerm(card, searchTerm);
            } else {
                card.style.display = 'none';
            }
        });
    }
    
    function highlightSearchTerm(card, searchTerm) {
        const toolName = card.querySelector('h3');
        const toolDesc = card.querySelector('p');
        
        // Remove existing highlights
        const highlightedSpans = card.querySelectorAll('.search-highlight');
        highlightedSpans.forEach(span => {
            const parent = span.parentNode;
            parent.replaceChild(document.createTextNode(span.textContent), span);
            parent.normalize();
        });
        
        // Highlight in tool name
        highlightTextInElement(toolName, searchTerm);
        
        // Highlight in tool description
        highlightTextInElement(toolDesc, searchTerm);
    }
    
    function highlightTextInElement(element, searchTerm) {
        const text = element.textContent;
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        const newText = text.replace(regex, '<span class="search-highlight">$1</span>');
        element.innerHTML = newText;
    }
    
    searchBtn.addEventListener('click', performSearch);
    
    searchBox.addEventListener('input', function() {
        if (this.value === '') {
            const activeCategory = document.querySelector('.category-btn.active').textContent.trim();
            filterTools(activeCategory);
        }
    });
    
    searchBox.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            performSearch();
        }
    });
    
    // Add search highlight styles
    const searchStyle = document.createElement('style');
    searchStyle.textContent = `
        .search-highlight {
            background: var(--gradient-accent);
            padding: 2px 4px;
            border-radius: 4px;
            font-weight: 600;
            color: white;
        }
    `;
    document.head.appendChild(searchStyle);
    
    // Logo animation
    const logo = document.querySelector('.logo');
    logo.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    logo.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
    
    // Add floating animation to stats
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.2}s`;
        item.style.animation = `fadeInUp 0.8s ease forwards`;
    });
    
    console.log('ToolHub website initialized successfully! 🚀');
}

// Tool content generator
function getToolContent(toolName) {
    const toolContents = {
        // Text Tools
        'case-converter': `
            <div class="input-group">
                <label for="caseInput"><i class="fas fa-font"></i> Enter Text:</label>
                <textarea id="caseInput" rows="5" placeholder="Type or paste your text here..."></textarea>
            </div>
            <div class="tool-actions">
                <button class="btn btn-primary" onclick="convertCase('upper')"><i class="fas fa-text-height"></i> UPPERCASE</button>
                <button class="btn btn-primary" onclick="convertCase('lower')"><i class="fas fa-text-height"></i> lowercase</button>
                <button class="btn btn-primary" onclick="convertCase('title')"><i class="fas fa-heading"></i> Title Case</button>
                <button class="btn btn-accent" onclick="copyToClipboard('caseOutput')"><i class="fas fa-copy"></i> Copy</button>
                <button class="btn btn-secondary" onclick="clearInput('caseInput', 'caseOutput')"><i class="fas fa-broom"></i> Clear</button>
            </div>
            <div class="input-group">
                <label><i class="fas fa-file-alt"></i> Converted Text:</label>
                <div class="result-area" id="caseOutput" contenteditable="true">Your converted text will appear here...</div>
            </div>
        `,
        
        'word-counter': `
            <div class="input-group">
                <label for="wordInput"><i class="fas fa-text-width"></i> Enter Text:</label>
                <textarea id="wordInput" rows="6" placeholder="Type or paste your text here..." oninput="countWords()"></textarea>
            </div>
            <div class="stats" style="margin: 20px 0;">
                <div class="stat-item">
                    <div class="stat-number" id="wordCount">0</div>
                    <div class="stat-label">Words</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number" id="charCount">0</div>
                    <div class="stat-label">Characters</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number" id="sentenceCount">0</div>
                    <div class="stat-label">Sentences</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number" id="paragraphCount">0</div>
                    <div class="stat-label">Paragraphs</div>
                </div>
            </div>
            <div class="tool-actions">
                <button class="btn btn-accent" onclick="copyToClipboard('wordInput')"><i class="fas fa-copy"></i> Copy Text</button>
                <button class="btn btn-secondary" onclick="clearInput('wordInput')"><i class="fas fa-broom"></i> Clear</button>
            </div>
        `,
        
        'password-generator': `
            <div class="input-group">
                <label for="passwordLength"><i class="fas fa-ruler"></i> Password Length:</label>
                <input type="range" id="passwordLength" min="8" max="32" value="16" oninput="updatePasswordLength()">
                <span id="lengthValue">16</span> characters
            </div>
            <div class="input-group">
                <label><i class="fas fa-check-circle"></i> Character Types:</label>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                    <label><input type="checkbox" id="includeUppercase" checked> Uppercase (A-Z)</label>
                    <label><input type="checkbox" id="includeLowercase" checked> Lowercase (a-z)</label>
                    <label><input type="checkbox" id="includeNumbers" checked> Numbers (0-9)</label>
                    <label><input type="checkbox" id="includeSymbols"> Symbols (!@#$%)</label>
                </div>
            </div>
            <div class="tool-actions">
                <button class="btn btn-primary" onclick="generatePassword()"><i class="fas fa-key"></i> Generate Password</button>
                <button class="btn btn-accent" onclick="copyToClipboard('passwordOutput')"><i class="fas fa-copy"></i> Copy Password</button>
                <button class="btn btn-secondary" onclick="generateMultiplePasswords()"><i class="fas fa-copy"></i> Generate 5</button>
            </div>
            <div class="input-group">
                <label><i class="fas fa-lock"></i> Generated Password:</label>
                <div class="result-area" id="passwordOutput" style="font-family: 'Courier New', monospace; font-size: 1.2rem;">Your password will appear here...</div>
            </div>
            <div id="multiplePasswords" style="margin-top: 20px;"></div>
        `,
        
        'lorem-ipsum': `
            <div class="input-group">
                <label for="loremType"><i class="fas fa-cog"></i> Generate:</label>
                <select id="loremType" onchange="updateLoremOptions()">
                    <option value="words">Words</option>
                    <option value="sentences">Sentences</option>
                    <option value="paragraphs">Paragraphs</option>
                </select>
            </div>
            <div class="input-group">
                <label for="loremCount"><i class="fas fa-hashtag"></i> Count:</label>
                <input type="number" id="loremCount" min="1" max="1000" value="50">
            </div>
            <div class="input-group">
                <label for="loremStart"><i class="fas fa-play"></i> Start with:</label>
                <input type="checkbox" id="loremStart" checked> "Lorem ipsum dolor sit amet"
            </div>
            <div class="tool-actions">
                <button class="btn btn-primary" onclick="generateLorem()"><i class="fas fa-magic"></i> Generate Text</button>
                <button class="btn btn-accent" onclick="copyToClipboard('loremOutput')"><i class="fas fa-copy"></i> Copy Text</button>
                <button class="btn btn-secondary" onclick="clearInput(null, 'loremOutput')"><i class="fas fa-broom"></i> Clear</button>
            </div>
            <div class="input-group">
                <label><i class="fas fa-file-alt"></i> Generated Text:</label>
                <div class="result-area" id="loremOutput" contenteditable="true">Your Lorem Ipsum text will appear here...</div>
            </div>
        `,
        
        // Add more tool contents here...
        'html-formatter': `
            <div class="input-group">
                <label for="htmlInput"><i class="fab fa-html5"></i> Enter HTML Code:</label>
                <textarea id="htmlInput" rows="8" placeholder="&lt;html&gt;&#10;  &lt;body&gt;&#10;    Paste your HTML code here...&#10;  &lt;/body&gt;&#10;&lt;/html&gt;"></textarea>
            </div>
            <div class="tool-actions">
                <button class="btn btn-primary" onclick="formatHTML()"><i class="fas fa-code"></i> Format HTML</button>
                <button class="btn btn-accent" onclick="copyToClipboard('htmlOutput')"><i class="fas fa-copy"></i> Copy HTML</button>
                <button class="btn btn-secondary" onclick="clearInput('htmlInput', 'htmlOutput')"><i class="fas fa-broom"></i> Clear</button>
            </div>
            <div class="input-group">
                <label><i class="fas fa-file-code"></i> Formatted HTML:</label>
                <div class="result-area" id="htmlOutput" contenteditable="true" style="font-family: 'Courier New', monospace;">Your formatted HTML will appear here...</div>
            </div>
        `
    };
    
    return toolContents[toolName] || `<div class="input-group"><p>Tool content coming soon!</p></div>`;
}

// Tool initialization
function initializeTool(toolName) {
    switch(toolName) {
        case 'password-generator':
            updatePasswordLength();
            break;
        case 'color-picker':
            initializeColorPicker();
            break;
        // Add more tool initializations as needed
    }
}

// Common utility functions
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const text = element.textContent || element.value;
    
    if (text && !text.includes('will appear here')) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Copied to clipboard!', 'success');
        }).catch(() => {
            showNotification('Failed to copy!', 'error');
        });
    }
}

function clearInput(inputId, outputId) {
    if (inputId) {
        document.getElementById(inputId).value = '';
    }
    if (outputId) {
        document.getElementById(outputId).textContent = outputId.includes('password') ? 
            'Your password will appear here...' : 'Your result will appear here...';
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}"></i>
        ${message}
    `;
    
    // Add notification styles
    if (!document.querySelector('.notification-styles')) {
        const style = document.createElement('style');
        style.className = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 10px;
                color: white;
                font-weight: 600;
                z-index: 3000;
                animation: slideInRight 0.3s ease;
                box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            }
            .notification-success { background: var(--gradient-secondary); }
            .notification-error { background: var(--error); }
            .notification-info { background: var(--gradient-primary); }
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add these CSS and JS files to your HTML head:
/*
<link rel="stylesheet" href="styles.css">
<script src="script.js"></script>
*/