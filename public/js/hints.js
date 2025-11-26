// Hint system for Hawkins Labyrinth

const hints = {
    entrance: [
        "Try viewing the page source (Ctrl+U or Right-click → View Page Source).",
        "Things that look like random letters may actually be encoded.",
        "Comments in HTML can contain hidden information."
    ],
    hallway: [
        "Inspect elements carefully - data attributes can hide secrets.",
        "ROT13 encoding shifts letters by 13 positions in the alphabet.",
        "Sometimes scripts contain more than just functionality."
    ],
    vault: [
        "Numbers sometimes correspond to characters (ASCII encoding).",
        "Check CSS pseudo-elements and hidden attributes.",
        "The vault contains only numbers - but what do they mean?"
    ],
    gate: [
        "Combine all fragments in the order you found them: entrance → hallway → vault.",
        "Each fragment needs to be decoded: base64, ROT13, and ASCII.",
        "Submit the combined decoded result as one continuous string."
    ]
};

let currentHintIndex = 0;
let currentPage = 'entrance';

// Detect current page
function detectPage() {
    const bodyStage = document.body.getAttribute('data-stage');
    if (bodyStage) {
        return bodyStage;
    }
    
    const path = window.location.pathname;
    if (path.includes('hallway')) return 'hallway';
    if (path.includes('vault')) return 'vault';
    if (path.includes('gate')) return 'gate';
    return 'entrance';
}

// Create hint button
function createHintButton() {
    if (document.getElementById('hintBtn')) return;
    
    const hintBtn = document.createElement('div');
    hintBtn.id = 'hintBtn';
    hintBtn.className = 'hint-button';
    hintBtn.textContent = '?';
    hintBtn.setAttribute('title', 'Show Hint');
    
    const hintPopup = document.createElement('div');
    hintPopup.id = 'hintPopup';
    hintPopup.className = 'hint-popup';
    
    const closeBtn = document.createElement('span');
    closeBtn.className = 'hint-close';
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => {
        hintPopup.classList.remove('active');
    });
    
    const hintText = document.createElement('p');
    hintText.id = 'hintText';
    
    hintPopup.appendChild(closeBtn);
    hintPopup.appendChild(hintText);
    
    document.body.appendChild(hintBtn);
    document.body.appendChild(hintPopup);
    
    hintBtn.addEventListener('click', () => {
        currentPage = detectPage();
        const pageHints = hints[currentPage] || hints.entrance;
        
        if (!hintPopup.classList.contains('active')) {
            currentHintIndex = 0;
        } else {
            currentHintIndex = (currentHintIndex + 1) % pageHints.length;
        }
        
        hintText.textContent = `Hint ${currentHintIndex + 1}/${pageHints.length}: ${pageHints[currentHintIndex]}`;
        hintPopup.classList.add('active');
    });
    
    // Close on outside click
    document.addEventListener('click', (e) => {
        if (hintPopup.classList.contains('active') && 
            !hintBtn.contains(e.target) && 
            !hintPopup.contains(e.target)) {
            hintPopup.classList.remove('active');
        }
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    createHintButton();
    
    // Initialize gate page form handler if on gate page
    if (detectPage() === 'gate') {
        const codeInput = document.getElementById('codeInput');
        const submitBtn = document.getElementById('submitBtn');
        const result = document.getElementById('result');
        
        if (codeInput && submitBtn && result) {
            const submitCode = () => {
                const code = codeInput.value.trim();
                if (!code) {
                    result.className = 'error';
                    result.textContent = 'Please enter a code.';
                    result.style.display = 'block';
                    return;
                }
                
                result.style.display = 'none';
                result.textContent = '';
                
                fetch(`/unlock?code=${encodeURIComponent(code)}`)
                    .then(response => {
                        if (response.status === 200) {
                            return response.text();
                        } else {
                            throw new Error('Forbidden');
                        }
                    })
                    .then(flag => {
                        result.className = 'success';
                        result.textContent = flag;
                        result.style.display = 'block';
                    })
                    .catch(error => {
                        result.className = 'error';
                        result.textContent = 'The Gate rejects you.';
                        result.style.display = 'block';
                    });
            };
            
            submitBtn.addEventListener('click', submitCode);
            codeInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    submitCode();
                }
            });
        }
    }
});

